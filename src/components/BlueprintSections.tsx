import { useMemo, useState } from 'react';
import { ExternalLink, RotateCcw } from 'lucide-react';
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
  SECURITY_TOOLS_TABLE,
  SPRINT0_CHECKLIST,
  TECH_STACK_TABLE,
  VERIFICATION_SOURCES,
} from '../data/blueprintData';
import { DIAGRAMS } from '../data/diagrams';
import { DataTable } from './DataTable';
import { MermaidDiagram } from './MermaidDiagram';
import { SectionCard } from './SectionCard';

interface BlueprintSectionsProps {
  visibleIds: Set<number>;
  isDark: boolean;
  onNotify: (msg: string) => void;
  sprint0Checks: Record<number, boolean>;
  onToggleSprint0: (index: number) => void;
  onResetSprint0: () => void;
}

export function BlueprintSections({
  visibleIds,
  isDark,
  onNotify,
  sprint0Checks,
  onToggleSprint0,
  onResetSprint0,
}: BlueprintSectionsProps) {
  const [currPhase, setCurrPhase] = useState<'ALL' | 'أ' | 'ب' | 'ج' | 'د' | 'هـ'>('ALL');
  const [currTrack, setCurrTrack] = useState<'ALL' | 'AI-First' | 'مشترك' | 'الالتقاء'>('ALL');
  const [currKeyword, setCurrKeyword] = useState('');
  const [roadWave, setRoadWave] = useState<'ALL' | 'Wave 1 (MVP)' | 'Wave 2' | 'Wave 3' | 'Wave 4'>('ALL');
  const [riskPrio, setRiskPrio] = useState<'ALL' | 'P0' | 'P1' | 'P2'>('ALL');

  const filteredCurriculumRows = useMemo(() => {
    const q = currKeyword.trim().toLowerCase();
    return CURRICULUM_LEVELS.filter((lvl) => {
      if (currPhase !== 'ALL' && lvl.phase !== currPhase) return false;
      if (currTrack !== 'ALL' && lvl.track !== currTrack) return false;
      if (q) {
        const hay = `${lvl.code} ${lvl.title} ${lvl.objectives} ${lvl.skills} ${lvl.lab} ${lvl.projectOrExercise}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).map((l) => [
      l.code,
      `المرحلة ${l.phase}`,
      l.track,
      l.title,
      l.hours,
      l.prereq,
      l.skills,
      l.lab,
      l.projectOrExercise,
      l.passCriteria,
      l.pitfalls,
    ]);
  }, [currPhase, currTrack, currKeyword]);

  const filteredRoadmapRows = useMemo(() => {
    return ROADMAP_PHASES.filter((p) => roadWave === 'ALL' || p.wave === roadWave).map((p) => [
      p.phase,
      p.wave,
      p.duration,
      p.dependencies,
      p.deliverables,
      p.topRisk,
      p.acceptanceAndKpis,
    ]);
  }, [roadWave]);

  const filteredRiskRows = useMemo(() => {
    return RISK_REGISTER.filter((r) => riskPrio === 'ALL' || r.priority === riskPrio).map((r) => [
      r.id,
      r.risk,
      r.likelihood,
      r.impact,
      r.priority,
      r.mitigation,
      r.fallback,
      r.acceptanceCondition,
    ]);
  }, [riskPrio]);

  const show = (id: number) => !visibleIds.has(id);
  const doneCount = SPRINT0_CHECKLIST.filter((_, i) => Boolean(sprint0Checks[i])).length;
  const donePct = Math.round((doneCount / SPRINT0_CHECKLIST.length) * 100);

  return (
    <div>
      {/* 01 */}
      <SectionCard
        id={1}
        title="الملخص التنفيذي"
        englishSubtitle="Executive Summary"
        metaNote="توصية معمارية · خطة تنفيذ 12 شهراً"
        hidden={show(1)}
        onNotify={onNotify}
      >
        <p>
          تهدف منصة <strong>AI-First Android Development Academy</strong> إلى معالجة فجوة هيكلية في تعليم هندسة البرمجيات الحديثة: الدورات التقليدية ما زالت تُعلّم بناء تطبيقات الهواتف بطريقة يدوية بطيئة بمعزل عن أدوات الذكاء الاصطناعي، بينما تروّج دورات البرمجة بالذكاء الاصطناعي السطحية لكتابة أوامر عشوائية تنتج تطبيقات هشة وغير آمنة وغير قابلة للصيانة (<strong>Vibe Coding</strong> بدون انضباط هندسي).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              1. التعلّم بالممارسة والمختبرات التفاعلية
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              استبدال الاستهلاك السلبي للفيديوهات بـ 11 مختبراً تفاعلياً (Visual UI Builder، Design System Lab، Navigation Lab، Database Lab، API Playground، Code Understanding Lab، Agent Orchestration Lab، وغيرها).
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              2. مساران متكاملان يلتقيان عند كفاءة موحدة
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              مسار <strong>AI-First Developer</strong> للمبتدئين بدون خلفية برمجية، ومسار <strong>AI-Enhanced Developer</strong> للمبرمجين الراغبين في الانتقال إلى قيادة الوكلاء وهندسة السياق.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              3. الفصل المعماري الواقعي (No-Fantasy Mobile Architecture)
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              تطبيق Android هو بيئة تعلم ومختبرات ومحاكاة خفيفة وتخطيط وإدارة سياق، وليس بديلاً عن بيئة التطوير الحقيقية (VS Code / Cursor / Terminal / Android Emulator / EAS Build).
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              4. الاستدامة الاقتصادية والعمل دون اتصال (Offline-First)
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              فصل كامل بين جوهر التعلم والمختبرات المحلية (تعمل دون إنترنت وبتكلفة AI صفرية) وبين خدمات الذكاء الاصطناعي التكيفية المدعومة بـ BYOK وبوابة AI Gateway مع التخزين المؤقت وحدود الاستخدام.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* 02 */}
      <SectionCard
        id={2}
        title="رؤية المنتج"
        englishSubtitle="Product Vision"
        hidden={show(2)}
        onNotify={onNotify}
      >
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium">
          تمكين جيل جديد من مهندسي تطبيقات Android القادرين على تحويل الأفكار إلى منتجات برمجية آمنة وقابلة للتوسع بقيادة منظومات وكلاء الذكاء الاصطناعي، مع امتلاك المعرفة الهندسية اللازمة لفهم الكود، تدقيق المخرجات، حماية الأنظمة، واتخاذ القرارات المعمارية بثقة.
        </div>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>ليست مكتبة فيديوهات:</strong> كل مفهوم يقود مباشرة إلى مختبر تفاعلي أو مهمة هندسية أو تقييم عملي.</li>
          <li><strong>ليست مجرد واجهة دردشة مع LLM:</strong> الذكاء الاصطناعي مدمج داخل سياق تعليمي متدرج (Scaffolding) وبوابات مراجعة هندسية (Specs → Plan → Delegate → Inspect → Test → Audit).</li>
          <li><strong>بناء مهارات المهندس لا كاتب الأوامر:</strong> خريج المنصة يمتلك محفظة من 10 مشاريع حقيقية على GitHub موثقة ومفحوصة أمنياً ومختبرة آلياً.</li>
        </ul>
      </SectionCard>

      {/* 03 */}
      <SectionCard
        id={3}
        title="نطاق المنتج وحدوده المعمارية"
        englishSubtitle="Product Scope & Boundaries"
        metaNote="حقيقة هندسية · فصل إلزامي بين 6 طبقات"
        hidden={show(3)}
        onNotify={onNotify}
      >
        <p>
          نظام Android وبيئة تشغيل React Native / Expo لا يسمحان تقنياً بتشغيل Metro Bundler كامل مع Gradle وAndroid SDK وأدوات CLI للوكلاء بكفاءة وموثوقية داخل تطبيق Android موجه للأجهزة الضعيفة والمتوسطة. لذلك يُفرض الفصل الصريح بين 6 طبقات وظيفية:
        </p>
        <DataTable headers={LAYERS_TABLE.headers} rows={LAYERS_TABLE.rows} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-1.5">داخل النطاق (In-Scope)</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              تعليم Android عبر React Native & Expo، مختبرات تفاعلية بصرية وبيانية وبرمجية، محاكاة وإدارة Multi-Agent Workflows، استكشاف GitHub، تحليل التطبيقات، فحص الجودة والأمن، تصدير المشاريع وربطها بـ GitHub، ودليل إعداد البيئة الحقيقية (Desktop/Codespaces).
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">خارج النطاق في v1 (Out-of-Scope)</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              بناء IDE كامل ينافس VS Code داخل الهاتف، ترجمة كود Kotlin/Java Native أو تشغيل Gradle محلياً على الهاتف، تشغيل نماذج LLM ضخمة محلياً على أجهزة متوسطة/ضعيفة، ودعم نشر iOS التفصيلي في MVP.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* 04 */}
      <SectionCard
        id={4}
        title="الجمهور المستهدف ومستويات المتعلمين"
        englishSubtitle="Target Users & Personas"
        hidden={show(4)}
        onNotify={onNotify}
      >
        <DataTable headers={PERSONAS_TABLE.headers} rows={PERSONAS_TABLE.rows} />
        <p className="text-sm">
          <strong>مستويات الكفاءة المهنية (Competency Tiers):</strong>{' '}
          <code className="ltr-inline px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">L0 Explorer</code> ←{' '}
          <code className="ltr-inline px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">L1 Apprentice AI-Builder</code> ←{' '}
          <code className="ltr-inline px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">L2 Associate AI-First Engineer</code> ←{' '}
          <code className="ltr-inline px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">L3 Lead AI-Orchestrated Mobile Engineer</code>.
        </p>
      </SectionCard>

      {/* 05 */}
      <SectionCard
        id={5}
        title="البحث التنافسي وتحليل السوق"
        englishSubtitle="Competitive & Market Research"
        metaNote="افتراض سوقي · يتطلب تحديثاً ميدانياً في Sprint 0"
        hidden={show(5)}
        onNotify={onNotify}
      >
        <DataTable headers={COMPETITORS_TABLE.headers} rows={COMPETITORS_TABLE.rows} />
        <p>
          <strong>التموضع التنافسي الفريد (Blue Ocean Positioning):</strong> تقع المنصة عند تقاطع نادر بين التجربة التفاعلية المحمولة على Android، وهندسة Expo/React Native الحقيقية، وقيادة وتدقيق وكلاء الذكاء الاصطناعي.
        </p>
      </SectionCard>

      {/* 06 */}
      <SectionCard
        id={6}
        title="الفلسفة التعليمية ومنظومة التعلّم"
        englishSubtitle="Learning Philosophy"
        hidden={show(6)}
        onNotify={onNotify}
      >
        <ol className="list-decimal pr-5 space-y-2">
          <li><strong>Product-First, Syntax-Just-in-Time:</strong> يبدأ المتعلم بفهم المشكلة وتصميم الشاشة وتدفق البيانات أولاً، ثم يتعلم الجملة البرمجية في اللحظة التي يحتاجها لفهم ما ولّده الوكيل أو لتصحيح خلل فعلي.</li>
          <li><strong>Read & Audit Before Write-from-Scratch:</strong> القدرة على قراءة الكود، تتبع تدفق الحالة، واكتشاف الأخطاء والهلوسة مقدّمة على حفظ الصياغة البرمجية عن ظهر قلب، مع تدرج منظم نحو التعديل والكتابة عند اللزوم.</li>
          <li><strong>Cognitive Apprenticeship & Graduated Scaffolding:</strong> لا يعطي النظام الحل النهائي مباشرة؛ بل يتبع سُلّماً تعليمياً من 6 درجات (L1–L6).</li>
          <li><strong>Mastery-Based Progression:</strong> لا يُفتح المستوى التالي بمجرد مشاهدة درس، بل باجتياز بوابة تقييم عملية حتمية تتضمن اختبار فهم كود أو إصلاح عطل أو مراجعة مخرجات وكيل.</li>
          <li><strong>Failure-Driven Learning (مختبرات الأعطال المتعمدة):</strong> تقديم مخرجات وكيل معيبة (هلوسة مكتبة، تسرب ذاكرة، ثغرة تخزين، خطأ منطقي) ليتدرب الطالب على كشفها ورفضها.</li>
        </ol>
      </SectionCard>

      {/* 07 */}
      <SectionCard
        id={7}
        title="مسارا التعلم المتكاملان"
        englishSubtitle="Dual Learning Paths"
        hidden={show(7)}
        onNotify={onNotify}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <div className="text-xs font-mono text-sky-700 dark:text-sky-400">Track A · L0 Explorer</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">المسار الأول: AI-First Developer</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              للمبتدئين بدون خلفية برمجية. يركز في المستويات L01–L12 على التفكير المنتجِي، صياغة المواصفات، البناء البصري للواجهات، توجيه الوكيل، ومحو الأمية البرمجية (JS/TS/React Reading) تدريجياً عبر الكود المولّد. الزمن التقديري الكامل: <strong className="font-mono tabular-nums">340–420</strong> ساعة.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <div className="text-xs font-mono text-sky-700 dark:text-sky-400">Track B · L1+ Developers</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">المسار الثاني: AI-Enhanced Developer</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              للمطورين ذوي الخلفية البرمجية. اختبار تشخيصي عملي (15 دقيقة) يتجاوز تمهيد Syntax (Fast-Track Diagnostic Bypass) مع إبقاء مختبرات Context Engineering وAgents.md وWorktrees وExpo Architecture إلزامية. الزمن التقديري: <strong className="font-mono tabular-nums">240–290</strong> ساعة.
            </p>
          </div>
        </div>
        <p className="text-sm">
          <strong>نقطة الالتقاء (Convergence Point):</strong> يلتقي المساران عند <strong>المستوى L13 (Navigation Architecture)</strong> مع تساوي الأساس الهندسي ويتشاركان المسار الاحترافي حتى التخرج (L30) بمعايير موحدة.
        </p>
      </SectionCard>

      {/* 08 */}
      <SectionCard
        id={8}
        title="المنهج التعليمي الكامل — 30 مستوى قابلة للتنفيذ"
        englishSubtitle="Complete 30-Level Curriculum"
        metaNote="افتراض زمني 340–420 ساعة · قابل للتصفية التفاعلية"
        hidden={show(8)}
        onNotify={onNotify}
      >
        <div className="no-print flex flex-wrap items-center gap-3 pt-1">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(
              [
                ['ALL', 'كل المراحل (30)'],
                ['أ', 'أ (1–6)'],
                ['ب', 'ب (7–13)'],
                ['ج', 'ج (14–19)'],
                ['د', 'د (20–26)'],
                ['هـ', 'هـ (27–30)'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setCurrPhase(val)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currPhase === val
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(
              [
                ['ALL', 'كل المسارات'],
                ['AI-First', 'AI-First'],
                ['مشترك', 'مشترك'],
                ['الالتقاء', 'نقطة الالتقاء'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setCurrTrack(val)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currTrack === val
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={currKeyword}
            onChange={(e) => setCurrKeyword(e.target.value)}
            placeholder="تصفية المستويات بالكلمة..."
            aria-label="تصفية جدول المستويات الـ 30"
            className="px-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 min-w-[180px]"
          />

          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mr-auto">
            النتائج: {filteredCurriculumRows.length} / 30
          </span>
        </div>

        <DataTable
          headers={[
            'المستوى',
            'المرحلة',
            'المسار',
            'العنوان',
            'الزمن',
            'المتطلبات',
            'المهارات الرئيسية',
            'المختبر',
            'المشروع / التمرين',
            'معيار الاجتياز',
            'الأخطاء الشائعة',
          ]}
          rows={filteredCurriculumRows}
          monoCols={[0, 4]}
        />
      </SectionCard>

      {/* 09 */}
      <SectionCard
        id={9}
        title="معمارية التعلّم التفاعلي ونظام التكيّف الذكي"
        englishSubtitle="Interactive Learning Architecture & Adaptive Engine"
        metaNote="توصية · Deterministic-First Grading + سلم L1–L6"
        hidden={show(9)}
        onNotify={onNotify}
      >
        <p>
          تعمل المختبرات الـ 11 فوق محرك تعلم موحد يربط بين مواصفة التحدي وحالة المختبر والمدقق الحتمي ومساعد التدرج الذكي. لا يُستخدم LLM لتقييم ما يمكن تقييمه حتمياً (اختبارات الوحدة، استعلامات SQL، شجرة المكونات، فحص AST) لضمان دقة 100% وتكلفة صفرية.
        </p>
        <DataTable headers={LABS_TABLE.headers} rows={LABS_TABLE.rows} monoCols={[0]} />
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pt-2">
          سُلّم التدرج التعليمي الإلزامي (6-Level Scaffolding Protocol)
        </h3>
        <ol className="list-decimal pr-5 space-y-1 text-sm">
          <li><strong>L1 — تلميح استكشافي (Nudge):</strong> سؤال يوجّه انتباه الطالب لموضع الخلل دون تسميته.</li>
          <li><strong>L2 — تشخيص المشكلة (Problem Explanation):</strong> توضيح سبب السلوك غير المتوقع نظرياً.</li>
          <li><strong>L3 — توجيه للمفهوم (Concept Pointer):</strong> ربط الخلل بالمفهوم الهندسي داخل الأكاديمية.</li>
          <li><strong>L4 — مثال مماثل (Analogous Example):</strong> عرض مثال مختلف السياق يوضح نفس المبدأ.</li>
          <li><strong>L5 — هيكل جزئي (Partial Scaffold):</strong> تقديم هيكل الحل مع ترك الأجزاء الجوهرية للطالب.</li>
          <li><strong>L6 — الحل الكامل المشروح (Full Walkthrough):</strong> يُفتح بعد استنفاد المحاولات مع إلزام تمرين تثبيت إضافي لاحتساب الإتقان.</li>
        </ol>
        <MermaidDiagram diagram={DIAGRAMS.learning} isDark={isDark} onNotify={onNotify} />
      </SectionCard>

      {/* 10 */}
      <SectionCard
        id={10}
        title="معمارية المحرر البصري للواجهات"
        englishSubtitle="Visual UI Builder Architecture"
        metaNote="يتطلب PoC-1 · اتجاه واحد IR→TSX في v1"
        hidden={show(10)}
        onNotify={onNotify}
      >
        <p>
          يُخزَّن كل تصميم في شجرة <strong>Declarative Intermediate Representation (IR JSON)</strong> مدققة بـ Zod ومبنية على خصائص <strong>Flexbox حقيقية</strong> ومراجع <strong>Design Tokens</strong> (لا إحداثيات عشوائية أو ألوان صلبة) مع دعم Undo/Redo.
        </p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>Component Registry:</strong> تعريف مقيد للمكونات الـ 15 الأساسية (View, Text, Image, Pressable, TextInput, Button, ScrollView, FlatList, SectionList, Modal, Switch, Card, ListItem, FormField, NavHeader).</li>
          <li><strong>Design Canvas & Hybrid Interaction:</strong> معاينة بمكونات React Native حقيقية على 3 مقاسات + RTL/Dark، مع تفاعل هجين (Tap-to-Insert & Reorder + Drag & Drop عبر Reanimated/Gesture Handler) لأن السحب بالإصبع وحده غير دقيق على الشاشات الصغيرة.</li>
          <li><strong>Clean Code Generator & v2 Reverse Sync:</strong> توليد ملف TSX نظيف يجتاز <code className="ltr-inline">tsc</code> و<code className="ltr-inline">eslint</code> بنسبة 100%. يُرجأ التحليل العكسي (Code → Visual عبر AST Subset + Custom Code Block Fallback) إلى v2 بعد PoC مخصص.</li>
        </ul>
        <MermaidDiagram diagram={DIAGRAMS.visual} isDark={isDark} onNotify={onNotify} />
      </SectionCard>

      {/* 11 */}
      <SectionCard
        id={11}
        title="مختبر نظام التصميم"
        englishSubtitle="Design System Laboratory"
        hidden={show(11)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>محرر Design Tokens:</strong> إدارة هرمية لـ Primitive وSemantic Tokens للألوان (مع مدقق تباين WCAG AA/AAA فوري)، Type Scale، المسافات (4pt/8pt Grid)، انحناءات الحواف، والارتفاعات (Android elevation).</li>
          <li><strong>مبدل السمات الفوري (Multi-Theme Matrix):</strong> اختبار متزامن للشاشات في 4 أوضاع: Light/LTR، Dark/LTR، Light/RTL، وDark/RTL.</li>
          <li><strong>Component Variants Studio:</strong> تصميم حالات المكون (<code className="ltr-inline">default, pressed, disabled, loading, error</code>) وتصديرها كمكتبة <code className="ltr-inline">ui-kit/</code> جاهزة لمشاريع الطالب.</li>
        </ul>
      </SectionCard>

      {/* 12 */}
      <SectionCard
        id={12}
        title="معمارية ساحة الكود وبيئة التشغيل"
        englishSubtitle="Code Playground Architecture (3-Tier Execution)"
        metaNote="يتطلب PoC-2 · حقيقة هندسية"
        hidden={show(12)}
        onNotify={onNotify}
      >
        <p>
          نظراً لعدم إمكانية تشغيل Metro Bundler وGradle بالكامل داخل تطبيق Android على الأجهزة المتوسطة، تُعتمد معمارية تنفيذ ثلاثية المستويات:
        </p>
        <DataTable headers={EXECUTION_TIERS_TABLE.headers} rows={EXECUTION_TIERS_TABLE.rows} />
        <p>
          <strong>قدرات محرر الكود المحمول:</strong> دمج <strong>CodeMirror 6</strong> مجمّع Offline داخل WebView واحد فقط (Lazy Mount) مع شريط مفاتيح برمجي (<code className="ltr-inline">{'{} () => ; "" <>'}</code>)، إبراز صياغة، Virtual File System معزول لكل مشروع، وDiff Viewer لمراجعة تعديلات الوكلاء.
        </p>
      </SectionCard>

      {/* 13 */}
      <SectionCard
        id={13}
        title="مختبر قواعد البيانات"
        englishSubtitle="Database Laboratory"
        metaNote="يتطلب PoC-4 · Expo SQLite معزول"
        hidden={show(13)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>Visual Schema Designer:</strong> إنشاء الجداول والأعمدة وPK/FK والعلاقات (1:1، 1:N، M:N) وتوليد أوامر <code className="ltr-inline">CREATE TABLE</code> تلقائياً.</li>
          <li><strong>Interactive SQL Runner & Query Inspector:</strong> تنفيذ SQL حقيقي على قاعدة Expo SQLite معزولة لكل تمرين مع إعادة تعيين فورية، فحص <code className="ltr-inline">EXPLAIN QUERY PLAN</code>، وتنبيهات ضد SQL Injection.</li>
          <li><strong>Storage Comparator & Offline Sync Simulator:</strong> مقارنة عملية بين Expo SQLite وAsyncStorage وExpo SecureStore (Android Keystore)، ومحاكاة قطع الشبكة وتعديلات Outbox Queue وحل التعارضات.</li>
        </ul>
      </SectionCard>

      {/* 14 */}
      <SectionCard
        id={14}
        title="مختبر واجهات البرمجة والخوادم"
        englishSubtitle="API & Backend Laboratory"
        hidden={show(14)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>منشئ الطلبات (Request Builder):</strong> دعم <code className="ltr-inline">GET/POST/PUT/PATCH/DELETE</code>، Headers، Bearer JWT / API Key، JSON Body، Multipart Upload، ومتغيرات البيئة الآمنة.</li>
          <li><strong>Local Mock Server Engine (Offline) + Fault Injection:</strong> محاكاة نقاط نهاية واقعية مع حقن أعطال متعمدة (تأخير 3 ثوانٍ، 401، 429، 500، أو انقطاع اتصال) للتدرب على Loading/Error/Retry/Pagination.</li>
          <li><strong>مفتش الاستجابة وضوابط SSRF:</strong> توليد كود <code className="ltr-inline">fetch</code> و<code className="ltr-inline">axios</code> و<code className="ltr-inline">TanStack Query Hook</code> مطبّق لـ TypeScript، مع حظر فحص العناوين الخاصة (Private IP / SSRF Protection).</li>
        </ul>
      </SectionCard>

      {/* 15 */}
      <SectionCard
        id={15}
        title="منظومة وكلاء الذكاء الاصطناعي"
        englishSubtitle="AI Agent Ecosystem"
        hidden={show(15)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>هندسة السياق (Context Engineering):</strong> بناء ملفات تعليمات المستودع (<code className="ltr-inline">AGENTS.md / CLAUDE.md / .cursor/rules</code>) لتحديد المعمارية والمكتبات المعتمدة والمحظورة وأوامر الاختبار والأمان.</li>
          <li><strong>القالب القياسي لأمر الوكيل (8 عناصر إلزامية):</strong> الهدف (Goal) · السياق (Context) · الملفات المعنية (Target Files) · القيود (Constraints) · معايير الجودة (Standards) · الاختبارات (Tests) · شروط القبول (Acceptance Criteria) · المخرج المتوقع (Expected Output).</li>
          <li><strong>إطار تقييم المخرجات (6 فحوصات إلزامية):</strong> التحقق من وجود الحزم في npm وتوافقها مع Expo (كشف Slopsquatting)، فحص <code className="ltr-inline">git diff</code>، تشغيل <code className="ltr-inline">tsc --noEmit</code> و<code className="ltr-inline">eslint</code> والاختبارات، كشف الحلول غير المكتملة والتعقيد غير المبرر، ورفض المخرجات المعيبة.</li>
        </ul>
      </SectionCard>

      {/* 16 */}
      <SectionCard
        id={16}
        title="مقارنة أدوات الوكلاء البرمجيين الحديثة (11 أداة)"
        englishSubtitle="AI Coding Agents & Tools Comparison"
        metaNote="تحقق حي مطلوب في Sprint 0 للأسعار والحدود والميزات المستجدة"
        hidden={show(16)}
        onNotify={onNotify}
      >
        <DataTable headers={AI_TOOLS_TABLE.headers} rows={AI_TOOLS_TABLE.rows} />
      </SectionCard>

      {/* 17 */}
      <SectionCard
        id={17}
        title="معمارية تنسيق الوكلاء المتعددين"
        englishSubtitle="Multi-Agent Orchestration & RBAC Matrix"
        hidden={show(17)}
        onNotify={onNotify}
      >
        <p>
          تُدار المنظومة وفق مبدأ <strong>أقل صلاحية (Least Privilege)</strong> وعبر دورة العمل العشرية: <code className="ltr-inline">Research → Plan → Architect → Delegate → Implement → Inspect → Test → Audit → Optimize → Release</code>، مع عزل التوازي بـ <strong>Git Worktrees</strong> وحظر الدمج أو تعديل قواعد الأمان أو النشر دون موافقة بشرية صريحة.
        </p>
        <DataTable headers={AGENTS_TABLE.headers} rows={AGENTS_TABLE.rows} monoCols={[0]} />
        <MermaidDiagram diagram={DIAGRAMS.agents} isDark={isDark} onNotify={onNotify} />
      </SectionCard>

      {/* 18 */}
      <SectionCard
        id={18}
        title="إطار استكشاف GitHub والبحث التقني"
        englishSubtitle="GitHub Discovery & Technical Research Framework"
        hidden={show(18)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>البحث المتقدم في GitHub:</strong> استخدام المشغلات الدقيقة (<code className="ltr-inline">language:typescript &quot;expo&quot; pushed:&gt;2025-01-01 path:package.json</code>)، تتبع Issues الخاصة بـ Android وNew Architecture، وفحص Releases والـ Breaking Changes.</li>
          <li><strong>قائمة فحص المستودع من 10 نقاط (Library Adoption Report):</strong> README، <code className="ltr-inline">package.json</code> وpeerDependencies، كود المصدر وتعريفات TS، بساطة API، الاختبارات، نشاط الالتزامات، Issues المفتوحة، Bundle Size، الأمان، والترخيص القانوني.</li>
          <li><strong>قواعد وكلاء البحث الموثق:</strong> يُرفض أي جواب تقني غير مرفق بـ (رابط المصدر الرسمي، تاريخ النشر/التحديث، الإصدارات المتأثرة، الدليل المقتبس، والقيود والبدائل).</li>
        </ul>
      </SectionCard>

      {/* 19 */}
      <SectionCard
        id={19}
        title="إطار تقييم المصادر المفتوحة والامتثال القانوني"
        englishSubtitle="Open Source Engineering & License Compliance"
        hidden={show(19)}
        onNotify={onNotify}
      >
        <p>
          <strong>نظام التقييم الموزون (100 نقطة):</strong> توافق Expo وRN New Architecture (<span className="font-mono tabular-nums">25%</span>) · نشاط الصيانة (<span className="font-mono tabular-nums">20%</span>) · الوثائق/TS/الاختبارات (<span className="font-mono tabular-nums">15%</span>) · الأمان والاعتماديات (<span className="font-mono tabular-nums">15%</span>) · الأداء وحجم الحزمة (<span className="font-mono tabular-nums">10%</span>) · الترخيص (<span className="font-mono tabular-nums">10%</span>) · النجوم والمجتمع (<span className="font-mono tabular-nums">5%</span> فقط).
        </p>
        <p>
          <strong>مصفوفة Build vs Buy vs Reuse:</strong> <em>Build</em> لجوهر التمايز أو الوظائف البسيطة (&lt;100 سطر) · <em>Reuse</em> لمكتبة تجتاز ≥75/100 · <em>Buy</em> للخدمات عالية المخاطر التشغيلية (المدفوعات، Push، المصادقة المؤسسية، تحليل الانهيارات).
        </p>
        <DataTable headers={LICENSES_TABLE.headers} rows={LICENSES_TABLE.rows} />
      </SectionCard>

      {/* 20 */}
      <SectionCard
        id={20}
        title="منهجية دراسة التطبيقات وتحليل الميزات"
        englishSubtitle="Ethical Clean-Room Feature Research (12 Steps)"
        hidden={show(20)}
        onNotify={onNotify}
      >
        <ol className="list-decimal pr-5 space-y-1 text-sm">
          <li>اختيار تطبيق مرجعي موثوق للميزة (بحث، فلاتر، سلة، محادثة، Offline Mode).</li>
          <li>تحديد نطاق الميزة بدقة (ما يدخل وما يخرج).</li>
          <li>دراسة السلوك التفاعلي (الحالات، الانتقالات، ردود الفعل).</li>
          <li>تحليل حالات الاستخدام (Use Cases & Actors).</li>
          <li>رسم User Flow كامل يشمل مسارات الرجوع والإلغاء.</li>
          <li>تفكيك المكونات (Component Breakdown) دون نسخ التصميم البصري.</li>
          <li>نمذجة البيانات (الكيانات والحقول المحلية والبعيدة).</li>
          <li>تحديد عقود API المطلوبة (Endpoints, Payloads, Pagination).</li>
          <li>تحليل الحالات الاستثنائية (لا إنترنت، فراغ، نصوص طويلة، أخطاء خادم).</li>
          <li>كتابة <strong>Clean-Room Specification</strong> مستقلة بصياغة وهوية خاصة بالطالب.</li>
          <li>التنفيذ الأصيل بهوية Design System الطالب وتوجيه الوكلاء.</li>
          <li>الاختبار والتحقق مقابل شروط القبول المستقلة.</li>
        </ol>
        <div className="p-3.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-sm text-red-900 dark:text-red-200">
          <strong>ضوابط الملكية الفكرية:</strong> مسموح بالاستلهام الوظيفي وإعادة التنفيذ الأصيل؛ ومحظور قطعياً تفكيك APK للغير (Reverse Engineering)، نسخ التصاميم والعلامات التجارية المحمية (Trade Dress)، أو جمع البيانات دون تصريح (Unauthorized Scraping).
        </div>
      </SectionCard>

      {/* 21 */}
      <SectionCard
        id={21}
        title="جودة الكود وتدقيقه"
        englishSubtitle="Code Quality & Inspection"
        hidden={show(21)}
        onNotify={onNotify}
      >
        <p>
          تُفحص المشاريع عبر 12 بُعداً: الاتساق المعماري، سلامة الأنواع (Strict TypeScript)، منع الكود المكرر والميت، منع تسرب الذاكرة، منع إعادة التصيير غير الضرورية، سلامة الاعتماديات، تجنب APIs المتقادمة، معالجة الأخطاء الشاملة، الأداء، إتاحة الوصول (Accessibility)، اتساق واجهة المستخدم، وقابلية الاختبار.
        </p>
        <DataTable headers={QUALITY_TOOLS_TABLE.headers} rows={QUALITY_TOOLS_TABLE.rows} />
      </SectionCard>

      {/* 22 */}
      <SectionCard
        id={22}
        title="إطار التدقيق الأمني وبحث الثغرات"
        englishSubtitle="Security Auditing Framework (OWASP MASVS / MASTG / API)"
        hidden={show(22)}
        onNotify={onNotify}
      >
        <div className="p-3.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-sm text-red-900 dark:text-red-200">
          <strong>قاعدة أخلاقية وقانونية غير قابلة للتفاوض:</strong> يُطبق التدريب الأمني حصرياً على تطبيقات الطالب الخاصة أو تطبيقات الاختبار المصرح بها المعزولة داخل الأكاديمية. يُحظر تماماً فحص أنظمة الغير دون تصريح كتابي.
        </div>
        <p>
          يُبنى المنهج على <strong>OWASP MASVS</strong> و<strong>OWASP MASTG</strong> و<strong>OWASP API Security Top 10</strong>، ويدرّب الطالب على دورة الفرز من 6 خطوات: (1) الكشف الآلي واليدوي ← (2) الفرز بين True Positive وFalse Positive ← (3) تقدير الخطورة (CVSS) ← (4) الإصلاح الجذري ← (5) إعادة الاختبار وإضافة Regression Test ← (6) التقرير الأمني.
        </p>
        <DataTable headers={SECURITY_TOOLS_TABLE.headers} rows={SECURITY_TOOLS_TABLE.rows} />
      </SectionCard>

      {/* 23 */}
      <SectionCard
        id={23}
        title="عدة الإنتاجية والأتمتة للمطور"
        englishSubtitle="Developer Productivity Toolkit"
        hidden={show(23)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>حوكمة Git وGitHub:</strong> فروع منظمة + Conventional Commits، حماية فرع <code className="ltr-inline">main</code>، وقوالب <code className="ltr-inline">ISSUE_TEMPLATE</code> و<code className="ltr-inline">PULL_REQUEST_TEMPLATE</code>.</li>
          <li><strong>خط GitHub Actions القياسي:</strong> <code className="ltr-inline">Gitleaks → Typecheck & Lint → Unit/RNTL Tests → Semgrep & Dependency Audit → Maestro E2E / Preview Build</code>.</li>
          <li><strong>MCP وAgent Skills:</strong> بناء ملفات <code className="ltr-inline">Agent Skills</code> قابلة لإعادة الاستخدام وربط خوادم MCP موثوقة بصلاحيات قراءة أولاً، مع توحيد سكربتات <code className="ltr-inline">package.json</code> (<code className="ltr-inline">check:all, test:e2e, audit:deps, release:preview</code>).</li>
        </ul>
      </SectionCard>

      {/* 24 */}
      <SectionCard
        id={24}
        title="استراتيجية دمج الذكاء الاصطناعي والتحكم بالتكاليف"
        englishSubtitle="AI Integration & Cost Strategy"
        metaNote="توصية معمارية · تحقق حي لأسعار التوكنات"
        hidden={show(24)}
        onNotify={onNotify}
      >
        <p>
          <strong>القاعدة الذهبية:</strong> تعمل 95% من المختبرات والتقييمات الحتمية Offline بتكلفة AI = <span className="font-mono tabular-nums font-semibold">$0</span>. كما أن تشغيل Local LLMs (3B–8B) على هواتف Android الضعيفة والمتوسطة (3–6GB RAM) غير عملي بسبب OOM والحرارة وضعف دقة مراجعة الكود (تُترك كخيار ربط اختياري مع Ollama على حاسوب الطالب).
        </p>
        <DataTable headers={AI_COST_TABLE.headers} rows={AI_COST_TABLE.rows} />
      </SectionCard>

      {/* 25 */}
      <SectionCard
        id={25}
        title="مقارنة التقنيات المقترحة لبناء تطبيق الأكاديمية"
        englishSubtitle="Technical Stack Comparison"
        metaNote="تثبيت الإصدارات الأحدث في Sprint 0"
        hidden={show(25)}
        onNotify={onNotify}
      >
        <DataTable headers={TECH_STACK_TABLE.headers} rows={TECH_STACK_TABLE.rows} />
      </SectionCard>

      {/* 26 */}
      <SectionCard
        id={26}
        title="المعمارية النظامية الشاملة"
        englishSubtitle="System Architecture"
        hidden={show(26)}
        onNotify={onNotify}
      >
        <p>
          تفصل المعمارية بوضوح بين التطبيق المحلي (Offline-First Mobile Client)، طبقة المختبرات المعزولة، الخدمات الخلفية وبوابة الذكاء الاصطناعي، وبيئة التطوير الحقيقية المرافقة (GitHub + Desktop/Codespaces).
        </p>
        <MermaidDiagram diagram={DIAGRAMS.system} isDark={isDark} onNotify={onNotify} />
      </SectionCard>

      {/* 27 */}
      <SectionCard
        id={27}
        title="مقترح مخطط قاعدة البيانات"
        englishSubtitle="Dual-Store Database Schema Proposal"
        hidden={show(27)}
        onNotify={onNotify}
      >
        <p>
          تُصمَّم البيانات بنمط <strong>Dual-Store</strong>: قاعدة بيانات محلية في <strong>Expo SQLite</strong> تقابلها <strong>PostgreSQL</strong> في الخادم، مع جدولين محليين فقط للعمل دون اتصال: <code className="ltr-inline">sync_outbox</code> (لرفع التغييرات بدفعات Idempotent) و<code className="ltr-inline">downloaded_bundles</code> (لإدارة المساحة وتحديث حزم الدروس مع SHA-256).
        </p>
        <MermaidDiagram diagram={DIAGRAMS.er} isDark={isDark} onNotify={onNotify} />
      </SectionCard>

      {/* 28 */}
      <SectionCard
        id={28}
        title="المعمارية الخلفية"
        englishSubtitle="Backend Architecture"
        hidden={show(28)}
        onNotify={onNotify}
      >
        <p>
          <strong>الخدمات الست:</strong> Auth & GitHub OAuth (Short-lived JWT + Rotating Refresh Tokens + RBAC) · Versioned Curriculum CDN · Idempotent Sync API · Project Storage & GitHub Bridge · AI Gateway (Routing + Cache + Quotas + PII Redaction) · Analytics & Telemetry.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="text-xs font-medium text-sky-700 dark:text-sky-400 mb-1">الخيار المعتمد للمراحل 1–18 · توصية</div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              Managed BaaS الهجين (Supabase + Cloudflare R2 + TypeScript AI Gateway)
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              سرعة إطلاق عالية، تكلفة أولية منخفضة، وVendor Lock-in منخفض لأن Supabase مبني على PostgreSQL قياسي مفتوح المصدر مع عزل AI Gateway في خدمة Node/Fastify مستقلة.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">خيار التوسع والمؤسسات · Phase 19</div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              Self-Hosted كامل (NestJS/Fastify + PostgreSQL + Redis + MinIO)
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              تحكم مطلق وصفر Lock-in، مناسب عند تجاوز 50 ألف مستخدم نشط شهرياً أو للنشر الداخلي (On-Premise) للجامعات والمؤسسات.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* 29 */}
      <SectionCard
        id={29}
        title="معمارية التنقل"
        englishSubtitle="Navigation Architecture (Expo Router)"
        hidden={show(29)}
        onNotify={onNotify}
      >
        <p>
          تُبنى الملاحة باستخدام <strong>Expo Router</strong> عبر 5 تبويبات رئيسية (<code className="ltr-inline">Home, Learn, Labs, Projects, Profile</code>) مع فتح المختبرات الثقيلة في شاشات <strong>Full-Screen Stack</strong> لاستغلال كامل مساحة شاشة الهاتف.
        </p>
        <MermaidDiagram diagram={DIAGRAMS.nav} isDark={isDark} onNotify={onNotify} />
      </SectionCard>

      {/* 30 */}
      <SectionCard
        id={30}
        title="جرد الشاشات وتجربة المستخدم (16 شاشة)"
        englishSubtitle="Screen Inventory & Anti-Clutter UX Architecture"
        hidden={show(30)}
        onNotify={onNotify}
      >
        <p>
          <strong>قواعد UX لمكافحة الازدحام:</strong> مهمة رئيسية واحدة في Dashboard · مساحة عمل ≥75% في المختبرات وإخفاء الأدوات في Bottom Sheets · دعم أصيل للوضع الليلي و<strong>RTL عربي</strong> مع إبقاء الكود وSQL وJSON ومسارات الملفات بوضع <strong>LTR منضبط</strong>.
        </p>
        <DataTable headers={SCREENS_TABLE.headers} rows={SCREENS_TABLE.rows} monoCols={[0]} />
      </SectionCard>

      {/* 31 */}
      <SectionCard
        id={31}
        title="مسارات المستخدم الرئيسية"
        englishSubtitle="End-to-End User Flows"
        hidden={show(31)}
        onNotify={onNotify}
      >
        <MermaidDiagram diagram={DIAGRAMS.journey} isDark={isDark} onNotify={onNotify} />
      </SectionCard>

      {/* 32 */}
      <SectionCard
        id={32}
        title="معمارية المكونات ونظام التصميم الداخلي"
        englishSubtitle="Feature-Sliced Component Architecture"
        hidden={show(32)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>طبقة <code className="ltr-inline">ui-primitives</code>:</strong> مكونات ذرية خالصة (AppText, AppButton, Surface, Sheet, SplitPane, CodeBlock) مرتبطة حصراً بـ Design Tokens دون ألوان صلبة.</li>
          <li><strong>طبقة <code className="ltr-inline">lab-shared</code>:</strong> مكونات مشتركة بين المختبرات (LabHeader, ChallengeGoalBar, VerificationResultBanner, ScaffoldHintDrawer, DeviceFrame, DiffViewer).</li>
          <li><strong>طبقة <code className="ltr-inline">features/*</code>:</strong> كل مختبر في وحدة مستقلة (<code className="ltr-inline">store, engine, components, verifiers</code>) دون اعتماديات دائرية.</li>
          <li><strong>إتاحة الوصول (Accessibility by Default):</strong> مساحة لمس ≥48×48dp، دعم Font Scaling، <code className="ltr-inline">accessibilityLabel</code>، واحترام <code className="ltr-inline">prefers-reduced-motion</code>.</li>
        </ul>
      </SectionCard>

      {/* 33 */}
      <SectionCard
        id={33}
        title="هيكل المستودع المقترح"
        englishSubtitle="Conceptual Monorepo Structure (pnpm + Turborepo)"
        metaNote="توصية معمارية · مخطط مفاهيمي"
        hidden={show(33)}
        onNotify={onNotify}
      >
        <pre className="ltr-block rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-6">
{`ai-first-android-academy/          # pnpm workspaces + Turborepo
├── apps/
│   ├── mobile/                    # تطبيق Android التعليمي (Expo + Expo Router)
│   │   ├── app/                   # مسارات Expo Router فقط (Thin Screens)
│   │   ├── features/              # المختبرات (visual-builder, db-lab, api-lab, ...)
│   │   └── assets/                # حزم CodeMirror Offline والخطوط والأيقونات
│   └── api/                       # الخادم الخلفي وAI Gateway (TypeScript/Fastify)
├── packages/
│   ├── shared-contracts/          # عقود Zod وTypeScript المشتركة (API, Progress, IR)
│   ├── visual-ir-engine/          # محرك IR ومولد الكود النظيف (قابل للاختبار مستقلاً)
│   ├── learning-verifiers/        # المدققات الحتمية (AST, SQL Rules, Prompt Checker)
│   ├── design-tokens/             # نظام التصميم والسمات Light/Dark وRTL
│   └── curriculum-content/        # حزم الـ 30 مستوى والـ 10 مشاريع (Versioned JSON/MDX)
├── docs/                          # الوثائق الهندسية وADRs وتقارير PoC
├── .github/                       # Workflows (CI/CD, Security Scans, PR Templates)
└── AGENTS.md                      # دستور الوكلاء البرمجيين للمشروع نفسه`}
        </pre>
      </SectionCard>

      {/* 34 */}
      <SectionCard
        id={34}
        title="معمارية العمل دون اتصال والمزامنة"
        englishSubtitle="Offline-First & Transactional Outbox Architecture"
        hidden={show(34)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>Local-First Source of Truth:</strong> القراءة الفورية من Expo SQLite وحزم مستويات خفيفة (~2–8 MB لكل مستوى بدون فيديوهات ثقيلة).</li>
          <li><strong>Transactional Outbox + Idempotency:</strong> تسجيل التعديلات في <code className="ltr-inline">sync_outbox</code> مع <code className="ltr-inline">idempotency_key</code> ورفعها بدفعات عند عودة الشبكة.</li>
          <li><strong>حل التعارضات (Conflict Resolution):</strong> <em>Max/Union Merge</em> لتقدم الدروس وSkill Mastery؛ و<em>Versioned Snapshots</em> لمسودات المشاريع والـ Visual Builder، مع Graceful Degradation لخدمات AI وGitHub.</li>
        </ul>
        <MermaidDiagram diagram={DIAGRAMS.offlineSync} isDark={isDark} onNotify={onNotify} />
      </SectionCard>

      {/* 35 */}
      <SectionCard
        id={35}
        title="معمارية الأمان وحماية المنصة"
        englishSubtitle="Platform Security Architecture"
        hidden={show(35)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>عزل تنفيذ الكود (Sandboxed Execution):</strong> WebView معزول بـ CSP صارم (<code className="ltr-inline">connect-src 'none'</code>)، بدون <code className="ltr-inline">allowFileAccess</code>، وبمهلة 2s؛ وحاويات سحابية سريعة الزوال (gVisor / Firecracker) لـ Tier 3.</li>
          <li><strong>أمن مفاتيح BYOK والأسرار:</strong> حفظ حصري في <strong>Expo SecureStore</strong> (Android Keystore) مع PII/Secret Scrubbing في Logs وSentry.</li>
          <li><strong>الحماية من Prompt Injection:</strong> فصل صارم بين تعليمات النظام ومدخلات المستخدم، مخرجات JSON مهيكلة، ومنع AI Tutor من أي صلاحيات كتابة على الخادم.</li>
          <li><strong>الخصوصية والامتثال:</strong> TLS 1.3، تقليل البيانات، وحق تصدير وحذف الحساب بالكامل (Google Play Data Safety / GDPR).</li>
        </ul>
      </SectionCard>

      {/* 36 */}
      <SectionCard
        id={36}
        title="استراتيجية الأداء وتوافق أجهزة Android الضعيفة والمتوسطة"
        englishSubtitle="Performance Strategy & Low-End Device Envelope"
        metaNote="افتراض أهداف أولية · تتطلب قياساً مخبرياً"
        hidden={show(36)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>الأجهزة المستهدفة:</strong> Android 9/10+ (API 28/29+ وفق أحدث Expo SDK)، جهاز مرجعي ضعيف <strong>RAM 3–4 GB</strong>، حجم التطبيق عند التنزيل &lt;<span className="font-mono tabular-nums">60 MB</span>، وسقف الكاش ≤<span className="font-mono tabular-nums">150 MB</span>.</li>
          <li><strong>ميزانيات الأداء:</strong> Cold Start ≤<span className="font-mono tabular-nums">2.5s</span> (عبر Macrobenchmark) · FlashList/FlatList مضبوط للقوائم · <strong>قاعدة WebView واحد نشط فقط (Lazy Mount)</strong> لتفادي OOM · صور SVG/WebP عبر <code className="ltr-inline">expo-image</code> · إيقاف الحركات والمستمعات في الخلفية (<code className="ltr-inline">AppState</code>).</li>
        </ul>
      </SectionCard>

      {/* 37 */}
      <SectionCard
        id={37}
        title="استراتيجية الاختبار وضمان الجودة (9 طبقات)"
        englishSubtitle="Testing & Quality Assurance Strategy"
        hidden={show(37)}
        onNotify={onNotify}
      >
        <DataTable headers={QA_LAYERS_TABLE.headers} rows={QA_LAYERS_TABLE.rows} />
      </SectionCard>

      {/* 38 */}
      <SectionCard
        id={38}
        title="محفظة المشاريع العملية الـ 10"
        englishSubtitle="Practical Project Portfolio (P01–P10)"
        hidden={show(38)}
        onNotify={onNotify}
      >
        <p>
          يبني الطالب كل مشروع من الصفر عبر دورة <code className="ltr-inline">Spec → Design → Multi-Agent Impl → Audit → Test</code> في مستودع GitHub خاص به (لا توجد مشاريع جاهزة للنسخ).
        </p>
        <DataTable headers={PORTFOLIO_PROJECTS_TABLE.headers} rows={PORTFOLIO_PROJECTS_TABLE.rows} />
      </SectionCard>

      {/* 39 */}
      <SectionCard
        id={39}
        title="تعريف الإصدار الأولي الأدنى القيم (MVP — v1.0)"
        englishSubtitle="Minimum Viable Product Scope Freeze"
        hidden={show(39)}
        onNotify={onNotify}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-2">
              داخل MVP (يُطلق بنهاية الشهر الرابع)
            </h3>
            <ul className="list-disc pr-5 space-y-1 text-sm text-slate-600 dark:text-slate-400">
              <li>Onboarding + اختبار تحديد المستوى + المساران + Design System (Light/Dark + RTL).</li>
              <li>المستويات <strong>L01–L12</strong> كاملة + التقييمات الحتمية + Documentation Center (Offline-First).</li>
              <li>4 مختبرات جوهرية: <strong>Visual UI Builder v1</strong> (اتجاه واحد IR→TSX)، <strong>Code Understanding Lab v1</strong> (Tier 1 Sandbox)، <strong>Prompt & Agent Simulator v1</strong>، و<strong>Database Lab Lite v1</strong>.</li>
              <li>AI Tutor التدرجي (L1–L6) عبر AI Gateway + Caching + BYOK + المشاريع P01 وP02.</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
              مؤجل لما بعد MVP (v1.1 – v2.0)
            </h3>
            <ul className="list-disc pr-5 space-y-1 text-sm text-slate-600 dark:text-slate-400">
              <li>التحويل ثنائي الاتجاه المقيد (Code → Visual) داخل Visual Builder.</li>
              <li>Design System Studio الكامل، Navigation Graph Lab، API Mock Fault Injector، Animation/Native Labs، Security Vulnerable Sandbox، ومحاكي Multi-Agent Worktrees.</li>
              <li>المستويات L13–L30 والمشاريع P03–P10 (تُطرح على موجتين منتظمتين).</li>
              <li>التكامل العميق المباشر مع GitHub PRs وCloud Sandbox Runners.</li>
            </ul>
          </div>
        </div>
      </SectionCard>

      {/* 40 */}
      <SectionCard
        id={40}
        title="خارطة طريق التطوير التنفيذية — 19 مرحلة على 12 شهراً"
        englishSubtitle="12-Month Development Roadmap"
        metaNote="افتراض فريق أساسي من 7 متخصصين"
        hidden={show(40)}
        onNotify={onNotify}
      >
        <p className="text-sm">
          تفترض الخطة فريقاً أساسياً متمرساً من 7 أفراد: 1 Architect/Tech Lead، 2 React Native/Expo Engineers، 1 Backend/AI Engineer، 1 UI/UX & Design Systems Designer، 1 Technical Curriculum Designer، و1 QA/Security Engineer.
        </p>
        <MermaidDiagram diagram={DIAGRAMS.roadmap} isDark={isDark} onNotify={onNotify} />

        <div className="no-print flex flex-wrap items-center gap-2 pt-1">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(
              [
                ['ALL', 'كل المراحل (19)'],
                ['Wave 1 (MVP)', 'Wave 1: MVP'],
                ['Wave 2', 'Wave 2: Data/API'],
                ['Wave 3', 'Wave 3: Agents/Sec'],
                ['Wave 4', 'Wave 4: Launch'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setRoadWave(val)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  roadWave === val
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mr-auto">
            المراحل المعروضة: {filteredRoadmapRows.length} / 19
          </span>
        </div>

        <DataTable
          headers={['المرحلة', 'الموجة', 'الزمن', 'التبعيات', 'المخرجات الأساسية', 'أبرز خطر', 'معايير القبول ومؤشرات الإنجاز (KPIs)']}
          rows={filteredRoadmapRows}
          monoCols={[2]}
        />
      </SectionCard>

      {/* 41 */}
      <SectionCard
        id={41}
        title="سجل المخاطر وإدارتها (14 خطراً)"
        englishSubtitle="Risk Register & Mitigation Strategy"
        hidden={show(41)}
        onNotify={onNotify}
      >
        <div className="no-print flex flex-wrap items-center gap-2 pt-1">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(
              [
                ['ALL', 'كل المخاطر (14)'],
                ['P0', 'P0 · حرجة (6)'],
                ['P1', 'P1 · عالية (5)'],
                ['P2', 'P2 · متوسطة (3)'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setRiskPrio(val)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  riskPrio === val
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mr-auto">
            المعروض: {filteredRiskRows.length} / 14
          </span>
        </div>

        <DataTable
          headers={['#', 'الخطر', 'الاحتمالية', 'التأثير', 'الأولوية', 'استراتيجية التخفيف والحل', 'البديل (Fallback)', 'شرط قبول الخطر']}
          rows={filteredRiskRows}
          priorityCol={4}
          monoCols={[0]}
        />
      </SectionCard>

      {/* 42 */}
      <SectionCard
        id={42}
        title="تقدير التكاليف والاستدامة المالية"
        englishSubtitle="CapEx & OpEx Cost Estimation"
        metaNote="تقديرات تخطيطية · تحتاج تحقق حي للأسعار في Sprint 0"
        hidden={show(42)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>تكلفة التأسيس (CapEx — 12 شهراً):</strong> الفريق الأساسي (7 متخصصين) تقديرياً <span className="font-mono tabular-nums font-semibold">$210,000 – $420,000</span> لسنة التأسيس الكاملة (أو <span className="font-mono tabular-nums font-semibold">$70,000 – $140,000</span> لإنجاز MVP خلال الأشهر الـ 4 الأولى حسب الموقع الجغرافي).</li>
          <li><strong>أجهزة وتراخيص:</strong> مزرعة أجهزة اختبار Android حقيقية (4 أجهزة ضعيفة/متوسطة/تابلت) <span className="font-mono tabular-nums">~$1,200 – $1,800</span> مرة واحدة + حسابات Google Play وFigma وأدوات الأمان <span className="font-mono tabular-nums">~$2,000 – $4,000</span> سنوياً.</li>
        </ul>
        <DataTable headers={OPEX_TABLE.headers} rows={OPEX_TABLE.rows} monoCols={[1, 2, 3]} />
      </SectionCard>

      {/* 43 */}
      <SectionCard
        id={43}
        title="معايير القبول الهندسية والتعليمية"
        englishSubtitle="System & Educational Acceptance Criteria"
        hidden={show(43)}
        onNotify={onNotify}
      >
        <ol className="list-decimal pr-5 space-y-1.5">
          <li><strong>النظام الشامل:</strong> إكمال الدروس المنزّلة والمختبرات المحلية في Airplane Mode ومزامنة النتائج دون فقد؛ نجاح 100% في <code className="ltr-inline">tsc --noEmit</code> و<code className="ltr-inline">eslint</code> والاختبارات وMaestro E2E؛ معدل Crash-Free ≥<span className="font-mono tabular-nums">99.5%</span> على جهاز 4GB RAM؛ دعم كامل لـ Dark/RTL/LTR.</li>
          <li><strong>Visual UI Builder:</strong> بناء شاشة من 10+ مكونات وDesign Tokens وتوليد ملف TSX نظيف يمرر TypeScript وESLint دون تعديل يدوي، مع معاينة فورية على 3 مقاسات.</li>
          <li><strong>Code / DB / API Labs:</strong> عزل كامل (0 تسرب لبيانات التطبيق)، إيقاف الحلقات اللانهائية ≤<span className="font-mono tabular-nums">2s</span>، إعادة تعيين فورية لقاعدة بيانات المختبر، وعمل سيناريوهات Mock API وحقن الأخطاء محلياً.</li>
          <li><strong>AI Tutor & Agent Labs:</strong> التزام ≥<span className="font-mono tabular-nums">95%</span> بسلم L1–L6 في AI Evals، تشفير BYOK عبر SecureStore، وفرض بوابات الموافقة البشرية في Agent Manager.</li>
          <li><strong>الفعالية التعليمية:</strong> قدرة متعلم مبتدئ (L0) في الاختبار التجريبي على تحويل فكرة بسيطة إلى مواصفة وواجهة وكود مُراجع ومُختبر خلال أول 3 مستويات دون نسخ أعمى.</li>
        </ol>
      </SectionCard>

      {/* 44 */}
      <SectionCard
        id={44}
        title="استراتيجية الصيانة وتحديث المنصة"
        englishSubtitle="Maintenance & Anti-Rot Strategy"
        hidden={show(44)}
        onNotify={onNotify}
      >
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>دورة ترقية Expo & React Native:</strong> ترقية منظمة كل إصدارين أو كل 6 أشهر في فرع معزول مع تشغيل كامل مصفوفة Maestro والأداء؛ لا قفز لإصدارات تجريبية في الإنتاج.</li>
          <li><strong>مكافحة تقادم المحتوى (Anti-Rot Pipeline):</strong> فصل المعرفة إلى 80% مبادئ هندسية ثابتة و20% أدلة أدوات متغيرة في Versioned Content Bundles تتحدث شهرياً (خلال ≤14 يوماً عند تغيير أداة كبرى) + تدقيق ربع سنوي للروابط.</li>
          <li><strong>الاستجابة الأمنية وحلقة تحسين المنهج:</strong> Dependabot وTrivy يومياً، سد الثغرات الحرجة (Critical CVEs) خلال ≤72 ساعة (عبر EAS Update لطبقة JS أو إصدار طارئ لـ Native)، ومراجعة نقاط التعثر شهرياً.</li>
        </ul>
      </SectionCard>

      {/* 45 */}
      <SectionCard
        id={45}
        title="خطة التوسع المستقبلي"
        englishSubtitle="Future Expansion (Post v1.0)"
        hidden={show(45)}
        onNotify={onNotify}
      >
        <ol className="list-decimal pr-5 space-y-1.5">
          <li><strong>البيئة المرافقة على الويب وVS Code / Cursor Companion Extension:</strong> مزامنة لحظية لـ <code className="ltr-inline">AGENTS.md</code> والسياق وتقييمات المشاريع بين الهاتف والحاسوب.</li>
          <li><strong>دعم تطوير ونشر iOS:</strong> مسار تكميلي لخصائص iOS (Xcode / App Store Connect / EAS iOS Builds) دون تشتيت مسار Android الأساسي.</li>
          <li><strong>وضع الجامعات والشركات (Enterprise & University LMS):</strong> لوحات متابعة للمدرّبين، مراجعات جماعية، واستضافة ذاتية مع SSO ومزودي نماذج داخليين.</li>
          <li><strong>مسارات التخصص المتقدم:</strong> Expo Native Modules (Kotlin/C++ JSI)، وOn-Device AI Inference عند نضج الأجهزة، وMobile DevSecOps المتقدم.</li>
          <li><strong>مجتمع مراجعة الكود بالأقران (Peer Code Review Arena):</strong> تقييم مشاريع الزملاء وفق Rubrics الأكاديمية للطلاب المتقدمين (L2/L3).</li>
        </ol>
      </SectionCard>

      {/* 46 */}
      <SectionCard
        id={46}
        title="المراجعة الهندسية المستقلة، سجل PoCs، وبوابة Sprint 0"
        englishSubtitle="Independent Engineering Audit, Mandatory PoC Register & Sprint 0 Gate"
        metaNote="بوابة إلزامية قبل كتابة كود الإنتاج"
        hidden={show(46)}
        onNotify={onNotify}
      >
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          أبرز التصحيحات المدمجة من المراجعة الهندسية المستقلة
        </h3>
        <ul className="list-disc pr-5 space-y-1 text-sm">
          <li>حصر Visual UI Builder v1 في اتجاه <strong>IR → Clean TSX</strong> وتأجيل التحليل العكسي المقيد (Code → Visual) لـ v2 بعد PoC.</li>
          <li>اعتماد وضع تفاعل هجين إلزامي (Tap-to-Insert & Reorder + Drag & Drop) بدلاً من السحب الحر فقط على شاشات الهواتف الصغيرة.</li>
          <li>فرض قاعدة معمارية صارمة: <strong>WebView واحد نشط فقط (Lazy Mount)</strong> لتفادي انهيارات الذاكرة (OOM) على هواتف 3–4GB RAM.</li>
          <li>تطبيق <strong>Deterministic-First Grading</strong> للسيطرة على تكلفة تقييم المشاريع والمختبرات مع Caching وBYOK.</li>
          <li>تخصيص بوابة <strong>Sprint 0 Verification Gate</strong> لتوثيق الإصدارات والأسعار الحية وتنفيذ الـ 4 PoCs قبل تجميد المعمارية.</li>
        </ul>

        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pt-3">
          سجل تجارب إثبات الجدوى الإلزامية (Mandatory PoC Register)
        </h3>
        <DataTable headers={POCS_TABLE.headers} rows={POCS_TABLE.rows} monoCols={[0]} />

        <div className="pt-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                قائمة تحقق بوابة Sprint 0 التفاعلية للفريق
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                تُحفظ حالة الإنجاز محلياً في المتصفح لمتابعة الجاهزية قبل بدء التطوير.
              </p>
            </div>
            <div className="flex items-center gap-3 no-print">
              <span className="text-xs font-mono tabular-nums font-semibold text-sky-700 dark:text-sky-400">
                {doneCount}/{SPRINT0_CHECKLIST.length} ({donePct}%)
              </span>
              {doneCount > 0 && (
                <button
                  type="button"
                  onClick={onResetSprint0}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200 dark:border-slate-800 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  إعادة ضبط
                </button>
              )}
            </div>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-sky-600 dark:bg-sky-400 transition-all duration-200"
              style={{ width: `${donePct}%` }}
            />
          </div>

          <div className="space-y-2">
            {SPRINT0_CHECKLIST.map((item, idx) => {
              const checked = Boolean(sprint0Checks[idx]);
              return (
                <label
                  key={item}
                  className={`flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                    checked
                      ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 text-slate-500 dark:text-slate-400'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleSprint0(idx)}
                    className="mt-1 w-4 h-4 rounded accent-sky-600 shrink-0 cursor-pointer"
                  />
                  <span className={`text-sm leading-6 ${checked ? 'line-through' : ''}`}>
                    <span className="font-mono tabular-nums text-xs text-slate-400 ml-1.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {item}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="pt-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
            المصادر الرسمية المعتمدة لبوابة التحقق الحي (Sprint 0 Verification Sources)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {VERIFICATION_SOURCES.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-500 dark:hover:border-sky-400 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 ltr-inline truncate">
                    {src.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 ltr-inline truncate">
                    {src.scope}
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
