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
} from './blueprintData';
import { DIAGRAMS } from './diagrams';

export function generateAgentBlueprintMarkdown(): string {
  return `# AGENTS_BLUEPRINT.md — AI-First Android Development Academy (v1.0)
> Auto-exported master engineering context for AI Coding Agents (Claude Code, OpenAI Codex, Cursor, Windsurf, Cline, Roo Code).

## 1. Mission & Non-Negotiable Architecture Rules
- **Product:** Interactive Android Learning Academy for Expo & React Native (AI-First Software Engineering).
- **Strict Layer Separation:** The Android app is an interactive learning, visual building, and sandbox lab environment — NOT a full Metro/Gradle IDE. Real Expo production apps are built via companion GitHub Repos, Desktop IDEs (VS Code/Cursor/CLI), or Cloud Sandboxes (Codespaces).
- **Offline-First Core ($0 AI Variable Cost):** 95% of curriculum content, local labs, and deterministic verifiers (AST, SQL, IR, Unit Tests) MUST work offline at $0 AI cost. AI Tutor is an optional layer routed through an AI Gateway with Prompt/Semantic Caching, Hard Quotas, and BYOK.
- **Target Device & Memory Envelope:** Android API 28/29+ (verify with latest Expo SDK in Sprint 0), baseline low/mid-tier device 3–4GB RAM, Cold Start <= 2.5s, **STRICT MAXIMUM of 1 active WebView (Lazy Mount)** at any time.
- **Security Constraints:** Sandboxed JS execution (CSP \`connect-src 'none'\`, 2s execution timeout, no file system access); BYOK keys stored ONLY in \`Expo SecureStore\` (Android Keystore); PII/secret scrubbing in logs/Sentry; OWASP security auditing labs ONLY on authorized isolated sandbox apps.
- **Human-in-the-Loop Governance:** Agents must NEVER merge to \`main\`, modify security policies, add GPL/copyleft dependencies to closed code, delete databases, or publish store releases without explicit human approval.

## 2. Sprint 0 Mandatory Verification & PoC Gate (BEFORE Production Code)
${SPRINT0_CHECKLIST.map((item, idx) => `${idx + 1}. ${item}`).join('\n')}

### Mandatory PoC Acceptance Criteria
${POCS_TABLE.rows.map((r) => `- **${r[0]} (${r[1]}):** Target: ${r[3]} | Fallback: ${r[4]}`).join('\n')}

## 3. Approved MVP Scope (v1.0 — Months 1–4)
- **Paths & Placement:** Diagnostic 15-min Placement Test routing into **AI-First (L0)** or **AI-Enhanced (L1+)**, converging at **L13 Navigation Architecture**.
- **Curriculum & Docs:** Levels L01–L12 + Offline Documentation Center (Versioned JSON Bundles).
- **4 Core Labs (v1):**
  1. **Visual UI Builder v1:** One-way \`Declarative IR (JSON) -> Clean TSX\` only (15 components, Flexbox-only, Design Tokens, hybrid Tap-to-Insert + Drag/Drop). Reverse \`Code -> Visual\` is strictly deferred to v2.
  2. **Code Understanding Lab v1:** Offline CodeMirror 6 WebView + Tier 1 isolated JS/TS sandbox (2s timeout).
  3. **Prompt & Agent Simulator v1:** 8-part task brief checker, Hallucination Hunter, PR review simulator.
  4. **Database Lab Lite v1:** Isolated Expo SQLite runner with instant reset.
- **AI Tutor:** 6-Level Scaffolding State Machine (L1 Nudge -> L6 Walkthrough + mandatory reinforcement) via AI Gateway + Cache + Quotas + BYOK.
- **Portfolio Projects:** Workspace & GitHub export for **P01 (Calculator)** and **P02 (Task Manager)**.

## 4. Target Monorepo Architecture (pnpm + Turborepo)
\`\`\`text
ai-first-android-academy/
├── apps/
│   ├── mobile/          # Expo + Expo Router + TS Strict + Reanimated + Zustand + TanStack Query + Expo SQLite/SecureStore/FileSystem + RHF + Zod
│   └── api/             # Fastify/TypeScript Backend + AI Gateway (Supabase PostgreSQL + Cloudflare R2/CDN)
├── packages/
│   ├── shared-contracts/    # Shared Zod schemas (API, Progress, Visual IR)
│   ├── visual-ir-engine/    # Declarative IR & deterministic TSX code generator
│   ├── learning-verifiers/  # Deterministic AST, SQL, IR, and Prompt graders
│   ├── design-tokens/       # Light/Dark + RTL/LTR token engine
│   └── curriculum-content/  # Versioned JSON/MDX bundles (L01–L30, P01–P10)
├── docs/
├── .github/
└── AGENTS.md
\`\`\`

## 5. Multi-Agent RBAC Matrix (10 Specialized Roles)
${AGENTS_TABLE.rows.map((r) => `- **${r[0]}. ${r[1]}** (${r[3]}): ${r[2]} -> Output: ${r[4]}`).join('\n')}

## 6. Critical P0 Risks & Mandatory Guardrails
${RISK_REGISTER.filter((r) => r.priority === 'P0')
  .map((r) => `- **${r.id} (${r.risk}):** ${r.mitigation} | Acceptance: ${r.acceptanceCondition}`)
  .join('\n')}

## 7. System-Level Acceptance Criteria
1. Full Airplane Mode completion of downloaded levels & local labs with zero-loss Idempotent Outbox sync.
2. 100% pass on \`tsc --noEmit\`, \`eslint\`, Jest/RNTL, and Maestro E2E; Crash-Free >= 99.5% on 4GB RAM Android.
3. Full RTL Arabic + Dark Mode support while keeping Code, SQL, JSON, and file paths strictly LTR.
4. Visual Builder generated TSX passes \`tsc\` and \`eslint\` unmodified.
5. AI Tutor adheres to L1–L6 Scaffolding >= 95% in automated Golden Dataset Evals.
`;
}

export function generateRepoAgentsMd(): string {
  return `# AGENTS.md — Repository Constitution (AI-First Android Development Academy)

## Golden Rules for Coding Agents
1. **Read Before Writing:** Always inspect \`packages/shared-contracts\` and relevant ADRs in \`docs/\` before proposing edits.
2. **Strict TypeScript:** Never use \`any\`, \`@ts-ignore\`, or untyped API responses. Validate all external payloads and Visual IR trees with Zod.
3. **Offline-First & Zero-AI Core:** Never gate core learning labs or deterministic grading behind LLM calls.
4. **WebView Memory Cap:** Never mount more than ONE WebView instance simultaneously. Use lazy mount and unmount on screen blur.
5. **Security Non-Negotiables:**
   - Never store tokens or BYOK keys in \`AsyncStorage\` or log them; use \`Expo SecureStore\` exclusively.
   - Use parameterized SQL queries only in Expo SQLite.
   - Keep sandboxed WebViews under strict CSP (\`connect-src 'none'\`) with a 2-second execution timeout.
   - Reject GPL/AGPL dependencies in closed-source bundles.
6. **RTL + LTR Discipline:** UI supports Arabic RTL and Dark Mode via Design Tokens (no hardcoded hex values); Code, SQL, JSON, and file paths MUST remain strictly LTR.
7. **Verification Before PR:** Run \`pnpm typecheck && pnpm lint && pnpm test\` before reporting completion.
8. **Human Approval Required:** Never push directly to \`main\`, alter security rules, or trigger store builds/releases without explicit human sign-off.

## Standard Task Brief Checklist (Required in Every Spec)
Goal | Context | Target Files | Constraints | Quality Standards | Required Tests | Acceptance Criteria | Expected Output
`;
}

export function generateBlueprintJson(): string {
  return JSON.stringify(
    {
      meta: {
        name: 'AI-First Android Development Academy — Master Blueprint',
        version: '1.0',
        totalSections: 46,
        totalCurriculumLevels: CURRICULUM_LEVELS.length,
        totalRoadmapPhases: ROADMAP_PHASES.length,
        totalRisks: RISK_REGISTER.length,
        totalDiagrams: Object.keys(DIAGRAMS).length,
      },
      layers: LAYERS_TABLE,
      personas: PERSONAS_TABLE,
      competitors: COMPETITORS_TABLE,
      curriculumLevels: CURRICULUM_LEVELS,
      labs: LABS_TABLE,
      executionTiers: EXECUTION_TIERS_TABLE,
      aiTools: AI_TOOLS_TABLE,
      agentRoles: AGENTS_TABLE,
      licenses: LICENSES_TABLE,
      qualityTools: QUALITY_TOOLS_TABLE,
      securityTools: SECURITY_TOOLS_TABLE,
      aiCostTiers: AI_COST_TABLE,
      techStack: TECH_STACK_TABLE,
      screens: SCREENS_TABLE,
      qaLayers: QA_LAYERS_TABLE,
      portfolioProjects: PORTFOLIO_PROJECTS_TABLE,
      roadmapPhases: ROADMAP_PHASES,
      riskRegister: RISK_REGISTER,
      opexEstimates: OPEX_TABLE,
      mandatoryPocs: POCS_TABLE,
      sprint0Checklist: SPRINT0_CHECKLIST,
      verificationSources: VERIFICATION_SOURCES,
      diagrams: DIAGRAMS,
    },
    null,
    2
  );
}
