import { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, Menu, RotateCcw } from 'lucide-react';
import { AgentExportModal } from './components/AgentExportModal';
import { BlueprintSections } from './components/BlueprintSections';
import { Sidebar } from './components/Sidebar';
import {
  AGENTS_TABLE,
  AI_COST_TABLE,
  AI_TOOLS_TABLE,
  COMPETITORS_TABLE,
  CURRICULUM_LEVELS,
  EXECUTION_TIERS_TABLE,
  LABS_TABLE,
  LAYERS_TABLE,
  LICENSES_TABLE,
  OPEX_TABLE,
  PERSONAS_TABLE,
  POCS_TABLE,
  PORTFOLIO_PROJECTS_TABLE,
  QA_LAYERS_TABLE,
  QUALITY_TOOLS_TABLE,
  RISK_REGISTER,
  ROADMAP_PHASES,
  SCREENS_TABLE,
  SECTION_TITLES,
  SECURITY_TOOLS_TABLE,
  SPRINT0_CHECKLIST,
  TECH_STACK_TABLE,
} from './data/blueprintData';

const ALL_SECTION_IDS = Array.from({ length: 46 }, (_, i) => i + 1);

const HERO_METRICS = [
  { value: '30', label: 'مستوى تعليمي' },
  { value: '11', label: 'مختبراً تفاعلياً' },
  { value: '10', label: 'مشاريع محفظة' },
  { value: '10', label: 'وكلاء بأدوار RBAC' },
  { value: '19', label: 'مرحلة (12 شهراً)' },
  { value: '4', label: 'تجارب PoC إلزامية' },
];

const EXTRA_KEYWORDS: Record<number, string> = {
  1: 'Executive Summary Vibe Coding Offline-First BYOK AI Gateway 12 months MVP',
  2: 'Product Vision Specs Plan Delegate Inspect Test Audit GitHub',
  3: 'Scope Boundaries Metro Gradle Android SDK In-Scope Out-of-Scope',
  4: 'Personas Target Users L0 Explorer L1 L2 L3',
  5: 'Competitive Market Blue Ocean Udemy Mimo Bolt Lovable Replit Expo Snack',
  6: 'Learning Philosophy Product-First Scaffolding Mastery Failure-Driven',
  7: 'Dual Learning Paths AI-First AI-Enhanced Diagnostic Placement L13 Convergence',
  8: 'Curriculum 30 Levels L01 L30 React Native Expo TypeScript',
  9: 'Interactive Learning Adaptive Skill Graph Deterministic Scaffolding L1 L6',
  10: 'Visual UI Builder IR JSON Flexbox Design Tokens Component Registry TSX AST PoC-1',
  11: 'Design System Laboratory Tokens WCAG Light Dark RTL Variants ui-kit',
  12: 'Code Playground 3-Tier Execution CodeMirror 6 QuickJS WebView Virtual FS PoC-2',
  13: 'Database Laboratory Expo SQLite Schema Designer SQL AsyncStorage SecureStore Sync PoC-4',
  14: 'API Backend Laboratory Request Builder REST Local Mock Fault Injection SSRF TanStack Query',
  15: 'AI Agent Ecosystem Context Engineering AGENTS.md CLAUDE.md Prompt Brief Hallucination Slopsquatting',
  16: 'AI Coding Agents Tools Claude Code Codex Copilot Gemini CLI Cursor Windsurf VS Code Aider Cline Roo Code Continue MCP',
  17: 'Multi-Agent Orchestration RBAC Git Worktrees Human Approval Gates Least Privilege',
  18: 'GitHub Intelligence Discovery Code Search Library Adoption Report',
  19: 'Open Source License Compliance MIT Apache BSD MPL LGPL GPL Build Buy Reuse 100 points',
  20: 'Feature Research Clean-Room Specification 12 Steps IP Copyright Trade Dress',
  21: 'Code Quality Inspection TypeScript ESLint Prettier Jest RNTL Maestro Detox DevTools',
  22: 'Security Auditing OWASP MASVS MASTG API Top 10 Gitleaks Semgrep CodeQL Trivy MobSF ZAP False Positive',
  23: 'Developer Productivity GitHub Actions CI/CD MCP Agent Skills Conventional Commits',
  24: 'AI Cost Strategy Offline $0 Local LLM OOM Gateway Caching BYOK Quotas',
  25: 'Tech Stack Expo SDK React Native New Architecture Hermes Fabric Router Reanimated Zustand TanStack SQLite SecureStore Zod EAS',
  26: 'System Architecture Diagram Offline-First Backend CDN AI Gateway GitHub',
  27: 'Database Schema ER Diagram Dual-Store PostgreSQL SQLite sync_outbox downloaded_bundles',
  28: 'Backend Architecture Supabase Cloudflare R2 Fastify NestJS Self-Hosted Managed BaaS',
  29: 'Navigation Architecture Expo Router Bottom Tabs Full-Screen Stack Deep Linking',
  30: 'Screen Inventory UX Anti-Clutter Bottom Sheets RTL LTR Dark Mode 16 screens',
  31: 'User Flows Journey Onboarding Placement Convergence Capstone',
  32: 'Component Architecture Feature-Sliced FSD ui-primitives lab-shared Accessibility 48dp',
  33: 'Monorepo Structure pnpm Turborepo apps mobile api packages shared-contracts visual-ir-engine',
  34: 'Offline-First Transactional Outbox Idempotency Conflict Resolution Max Union Merge Airplane Mode',
  35: 'Platform Security CSP connect-src none gVisor Firecracker SecureStore Prompt Injection GDPR Data Safety',
  36: 'Performance Strategy Android Low-End 3GB 4GB RAM Cold Start 2.5s FlashList WebView Lazy Mount expo-image',
  37: 'Testing QA Strategy Unit Integration RNTL Maestro Visual Regression Macrobenchmark AI Evals',
  38: 'Portfolio Projects P01 Calculator P02 Task Manager P03 Notes P04 Expense P05 Weather P06 Auth P07 E-commerce P08 Chat P09 Edu P10 Capstone',
  39: 'MVP Definition v1.0 Month 4 Scope Freeze Must-Have Deferred v2',
  40: 'Roadmap 19 Phases 12 Months Gantt Wave 1 Wave 2 Wave 3 Wave 4',
  41: 'Risk Register R01 R14 P0 P1 P2 Mitigation Fallback',
  42: 'Cost Estimation CapEx OpEx MAU 1000 10000 50000 Budget',
  43: 'Acceptance Criteria Airplane Mode Crash-Free 99.5% Scaffolding 95%',
  44: 'Maintenance Anti-Rot Pipeline Versioned Bundles Dependabot Trivy 72h CVE',
  45: 'Future Expansion Web Companion VS Code Extension iOS Enterprise University LMS Peer Code Review',
  46: 'Independent Engineering Audit PoC-1 PoC-2 PoC-3 PoC-4 Sprint 0 Checklist Verification Sources',
};

function flattenTable(rows: string[][]): string {
  return rows.map((r) => r.join(' ')).join(' ');
}

const SECTION_SEARCH_CORPUS: Record<number, string> = (() => {
  const map: Record<number, string> = {};
  for (const id of ALL_SECTION_IDS) {
    map[id] = `${String(id).padStart(2, '0')} ${SECTION_TITLES[id]} ${EXTRA_KEYWORDS[id] ?? ''}`;
  }
  map[3] += ' ' + flattenTable(LAYERS_TABLE.rows);
  map[4] += ' ' + flattenTable(PERSONAS_TABLE.rows);
  map[5] += ' ' + flattenTable(COMPETITORS_TABLE.rows);
  map[8] += ' ' + CURRICULUM_LEVELS.map((l) => Object.values(l).join(' ')).join(' ');
  map[9] += ' ' + flattenTable(LABS_TABLE.rows);
  map[12] += ' ' + flattenTable(EXECUTION_TIERS_TABLE.rows);
  map[16] += ' ' + flattenTable(AI_TOOLS_TABLE.rows);
  map[17] += ' ' + flattenTable(AGENTS_TABLE.rows);
  map[19] += ' ' + flattenTable(LICENSES_TABLE.rows);
  map[21] += ' ' + flattenTable(QUALITY_TOOLS_TABLE.rows);
  map[22] += ' ' + flattenTable(SECURITY_TOOLS_TABLE.rows);
  map[24] += ' ' + flattenTable(AI_COST_TABLE.rows);
  map[25] += ' ' + flattenTable(TECH_STACK_TABLE.rows);
  map[30] += ' ' + flattenTable(SCREENS_TABLE.rows);
  map[37] += ' ' + flattenTable(QA_LAYERS_TABLE.rows);
  map[38] += ' ' + flattenTable(PORTFOLIO_PROJECTS_TABLE.rows);
  map[40] += ' ' + ROADMAP_PHASES.map((p) => Object.values(p).join(' ')).join(' ');
  map[41] += ' ' + RISK_REGISTER.map((r) => Object.values(r).join(' ')).join(' ');
  map[42] += ' ' + flattenTable(OPEX_TABLE.rows);
  map[46] += ' ' + flattenTable(POCS_TABLE.rows) + ' ' + SPRINT0_CHECKLIST.join(' ');

  for (const id of ALL_SECTION_IDS) {
    map[id] = map[id].toLowerCase();
  }
  return map;
})();

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('blueprint_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionId, setActiveSectionId] = useState(1);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [sprint0Checks, setSprint0Checks] = useState<Record<number, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('blueprint_sprint0_v1') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('blueprint_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const visibleIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return new Set<number>(ALL_SECTION_IDS);
    const matches = new Set<number>();
    for (const id of ALL_SECTION_IDS) {
      if (SECTION_SEARCH_CORPUS[id].includes(q)) {
        matches.add(id);
      }
    }
    return matches;
  }, [searchQuery]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[data-section-id]');
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idAttr = entry.target.getAttribute('data-section-id');
            if (idAttr) setActiveSectionId(Number(idAttr));
          }
        }
      },
      { rootMargin: '-18% 0px -72% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [visibleIds]);

  const handleToggleSprint0 = (index: number) => {
    setSprint0Checks((prev) => {
      const next = { ...prev, [index]: !prev[index] };
      try {
        localStorage.setItem('blueprint_sprint0_v1', JSON.stringify(next));
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  };

  const handleResetSprint0 = () => {
    setSprint0Checks({});
    try {
      localStorage.removeItem('blueprint_sprint0_v1');
    } catch {
      // Ignore storage failures
    }
    notify('تمت إعادة ضبط قائمة تحقق Sprint 0');
  };

  const sprint0DoneCount = SPRINT0_CHECKLIST.filter((_, i) => Boolean(sprint0Checks[i])).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="no-print fixed top-0 inset-x-0 z-40 h-14 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark (single line) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="فتح فهرس الأقسام"
              className="lg:hidden p-2 -mr-1 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <a
              href="#top"
              className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0"
            >
              AI-First Android Academy
            </a>
          </div>

          {/* Zone 2: 5 concise single-line chapter jump links */}
          <nav
            aria-label="التنقل السريع للأبواب الرئيسية"
            className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            <a href="#sec-1" className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0">
              الاستراتيجية
            </a>
            <a href="#sec-8" className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0">
              المنهج (30)
            </a>
            <a href="#sec-15" className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0">
              الوكلاء والأمن
            </a>
            <a href="#sec-25" className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0">
              المعمارية
            </a>
            <a href="#sec-40" className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0">
              خارطة التنفيذ
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              تصدير لوكيل البرمجة
            </button>
          </div>
        </div>
      </header>

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        matchedCount={visibleIds.size}
        activeSectionId={activeSectionId}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        sprint0DoneCount={sprint0DoneCount}
        sprint0Total={SPRINT0_CHECKLIST.length}
      />

      <main id="top" className="pt-14 lg:pr-[280px]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-8 pb-24">
          {/* Editorial Executive Header */}
          <header className="pb-8 border-b border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-sky-700 dark:text-sky-400 ltr-inline">
                MASTER BLUEPRINT v1.0
              </span>
              <span aria-hidden="true">·</span>
              <span>46 قسماً هندسياً وتعليمياً</span>
              <span aria-hidden="true">·</span>
              <span>جاهز للتوزيع للفريق والتوجيه لوكلاء البرمجة</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
                الوثيقة المرجعية الهندسية والتعليمية: AI-First Android Development Academy
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-7">
                المخطط الشامل لبناء بيئة تعلّم هندسية تفاعلية لتطوير تطبيقات Android باستخدام Expo وReact Native وفق فلسفة قيادة وتدقيق وكلاء الذكاء الاصطناعي، مع فصل معماري صارم، عمل Offline-First، وضوابط أمان وتكلفة مستدامة.
              </p>
            </div>

            {/* Clean 6-column KPI strip with tabular numerals and hairline separators */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="px-4 py-3.5">
                  <div className="text-xl font-bold font-mono tabular-nums text-slate-950 dark:text-white">
                    {metric.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Methodology & Verification Notice (no thick left border cliché) */}
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 px-4 py-3.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-6">
              <strong>إقرار منهجي ونطاق التحقق:</strong> تعتمد هذه الوثيقة التمييز الصريح بين <strong>الحقائق الهندسية</strong> و<strong>التوصيات</strong> و<strong>الافتراضات التخطيطية</strong> والقرارات التي <strong>تتطلب PoC</strong>. أي أسعار API أو إصدارات صغرى متغيرة زمنياً موسومة بوجوب التحقق الحي ضمن بوابة <strong>Sprint 0</strong> (القسم 46) قبل تجميد المعمارية أو كتابة كود الإنتاج.
            </div>
          </header>

          {/* Search empty state */}
          {visibleIds.size === 0 ? (
            <div className="my-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                لم يتم العثور على أقسام تطابق عبارة البحث «{searchQuery}»
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                جرّب البحث بمصطلحات مثل Expo أو SQLite أو OWASP أو PoC أو Claude Code أو R01.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                إظهار جميع الأقسام الـ 46
              </button>
            </div>
          ) : (
            <BlueprintSections
              visibleIds={visibleIds}
              isDark={isDark}
              onNotify={notify}
              sprint0Checks={sprint0Checks}
              onToggleSprint0={handleToggleSprint0}
              onResetSprint0={handleResetSprint0}
            />
          )}

          {/* Quiet Footer */}
          <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span>AI-First Android Development Academy — Master Engineering & Educational Blueprint v1.0</span>
            <div className="flex items-center gap-4 no-print">
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors cursor-pointer"
              >
                تصدير ملفات وكيل البرمجة
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="hover:text-sky-700 dark:hover:text-sky-400 transition-colors cursor-pointer"
              >
                طباعة الوثيقة (PDF)
              </button>
            </div>
          </footer>
        </div>
      </main>

      <AgentExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        onNotify={notify}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold shadow-lg"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
