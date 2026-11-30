export type AccentKey = "yellow" | "lime" | "violet";

export interface AccentOption {
  key: AccentKey;
  label: string;
  hex: string;
}

export interface StickerItem {
  id: string;
  label: string;
  bg: string;
  rotate: number;
}

export type TerminalCommandKey =
  | "whoami"
  | "stack"
  | "certs"
  | "github"
  | "contact";

export interface TerminalCommand {
  cmd: TerminalCommandKey;
  prompt: string;
  lines: string[];
}

export interface FlipStatItem {
  id: string;
  metric: string;
  label: string;
  badge: string;
  accentBg: string;
  backTitle: string;
  backItems: string[];
}

export interface ArchitectureLayer {
  id: string;
  title: string;
  subtitle: string;
  badgeBg: string;
  snippetTitle: string;
  snippet: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  repoName: string;
  secondaryRepoName?: string;
  secondaryRepoUrl?: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  contextBadge: string;
  accent: string;
  summary: string;
  problemAndSolution: string;
  architectureHighlights: string[];
  pipelineFlow: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  image: string;
  liveUrl: string;
  githubUrl: string;
}

export type ExperienceCategory =
  | "All"
  | "Engineering"
  | "Competitions"
  | "Organizations";

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  category: Exclude<ExperienceCategory, "All">;
  badgeColor: string;
  highlightTag: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export const ACCENT_THEMES: AccentOption[] = [
  { key: "yellow", label: "YLW", hex: "#FFD600" },
  { key: "lime", label: "LIME", hex: "#C6F91F" },
  { key: "violet", label: "VLT", hex: "#C084FC" },
];

export const PROFILE = {
  fullName: "Ilhami Rizqy Romadzoni Astiko",
  displayFirst: "ILHAMI",
  displaySecond: "RIZQY.",
  handle: "@zelphyx",
  role: "Fullstack & Backend Engineer • AI & RAG Systems Builder",
  shortRole: "Fullstack, Backend & AI Systems",
  affiliation: "Informatics Undergraduate, Universitas Diponegoro (UNDIP)",
  location: "Semarang / Jepara, ID",
  timezone: "Asia/Jakarta",
  availability: "OPEN FOR INTERNSHIP & COLLAB",
  email: "rizqy.astiko19@gmail.com",
  githubUsername: "zelphyx",
  githubUrl: "https://github.com/zelphyx",
  cvUrl:
    "https://drive.google.com/file/d/15ehTilDdbHEYULt2wRup33d1nWb6n_sr/view?usp=sharing",
  heroPitch:
    "I architect type-safe NestJS & Next.js backends, transactional PostgreSQL schemas, and grounded AI/RAG pipelines synced directly with my production repositories.",
  socials: [
    {
      label: "GitHub",
      handle: "github.com/zelphyx",
      href: "https://github.com/zelphyx",
    },
    {
      label: "LinkedIn",
      handle: "in/ilhamirizqy",
      href: "https://linkedin.com/in/ilhamirizqy",
    },
    {
      label: "Instagram",
      handle: "@rzq_19_",
      href: "https://instagram.com/rzq_19_",
    },
  ],
} as const;

export const HERO_STICKERS: StickerItem[] = [
  { id: "backend", label: "BACKEND ⚙️", bg: "#FFD600", rotate: -3.5 },
  { id: "airag", label: "AI / RAG 🧠", bg: "#C6F91F", rotate: 2.5 },
  { id: "opentowork", label: "OPEN TO WORK ●", bg: "#FF5E5B", rotate: -2 },
  { id: "nextjs", label: "NEXT.JS + NESTJS", bg: "#38BDF8", rotate: 3 },
  { id: "coffee", label: "COFFEE FUELED ☕", bg: "#C084FC", rotate: -2.5 },
];

export const BONUS_STICKERS: StickerItem[] = [
  { id: "bullmq", label: "BULLMQ + DOKU ⚡", bg: "#FFD600", rotate: 3.5 },
  { id: "docker", label: "DOCKERIZED 🐳", bg: "#38BDF8", rotate: -3 },
  { id: "gemini", label: "GEMINI + CV ✨", bg: "#C6F91F", rotate: 2 },
  { id: "undip", label: "UNDIP INF 🦁", bg: "#FF5E5B", rotate: -4 },
  { id: "prisma", label: "PRISMA + PG 🐘", bg: "#C084FC", rotate: 2.5 },
];

export const MARQUEE_TOP: string[] = [
  "TYPESCRIPT",
  "NEXT.JS APP ROUTER",
  "NESTJS",
  "POSTGRESQL",
  "PRISMA ORM",
  "BULLMQ QUEUES",
  "DOCKER",
  "PYTHON AI / ML",
  "RAG PIPELINES",
  "DOKU & MIDTRANS",
];

export const MARQUEE_BOTTOM: string[] = [
  "IGATE-BACKEND",
  "MATERNIN-AI",
  "GLUCOIN-BE + AI",
  "KAKIDAKI-BE",
  "BARAMOMENTUM_BE",
  "AI-NEUROCARE",
  "LEAVELIGHT-IOT",
  "BNSP CERTIFIED DEV",
];

export const TERMINAL_COMMANDS: Record<TerminalCommandKey, TerminalCommand> = {
  whoami: {
    cmd: "whoami",
    prompt: "ilhami@undip-dev:~$ whoami --verbose",
    lines: [
      "> Name       : Ilhami Rizqy Romadzoni Astiko (@zelphyx)",
      "> Role       : Fullstack & Backend Engineer • AI / RAG Builder",
      "> Campus     : Informatics @ Universitas Diponegoro (UNDIP)",
      "> Focus      : NestJS APIs, BullMQ/DOKU/Midtrans, PostgreSQL, & AI/CV",
      "> Tip        : Type `help`, `theme lime`, or `github` directly below!",
    ],
  },
  stack: {
    cmd: "stack",
    prompt: "ilhami@undip-dev:~$ cat /etc/core-stack.toml",
    lines: [
      "[backend]    NestJS, Node.js, BullMQ, Socket.IO, Argon2, Swagger",
      "[frontend]   Next.js (App Router), TypeScript, React, Tailwind CSS",
      "[data_cloud] PostgreSQL, Prisma ORM, AWS S3 Presigned URLs, Docker",
      "[ai_iot]     Python, Computer Vision, Gemini/LLM RAG, OCR, IoT ML",
    ],
  },
  github: {
    cmd: "github",
    prompt: "ilhami@undip-dev:~$ gh repo list zelphyx --limit 6",
    lines: [
      "★ zelphyx/IGate-Backend         [TypeScript] NestJS + BullMQ + DOKU",
      "★ zelphyx/Maternin-AI-Service   [Python]     Gemastik XIX CV + LLM",
      "★ zelphyx/Glucoin-BE + AI       [TS/Python]  NestJS + OCR + AI Chat",
      "★ zelphyx/BaraMomentum_BE       [TypeScript] BEM FSM UNDIP 2026 CMS",
      "★ zelphyx/KakiDaki-BE           [TypeScript] Gemini AI + Google Fit",
      "★ zelphyx/AI-Neurocare          [TypeScript] Clinical Tele-Rehab AI",
    ],
  },
  certs: {
    cmd: "certs",
    prompt: "ilhami@undip-dev:~$ ls -la ~/credentials/",
    lines: [
      "✓ BNSP Certified Web Developer — National Competency Board",
      "✓ TOEIC Certified — International Workplace English Proficiency",
      "✓ Semifinalist — EBCC Universitas Gadjah Mada (UGM)",
      "✓ Builder — Gemastik XIX, COMPFEST UI, & Garuda Hacks",
    ],
  },
  contact: {
    cmd: "contact",
    prompt: "ilhami@undip-dev:~$ curl -s https://ilhami.dev/api/ping",
    lines: [
      '{"status": "200 OK — READY TO COLLABORATE"}',
      "→ Email    : rizqy.astiko19@gmail.com",
      "→ GitHub   : https://github.com/zelphyx",
      "→ LinkedIn : https://linkedin.com/in/ilhamirizqy",
    ],
  },
};

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "api",
    title: "API & Event-Driven Core",
    subtitle: "NestJS • BullMQ • DOKU / Midtrans Webhooks",
    badgeBg: "#FFD600",
    snippetTitle: "igate.checkout.service.ts",
    snippet: `await this.prisma.$transaction(async (tx) => {
  await tx.ticketQuota.lock(eventId);
  await this.queue.add("doku-settle", { orderId });
});`,
  },
  {
    id: "data",
    title: "Data, Auth & Storage",
    subtitle: "PostgreSQL • Prisma • Argon2 • S3 Presigned",
    badgeBg: "#C6F91F",
    snippetTitle: "bara-momentum.media.ts",
    snippet: `const signedUrl = await getSignedUrl(s3, putCmd, {
  expiresIn: 300,
}); // BEM FSM UNDIP CMS media pipeline`,
  },
  {
    id: "ai",
    title: "AI, Vision & RAG Services",
    subtitle: "Python • Computer Vision • Gemini / LLM",
    badgeBg: "#C084FC",
    snippetTitle: "maternin.triage_pipeline.py",
    snippet: `risk = cv_screen(vitals, scan_img)
plan = rag_chain.invoke({"risk": risk, "kb": "WHO"})
return {"decision": risk.tier, "plan": plan}`,
  },
];

export const FLIP_STATS: FlipStatItem[] = [
  {
    id: "repos",
    metric: "26+",
    label: "PUBLIC GITHUB REPOS",
    badge: "@ZELPHYX",
    accentBg: "#C6F91F",
    backTitle: "SHIPPED ON GITHUB",
    backItems: [
      "IGate-Backend (NestJS + BullMQ + DOKU)",
      "Glucoin-BE/AI & Maternin-AI-Service",
      "BaraMomentum_BE, KakiDaki-BE & AI-Neurocare",
    ],
  },
  {
    id: "arenas",
    metric: "04+",
    label: "COMPETITION ARENAS",
    badge: "HACKATHONS",
    accentBg: "#FFD600",
    backTitle: "NATIONAL & GLOBAL TRACKS",
    backItems: [
      "Gemastik XIX — Software Development (Maternin)",
      "EBCC UGM — National Semifinalist",
      "COMPFEST UI & Garuda Hacks (KakiDaki)",
    ],
  },
  {
    id: "credentials",
    metric: "BNSP",
    label: "VERIFIED CREDENTIALS",
    badge: "+ TOEIC",
    accentBg: "#38BDF8",
    backTitle: "CERTIFIED & BATTLE-TESTED",
    backItems: [
      "BNSP National Web Development Certification",
      "Official TOEIC English Certification",
      "Fullstack Developer Industry Internship",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "igate",
    index: "01",
    repoName: "IGate-Backend",
    title: "I-Gate Ticketing",
    subtitle: "Event Ticketing Backend with BullMQ Queues & DOKU Payment Gateway",
    category: "Backend & Fintech",
    year: "2026",
    contextBadge: "NESTJS + DOKU",
    accent: "#FFD600",
    summary:
      "High-concurrency event web ticketing platform featuring atomic ticket reservation, BullMQ async job queues, DOKU merchant payment webhooks, and real-time organizer dashboards.",
    problemAndSolution:
      "Flash-sale event checkouts break easily under concurrent load and manual transfer checks. I-Gate pairs NestJS + Prisma transactional locking with BullMQ background queues and signed DOKU payment gateway webhooks.",
    architectureHighlights: [
      "Built async order expiration and ticket issuance workers using NestJS BullMQ + Bull Board monitoring.",
      "Integrated DOKU merchant payment gateway webhooks with idempotent settlement verification and rate throttling.",
      "Documented full REST endpoints via Swagger & Postman collections with Docker Compose local orchestration.",
    ],
    pipelineFlow: [
      "Next.js Checkout",
      "NestJS + Throttler",
      "BullMQ Queue",
      "DOKU Webhook",
      "Prisma + PostgreSQL",
    ],
    techStack: [
      "NestJS",
      "TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "BullMQ",
      "DOKU Gateway",
      "Docker",
    ],
    metrics: [
      { label: "Queue", value: "BullMQ" },
      { label: "Payment", value: "DOKU API" },
      { label: "Repo", value: "IGate-Backend" },
    ],
    image: "/projects/igate.svg",
    liveUrl: "https://github.com/zelphyx/IGate-Backend",
    githubUrl: "https://github.com/zelphyx/IGate-Backend",
  },
  {
    id: "maternin",
    index: "02",
    repoName: "Maternin-AI-Service",
    title: "Maternin AI",
    subtitle: "AI Maternal Health Risk Screening & Antenatal Care Service (Gemastik XIX)",
    category: "AI / Computer Vision",
    year: "2026",
    contextBadge: "GEMASTIK XIX",
    accent: "#FF5E5B",
    summary:
      "AI-powered maternal health risk screening and antenatal care platform integrating Python Computer Vision inference and grounded LLM guidance for Gemastik XIX Software Development.",
    problemAndSolution:
      "Delayed detection of maternal health risks between antenatal visits can be critical. Maternin combines structured clinical risk datasets, Computer Vision screening pipelines, and grounded LLM care recommendations.",
    architectureHighlights: [
      "Packaged modular Python `ai-service` with curated medical datasets, Dockerfile deployment, and Postman specs.",
      "Paired Computer Vision diagnostic cues with grounded RAG/LLM explanations aligned with antenatal protocols.",
      "Engineered clean REST inference boundaries ready for web and clinical companion consumption.",
    ],
    pipelineFlow: [
      "Patient Vitals",
      "Python AI Service",
      "CV Risk Classifier",
      "Grounded LLM Triage",
      "Care Plan API",
    ],
    techStack: [
      "Python",
      "Computer Vision",
      "LLM / RAG",
      "Docker",
      "REST API",
      "Datasets",
    ],
    metrics: [
      { label: "Event", value: "Gemastik XIX" },
      { label: "Engine", value: "CV + LLM" },
      { label: "Repo", value: "Maternin-AI" },
    ],
    image: "/projects/maternin.svg",
    liveUrl: "https://github.com/zelphyx/Maternin-AI-Service",
    githubUrl: "https://github.com/zelphyx/Maternin-AI-Service",
  },
  {
    id: "glucoin",
    index: "03",
    repoName: "Glucoin-BE",
    secondaryRepoName: "Glucoin-AI",
    secondaryRepoUrl: "https://github.com/zelphyx/Glucoin-AI",
    title: "GlucoIn",
    subtitle: "Diabetes Screening, Lab OCR, Real-Time Chat & AI Nutrition Assistant",
    category: "Fullstack + AI",
    year: "2025 — 2026",
    contextBadge: "NESTJS + PYTHON AI",
    accent: "#38BDF8",
    summary:
      "Dual-service diabetes management platform uniting a NestJS + Prisma + Socket.IO + Lab OCR backend (`Glucoin-BE`) with a Python CV detection & LLM chatbot engine (`Glucoin-AI`).",
    problemAndSolution:
      "Patients need seamless early screening, lab report parsing, and daily dietary coaching. GlucoIn connects real-time NestJS WebSockets, OTP auth, and Lab OCR with dedicated Python deep-learning inference.",
    architectureHighlights: [
      "Engineered NestJS core (`Glucoin-BE`) with `@prisma/adapter-pg`, Socket.IO WebSockets, OTP verification, & Lab OCR.",
      "Built companion Python microservice (`Glucoin-AI`) exposing `api_detection.py` CV models and `api_chatbot.py` LLM assistant.",
      "Containerized both services with Docker + Nixpacks deployment readiness and full API documentation.",
    ],
    pipelineFlow: [
      "Web Client",
      "NestJS + Socket.IO",
      "Prisma + PostgreSQL",
      "Python CV / OCR",
      "Gemini + LLM Chat",
    ],
    techStack: [
      "NestJS",
      "TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "Socket.IO",
      "Python CV",
      "Gemini AI",
    ],
    metrics: [
      { label: "Backend", value: "Glucoin-BE" },
      { label: "AI Engine", value: "Glucoin-AI" },
      { label: "Features", value: "OCR + WS" },
    ],
    image: "/projects/glucoin.png",
    liveUrl: "https://github.com/zelphyx/Glucoin-BE",
    githubUrl: "https://github.com/zelphyx/Glucoin-BE",
  },
  {
    id: "bem-fsm-undip",
    index: "04",
    repoName: "BaraMomentum_BE",
    title: "BEM FSM UNDIP 2026",
    subtitle: "Kabinet Bara Momentum Official Portal Backend API & Media CMS",
    category: "Organization Infra",
    year: "2026",
    contextBadge: "KABINET BARA MOMENTUM",
    accent: "#C6F91F",
    summary:
      "Production backend API & dynamic CMS for BEM FSM UNDIP 2026 (Kabinet Bara Momentum), featuring Argon2 admin auth, AWS S3 presigned media uploads, Instagram sync, and Terminus healthchecks.",
    problemAndSolution:
      "Replaced static campus site data with a secure, maintainable NestJS CMS powering articles, ministry directories, media pipelines, and organization dashboards across student cohorts.",
    architectureHighlights: [
      "Architected NestJS + Prisma backend with Argon2 password hashing, JWT guards, and rate throttling.",
      "Implemented AWS S3 presigned URL media upload pipeline and automated Instagram content synchronization.",
      "Added `@nestjs/terminus` health monitoring, Docker test compose setup, and automated API integration tests.",
    ],
    pipelineFlow: [
      "Campus Portal",
      "NestJS CMS API",
      "Argon2 + JWT",
      "AWS S3 Media",
      "PostgreSQL",
    ],
    techStack: [
      "NestJS",
      "TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "AWS S3",
      "Argon2",
      "Docker",
    ],
    metrics: [
      { label: "Storage", value: "AWS S3" },
      { label: "Security", value: "Argon2" },
      { label: "Repo", value: "BaraMomentum" },
    ],
    image: "/projects/bem-fsm.svg",
    liveUrl: "https://github.com/zelphyx/BaraMomentum_BE",
    githubUrl: "https://github.com/zelphyx/BaraMomentum_BE",
  },
  {
    id: "kakidaki",
    index: "05",
    repoName: "KakiDaki-BE",
    title: "KakiDaki — Hiking Prep",
    subtitle: "AI Readiness Assessment, Training Plans, Google Fit & Summit Pacing",
    category: "Garuda Hacks • AI",
    year: "2026",
    contextBadge: "GEMINI AI + MIDTRANS",
    accent: "#C084FC",
    summary:
      "AI-powered mountaineering preparation platform analyzing hiker fitness, medical history, and mountain difficulty via Gemini AI for GO / CAUTION / NO-GO readiness scores and summit pacing.",
    problemAndSolution:
      "Hikers often underestimate altitude fatigue and gear readiness. KakiDaki combines Google Fit telemetry, BMI-tailored AI training schedules, and Midtrans trip logistics in a clean NestJS + Prisma backend.",
    architectureHighlights: [
      "Built Gemini AI Readiness Assessment engine outputting actionable GO / CAUTION / NO-GO decisions per peak.",
      "Integrated Google Fit activity syncing for adaptive pre-climb physical training plans and sunrise pacing.",
      "Wired Midtrans payment flows, Swagger API specs, and relational trail/gear schemas via Prisma + PostgreSQL.",
    ],
    pipelineFlow: [
      "Google Fit Data",
      "NestJS API",
      "Gemini Readiness AI",
      "Midtrans Pay",
      "PostgreSQL",
    ],
    techStack: [
      "NestJS",
      "TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "Gemini AI",
      "Google Fit",
      "Midtrans",
    ],
    metrics: [
      { label: "AI Tier", value: "GO / NO-GO" },
      { label: "Integrations", value: "Fit+Midtrans" },
      { label: "Repo", value: "KakiDaki-BE" },
    ],
    image: "/projects/hiking-prep.svg",
    liveUrl: "https://github.com/zelphyx/KakiDaki-BE",
    githubUrl: "https://github.com/zelphyx/KakiDaki-BE",
  },
  {
    id: "ai-neurocare",
    index: "06",
    repoName: "AI-Neurocare",
    title: "AI-Neurocare",
    subtitle: "Clinical Screening, Care Gap Detection & Tele-Rehabilitation Platform",
    category: "MedTech AI",
    year: "2026",
    contextBadge: "TS + DOCKER + VITEST",
    accent: "#38BDF8",
    summary:
      "Type-safe clinical screening and tele-rehabilitation platform performing automated care-gap detection and AI recovery insights across Dockerized microservices.",
    problemAndSolution:
      "Post-clinical neurological recovery suffers from fragmented follow-ups. AI-Neurocare enforces Zod-validated clinical payloads, modular screening services, and Vitest-verified care workflows.",
    architectureHighlights: [
      "Designed modular TypeScript services with strict Zod runtime validation and Vitest test coverage.",
      "Containerized multi-service architecture with Docker Compose for reproducible local and cloud deployments.",
      "Built clinical gap-detection logic surfacing actionable tele-rehabilitation insights.",
    ],
    pipelineFlow: [
      "Screening Input",
      "Zod Validator",
      "Gap Detection Engine",
      "AI Rehab Insight",
      "Docker Services",
    ],
    techStack: [
      "TypeScript",
      "Zod",
      "Vitest",
      "Docker Compose",
      "AI Insights",
    ],
    metrics: [
      { label: "Schema", value: "Zod Strict" },
      { label: "Testing", value: "Vitest" },
      { label: "Repo", value: "AI-Neurocare" },
    ],
    image: "/projects/ai-neurocare.svg",
    liveUrl: "https://github.com/zelphyx/AI-Neurocare",
    githubUrl: "https://github.com/zelphyx/AI-Neurocare",
  },
];

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  "All",
  "Engineering",
  "Competitions",
  "Organizations",
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "exp-backend-ai",
    index: "01",
    role: "Fullstack & Backend Engineer (AI / RAG Systems)",
    organization: "Production & Open-Source Builds (@zelphyx)",
    period: "2024 — PRESENT",
    category: "Engineering",
    badgeColor: "#C6F91F",
    highlightTag: "ACTIVE FOCUS",
    summary:
      "Architecting modular NestJS & Next.js systems (IGate, GlucoIn, KakiDaki, AI-Neurocare) with PostgreSQL + Prisma, BullMQ queues, payment gateways, and Python AI services.",
    bullets: [
      "Built production-grade NestJS backends integrating BullMQ workers, Socket.IO real-time channels, DOKU/Midtrans gateways, and AWS S3 media pipelines.",
      "Connected TypeScript API cores with Python Computer Vision, Lab OCR, and grounded Gemini/RAG inference services.",
      "Earned BNSP National Web Development Certification & official TOEIC English proficiency credential.",
    ],
    stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Prisma", "Python AI", "Docker"],
  },
  {
    id: "exp-intern-kentdevon",
    index: "02",
    role: "Fullstack Developer Intern",
    organization: "Kentdevon Industries",
    period: "2024 — 2025",
    category: "Engineering",
    badgeColor: "#38BDF8",
    highlightTag: "INDUSTRY INTERNSHIP",
    summary:
      "Developed fullstack e-commerce and inventory platforms (Solid Wood & Direct Furniture) for an international furniture manufacturing & export company.",
    bullets: [
      "Shipped product catalog, shopping cart, user authentication, and order management workflows end-to-end.",
      "Built intuitive administrative dashboards allowing staff to manage SKUs, pricing, and international export inquiries.",
      "Translated Figma wireframes into responsive frontends backed by structured relational schemas.",
    ],
    stack: ["Fullstack Web", "REST API", "Relational DB", "Tailwind CSS", "Admin CMS"],
  },
  {
    id: "org-bem-fsm",
    index: "03",
    role: "Backend & Web Infrastructure Engineer",
    organization: "BEM FSM UNDIP 2026 — Kabinet Bara Momentum",
    period: "2025 — PRESENT",
    category: "Organizations",
    badgeColor: "#FFD600",
    highlightTag: "CAMPUS INFRA",
    summary:
      "Engineered the dynamic backend API and CMS (`BaraMomentum_BE`) powering the official portal of the Faculty of Science & Mathematics Student Executive Board at UNDIP.",
    bullets: [
      "Replaced static site data with a NestJS + Prisma + PostgreSQL CMS supporting articles, ministries, and admin dashboards.",
      "Implemented Argon2 auth, AWS S3 presigned media uploads, Instagram feed sync, and Docker test workflows.",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "AWS S3", "Argon2", "Docker"],
  },
  {
    id: "org-undip-informatics",
    index: "04",
    role: "Undergraduate in Informatics (Computer Science)",
    organization: "Universitas Diponegoro (UNDIP)",
    period: "2025 — PRESENT",
    category: "Organizations",
    badgeColor: "#C084FC",
    highlightTag: "ACADEMIC",
    summary:
      "Pursuing B.Sc. in Informatics following Software Engineering vocational training (SMK Raden Umar Said), focusing on backend architecture, IoT (`LeaveLight-IoT`), and applied AI.",
    bullets: [
      "Active in software engineering teams, national ICT competitions, and faculty web infrastructure.",
      "Applying algorithms, database engineering, and machine learning directly to real-world open repositories.",
    ],
    stack: ["Algorithms", "Database Systems", "Software Engineering", "AI / IoT"],
  },
  {
    id: "comp-gemastik",
    index: "05",
    role: "Software Development Competitor — Maternin AI",
    organization: "GEMASTIK XIX (National ICT Competition)",
    period: "2025 — 2026",
    category: "Competitions",
    badgeColor: "#FF5E5B",
    highlightTag: "NATIONAL TRACK",
    summary:
      "Built `Maternin-AI-Service`, an AI-powered maternal health risk screening and antenatal care platform combining Computer Vision diagnostics with grounded LLM guidance.",
    bullets: [
      "Containerized Python inference microservice with curated clinical datasets and full Postman API documentation.",
      "Delivered complete Software Development engineering proposal, architecture blueprints, and working AI prototype.",
    ],
    stack: ["Python", "Computer Vision", "LLM / RAG", "Docker", "REST API"],
  },
  {
    id: "comp-ebcc-hackathons",
    index: "06",
    role: "Semifinalist EBCC UGM • COMPFEST & Garuda Hacks Builder",
    organization: "UGM, Universitas Indonesia (COMPFEST), & Garuda Hacks",
    period: "2024 — 2026",
    category: "Competitions",
    badgeColor: "#FFD600",
    highlightTag: "SEMIFINALIST & SPRINTS",
    summary:
      "National Semifinalist at EBCC UGM and rapid-sprint engineer at COMPFEST & Garuda Hacks, shipping AI-powered platforms like KakiDaki (`KakiDaki-BE`).",
    bullets: [
      "EBCC UGM Semifinalist: combined analytical problem framing with technical product execution.",
      "Garuda Hacks: engineered KakiDaki's Gemini AI readiness assessment, Google Fit sync, and Midtrans checkout backend.",
      "COMPFEST: collaborated in high-intensity engineering sprints building resilient web & AI prototypes.",
    ],
    stack: ["NestJS", "Gemini AI", "Google Fit", "Midtrans", "Rapid Prototyping"],
  },
];
