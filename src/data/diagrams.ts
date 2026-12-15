import type { DiagramSpec } from './blueprintTypes';

export const DIAGRAMS: Record<string, DiagramSpec> = {
  learning: {
    id: 'learning',
    title: 'محرك التعلم التكيفي والتدرج التعليمي (Adaptive Learning & Scaffolding)',
    caption: 'تقييم حتمي أولاً بتكلفة صفرية ثم تدرج من 6 مستويات L1–L6 لمنع تسرب الحل النهائي.',
    code: `flowchart TD
    A["الطالب يبدأ تحدي في المختبر"] --> B["محاولة تنفيذ عملية"]
    B --> C{"المدقق الحتمي (AST / SQL / Tests / IR)"}
    C -- "ناجح 100%" --> D["تحديث Skill Graph + فتح التحدي التالي"]
    C -- "فشل / خطأ" --> E["تصنيف نوع الخطأ (Misconception Tag)"]
    E --> F{"هل المساعد الذكي مفعل ومسموح؟"}
    F -- "Offline / بدون AI" --> G["تلميحات محلية من قاعدة المحتوى"]
    F -- "وضع AI Tutor" --> H["محرك التدرج (L1 تلميح → L5 هيكل جزئي)"]
    H --> J{"هل استُنفدت المحاولات؟"}
    J -- "لا" --> B
    J -- "نعم" --> K["L6 الحل الكامل المشروح + تمرين تثبيت إلزامي"]
    K --> B`,
  },
  visual: {
    id: 'visual',
    title: 'تدفق بيانات المحرر البصري للواجهات (Visual UI Builder Pipeline)',
    caption: 'تخزين التصميم في شجرة IR مقيدة وتوليد كود TypeScript/React Native نظيف وقابل للصيانة.',
    code: `flowchart LR
    UI["Canvas / Layer Tree / Inspector"] --> Store["IR Store (Zustand + Undo/Redo)"]
    Tokens["Design Token Manager"] --> Store
    Store --> Preview["Live RN Preview (3 مقاسات + RTL + Dark)"]
    Store --> Gen["Deterministic IR-to-TSX Code Generator"]
    Gen --> Code["Clean TypeScript / RN Code"]
    Code -. "v2: AST Subset Parser" .-> Val{"مدقق AST"}
    Val -- "صالح ضمن النطاق" --> Store
    Val -- "منطق متقدم" --> Custom["وضع Custom Code Block الآمن"]`,
  },
  agents: {
    id: 'agents',
    title: 'تنسيق الوكلاء المتعددين وبوابات الموافقة البشرية (Multi-Agent Orchestration)',
    caption: 'توزيع الأدوار الـ 10 وفق أقل صلاحية وعزل التوازي عبر Git Worktrees مع 3 بوابات موافقة بشرية.',
    code: `flowchart TD
    H["المهندس / الطالب (Orchestrator & Approver)"] --> R["1. Research Agent"]
    R --> A["2. Architecture & 3. UI/UX Agents"]
    A --> G1{"بوابة موافقة بشرية #1: الخطة والعقود"}
    G1 -- "مرفوض" --> A
    G1 -- "معتمد" --> Split["تقسيم المهام عبر Git Branches / Worktrees"]
    Split --> C1["4a. Coding Agent (Worktree A)"]
    Split --> C2["4b. Coding Agent (Worktree B)"]
    C1 & C2 --> CI["بوابة CI: TypeScript + Lint + Unit Tests"]
    CI --> T["5. Testing"]
    CI --> CR["6. Code Review"]
    CI --> SEC["7. Security"]
    CI --> PERF["8. Performance"]
    T & CR & SEC & PERF --> G2{"بوابة موافقة بشرية #2: مراجعة Diff والتدقيق"}
    G2 -- "ملاحظات" --> Split
    G2 -- "معتمد للدمج" --> Merge["دمج إلى Main + 9. Documentation"]
    Merge --> Rel["10. Release Agent → موافقة بشرية #3 للإطلاق"]`,
  },
  system: {
    id: 'system',
    title: 'المعمارية النظامية الشاملة (System Architecture)',
    caption: 'فصل صارم بين تطبيق Android المحلي (Offline-First)، الخدمات الخلفية، وبيئة التطوير الحقيقية.',
    code: `flowchart TB
    subgraph Device["تطبيق Android التعليمي (Expo / React Native — Offline-First)"]
      UI["واجهة المستخدم والتنقل (Expo Router + Design System)"]
      LE["محرك التعلم التكيفي والمدقق الحتمي"]
      Labs["المختبرات المحلية الـ 11 (Visual / Code / SQLite / API / Agents)"]
      LocalData["التخزين المحلي: Expo SQLite + FileSystem + SecureStore"]
    end

    subgraph Cloud["الخدمات الخلفية (Platform Backend)"]
      API["Core API (Auth, Progress, Sync, Projects)"]
      CMS["Versioned Curriculum Bundles (CDN + Object Storage)"]
      AIGW["AI Gateway (Model Router + Cache + Quotas + PII Filter)"]
      EvalWorker["Ephemeral Sandbox Evaluation Workers"]
      DB[("PostgreSQL + Redis")]
    end

    subgraph External["النظام البيئي الخارجي وبيئة التطوير الحقيقية"]
      LLM["مزودو LLM (OpenAI / Anthropic / Google / OpenRouter / BYOK)"]
      GH["GitHub (Student Repos, Actions CI/CD, Codespaces)"]
      Desktop["بيئة التطوير الحقيقية (VS Code / Cursor / CLI / EAS)"]
    end

    UI --> LE
    UI --> Labs
    LE <--> LocalData
    Labs <--> LocalData
    Device <-- "HTTPS Sync + Offline Outbox" --> API
    Device <-- "تنزيل حزم الدروس" --> CMS
    Device <-- "استدعاءات AI الاختيارية" --> AIGW
    AIGW --> LLM
    API --> DB
    API --> EvalWorker
    Device <-- "OAuth / تصدير المشاريع" --> GH
    GH <--> Desktop`,
  },
  er: {
    id: 'er',
    title: 'مخطط علاقات قاعدة البيانات (Dual-Store ER Diagram)',
    caption: 'تخزين محلي في Expo SQLite (مع sync_outbox وdownloaded_bundles) يقابله PostgreSQL في الخادم.',
    code: `erDiagram
    USERS ||--|| LEARNER_PROFILES : has
    USERS ||--o{ USER_SKILL_MASTERY : tracks
    USERS ||--o{ LAB_ATTEMPTS : submits
    USERS ||--o{ STUDENT_PROJECTS : owns
    USERS ||--o{ AI_USAGE_LOGS : consumes
    CURRICULUM_LEVELS ||--o{ LESSONS : contains
    LESSONS ||--o{ LAB_CHALLENGES : defines
    SKILLS ||--o{ USER_SKILL_MASTERY : measures
    LAB_CHALLENGES ||--o{ LAB_ATTEMPTS : evaluated_in
    STUDENT_PROJECTS ||--o{ PROJECT_ARTIFACTS : stores
    STUDENT_PROJECTS ||--o{ PROJECT_REVIEWS : receives

    USERS {
      uuid id PK
      string email
      string role
      string preferred_locale
    }
    LEARNER_PROFILES {
      uuid user_id PK
      string track_type
      string current_tier
      int placement_score
    }
    CURRICULUM_LEVELS {
      int id PK
      string slug
      string title_ar
      string version
    }
    LESSONS {
      uuid id PK
      int level_id FK
      string type
      string content_bundle_url
    }
    LAB_CHALLENGES {
      uuid id PK
      uuid lesson_id FK
      string lab_type
    }
    LAB_ATTEMPTS {
      uuid id PK
      uuid challenge_id FK
      boolean passed
      int scaffold_level_used
    }
    SKILLS {
      string id PK
      string category
    }
    USER_SKILL_MASTERY {
      uuid user_id FK
      string skill_id FK
      float mastery_score
    }
    STUDENT_PROJECTS {
      uuid id PK
      string portfolio_code
      string github_repo_url
      string status
    }
    PROJECT_ARTIFACTS {
      uuid id PK
      uuid project_id FK
      string artifact_type
      int version
    }
    PROJECT_REVIEWS {
      uuid id PK
      uuid project_id FK
      string reviewer_type
    }
    AI_USAGE_LOGS {
      uuid id PK
      string model_tier
      boolean cache_hit
    }`,
  },
  nav: {
    id: 'nav',
    title: 'معمارية التنقل (Expo Router Navigation Architecture)',
    caption: '5 تبويبات رئيسية وفتح المختبرات الثقيلة في شاشات Full-Screen Stack لاستغلال كامل الشاشة.',
    code: `flowchart TD
    Root["Root Layout (_layout.tsx + Auth/Onboarding Guard)"]
    Root --> Onboarding["(auth) Onboarding & Placement Test"]
    Root --> Tabs["(tabs) Main App Shell"]

    Tabs --> T1["home (Adaptive Dashboard)"]
    Tabs --> T2["learn (30 Levels Path)"]
    Tabs --> T3["labs (11 Labs Hub)"]
    Tabs --> T4["projects (Portfolio & Agent Workspace)"]
    Tabs --> T5["profile (Skill Graph, Offline, BYOK)"]

    T2 --> Lesson["lesson/[id] (Interactive Lesson)"]
    Lesson --> LabScreen["lab/[type]/[challengeId] (Full-Screen Stack)"]
    T3 --> LabScreen
    LabScreen --> VB["Visual Builder / Design System"]
    LabScreen --> Code["Code Playground / DB / API"]
    LabScreen --> AgentLab["Agent Manager / Security / GitHub"]

    T4 --> ProjDetail["project/[id] (Specs, Tasks, GitHub, Rubric)"]
    Root --> Modals["Modal Sheets: AI Tutor / Docs Quick-Ref / Sync Status"]`,
  },
  journey: {
    id: 'journey',
    title: 'مسارات المستخدم عبر المسارين (End-to-End User Flows)',
    caption: 'اختبار تحديد المستوى يوجه المتعلم لمساره المناسب ثم يلتقي المساران عند L13 نحو التخرج.',
    code: `flowchart LR
    Start["فتح التطبيق لأول مرة"] --> Assess{"اختبار تحديد المستوى العملي (15 د)"}
    Assess -- "مبتدئ بدون خبرة L0" --> TrackA["مسار AI-First (L01–L12 بصري + وكيل + قراءة كود)"]
    Assess -- "لديه خلفية برمجية L1+" --> TrackB["مسار AI-Enhanced (تجاوز Syntax + Context & Agents)"]

    TrackA --> Converge["نقطة الالتقاء: L13 Navigation Architecture"]
    TrackB --> Converge

    Converge --> Loop["دورة الإتقان: مفهوم موجز → مختبر تفاعلي → تدقيق معيب → بوابة تقييم"]
    Loop --> Proj["بناء المشاريع الـ 10 (Spec → Prototype → GitHub → Multi-Agent → CI/CD & OWASP)"]
    Proj --> Grad{"اجتياز Capstone P10 + المراجعة المعمارية والأمنية"}
    Grad -- "ملاحظات" --> Proj
    Grad -- "معتمد" --> Cert["تخرج مهندس Android AI-First + محفظة 10 مشاريع"]`,
  },
  offlineSync: {
    id: 'offlineSync',
    title: 'آلية العمل دون اتصال والمزامنة الموثوقة (Offline-First Outbox Sync)',
    caption: 'حفظ محلي فوري عبر Expo SQLite ورفع دفعات Idempotent عند عودة الاتصال دون فقدان بيانات.',
    code: `sequenceDiagram
    participant U as الطالب
    participant App as التطبيق (SQLite + Outbox)
    participant Net as مراقب الشبكة
    participant API as الخادم الخلفي (PostgreSQL)

    U->>App: يكمل تحدي في المختبر (بدون إنترنت)
    App->>App: المدقق الحتمي يقيّم الحل ويحفظ النتيجة محلياً
    App->>App: يدرج عملية في sync_outbox (مع Idempotency Key)
    Note over App,Net: الجهاز غير متصل — التجربة مستمرة بسلاسة
    Net-->>App: عودة اتصال الإنترنت
    App->>API: إرسال دفعة Sync (Idempotent Batch)
    API->>API: دمج التقدم وحل التعارضات (Max/Union)
    API-->>App: تأكيد المزامنة + تحديثات المحتوى
    App->>App: حذف العناصر المؤكدة من sync_outbox`,
  },
  roadmap: {
    id: 'roadmap',
    title: 'خارطة طريق التطوير — 12 شهراً عبر 4 موجات (Development Roadmap Gantt)',
    caption: 'تخطيط مبني على فريق أساسي من 7 متخصصين يبدأ ببوابة Sprint 0 و4 تجارب PoC إلزامية.',
    code: `gantt
    title AI-First Android Development Academy — 12-Month Roadmap
    dateFormat YYYY-MM-DD
    axisFormat %b

    section Wave 1: MVP (M1-M4)
    P01 Research & 4 PoCs :p1, 2026-01-01, 21d
    P02 Product Requirements :p2, after p1, 14d
    P03 Educational Architecture :p3, after p1, 21d
    P04 System Arch & Contracts :p4, after p2, 14d
    P05 UX/UI Design Prototypes :p5, after p2, 21d
    P06 Design System & Shell :p6, after p4, 21d
    P07 Learning Engine & SQLite :p7, after p6, 28d
    P08 AI Gateway & Tutor :p8, after p6, 21d
    P09 Visual UI Builder v1 :p9, after p7, 28d
    P10 Code Playground Tier 1-2 :p10, after p7, 28d

    section Wave 2: Data & API (M5-M7)
    P11 Database Laboratory :p11, after p10, 28d
    P12 API & Backend Lab :p12, after p11, 28d
    P16 Backend Infrastructure :p16, after p8, 35d

    section Wave 3: Agents & Sec (M8-M10)
    P13 GitHub & Agent Workspace :p13, after p12, 35d
    P14 Security & Testing Labs :p14, after p13, 28d
    P15 Curriculum L13-L30 :p15, after p11, 56d

    section Wave 4: Launch (M11-M12)
    P17 Closed/Open Beta :p17, after p14, 28d
    P18 Production Release :p18, after p17, 14d
    P19 Maintenance & Expansion :p19, after p18, 30d`,
  },
};
