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
  code: string;
  title: string;
  subtitle: string;
  badgeBg: string;
  snippetTitle: string;
  snippet: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  repoName?: string;
  secondaryRepoName?: string;
  secondaryRepoUrl?: string;
  title: string;
  subtitle: string;
  role: string;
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
  liveUrl?: string;
  githubUrl?: string;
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

export const PROFILE = {
  fullName: "Ilhami Rizqy Romadzoni Astiko",
  displayFirst: "ILHAMI",
  displaySecond: "RIZQY.",
  handle: "@zelphyx",
  role: "Fullstack & Backend Engineer | AI & RAG Systems Builder",
  shortRole: "Fullstack, Backend & AI Systems",
  affiliation: "Informatics Undergraduate, Universitas Diponegoro (UNDIP)",
  gpa: "3.63",
  location: "Semarang / Jepara, ID",
  timezone: "Asia/Jakarta",
  availability: "OPEN FOR INTERNSHIP & FREELANCE",
  email: "rizqy.astiko19@gmail.com",
  githubUsername: "zelphyx",
  githubUrl: "https://github.com/zelphyx",
  linkedinUrl: "https://linkedin.com/in/ilhamirizqy",
  instagramUrl: "https://instagram.com/ilhriz",
  cvUrl:
    "https://drive.google.com/file/d/15ehTilDdbHEYULt2wRup33d1nWb6n_sr/view?usp=sharing",
  heroPitch:
    "Informatics undergraduate at Diponegoro University (GPA 3.63) building NestJS and Laravel backends, Python FastAPI services, and computer vision / RAG systems.",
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
      handle: "@ilhriz",
      href: "https://instagram.com/ilhriz",
    },
  ],
} as const;

export const HERO_STICKERS: StickerItem[] = [
  { id: "backend", label: "BACKEND", bg: "#FFD600", rotate: -3.5 },
  { id: "airag", label: "AI / RAG", bg: "#FF8A3D", rotate: 2.5 },
  { id: "opentowork", label: "OPEN FOR INTERNSHIP", bg: "#FF5E5B", rotate: -2 },
  { id: "nextjs", label: "NESTJS + LARAVEL", bg: "#38BDF8", rotate: 3 },
  { id: "campus", label: "UNDIP INF 3.63", bg: "#E9DFC8", rotate: -2.5 },
];

export const BONUS_STICKERS: StickerItem[] = [
  { id: "fastapi", label: "PYTHON + FASTAPI", bg: "#FFD600", rotate: 3.5 },
  { id: "docker", label: "DOCKERIZED", bg: "#38BDF8", rotate: -3 },
  { id: "gemini", label: "CV + GEMINI", bg: "#FF8A3D", rotate: 2 },
  { id: "toeic", label: "TOEIC 815", bg: "#FF5E5B", rotate: -4 },
  { id: "prisma", label: "PRISMA + PG", bg: "#E9DFC8", rotate: 2.5 },
];

export const MARQUEE_TOP: string[] = [
  "TYPESCRIPT",
  "NEXT.JS",
  "REACT.JS",
  "NESTJS",
  "NODE.JS",
  "POSTGRESQL",
  "MYSQL",
  "PRISMA ORM",
  "LARAVEL",
  "PYTHON",
  "FASTAPI",
  "COMPUTER VISION",
  "LLM / RAG",
  "DOCKER",
  "FLUTTER",
  "TAILWIND CSS",
];

export const MARQUEE_BOTTOM: string[] = [
  "IGATE.HMIFUNDIP.COM",
  "BEMFSMUNDIP.COM",
  "MATERNIN AI",
  "GLUCOIN",
  "KAKIDAKI",
  "AI-NEUROCARE",
  "SOLIDWOOD",
  "DIRECT FURNITURE",
  "NEARUS",
  "OTTOMAN BARBERSHOP",
];

export const TERMINAL_COMMANDS: Record<TerminalCommandKey, TerminalCommand> = {
  whoami: {
    cmd: "whoami",
    prompt: "ilhami@undip-dev:~$ whoami --verbose",
    lines: [
      "> Name       : Ilhami Rizqy Romadzoni Astiko (@zelphyx)",
      "> Role       : Fullstack & Backend Engineer | AI / RAG Builder",
      "> Campus     : S1 Informatics, Universitas Diponegoro (Aug 2025 - Now, GPA 3.63)",
      "> HighSchool : SMK Raden Umar Said Kudus, PPLG (2022 - 2025)",
      "> Status     : Open for Internship & Freelance (Semarang / Jepara, ID)",
    ],
  },
  stack: {
    cmd: "stack",
    prompt: "ilhami@undip-dev:~$ cat /etc/core-stack.toml",
    lines: [
      "[backend]    NestJS, Node.js, Laravel, FastAPI, REST APIs, Socket.IO",
      "[frontend]   TypeScript, Next.js, React.js, Tailwind CSS, Flutter",
      "[data_ops]   PostgreSQL, MySQL, Prisma ORM, Docker",
      "[ai_vision]  Python, Computer Vision, LLM / RAG, OCR, PPG Engine, Gemini AI",
    ],
  },
  github: {
    cmd: "github",
    prompt: "ilhami@undip-dev:~$ gh repo list zelphyx --limit 6",
    lines: [
      "01 zelphyx/IGate-Backend         [TypeScript] NestJS + MySQL (igate.hmifundip.com)",
      "02 zelphyx/Maternin-AI-Service   [Python]     FastAPI + CV + RAG (Gemastik XIX)",
      "03 zelphyx/Glucoin-BE + AI       [TS/Python]  FastAPI + OCR + Socket.IO (Dinacom 11.0)",
      "04 zelphyx/BaraMomentum_BE       [TypeScript] NestJS + PG (bemfsmundip.com)",
      "05 zelphyx/KakiDaki-BE           [TypeScript] NestJS + Gemini + Fit (Garuda Hacks 7.0)",
      "06 zelphyx/AI-Neurocare          [TS/Python]  FastAPI + PPG Engine (JOINTS UGM)",
    ],
  },
  certs: {
    cmd: "certs",
    prompt: "ilhami@undip-dev:~$ ls -la ~/credentials/",
    lines: [
      "[2025] BNSP Junior Web Developer Certification (BNSP)",
      "[2024] TOEIC Certified: Score 815 / 990",
      "[2026] Semifinalist, EBCC UGM (Project: WoodTrace)",
      "[2026] Gemastik XIX, Garuda Hacks 7.0, JOINTS UGM, Dinacom 11.0, COMPFEST UI",
    ],
  },
  contact: {
    cmd: "contact",
    prompt: "ilhami@undip-dev:~$ curl -s https://ilhami.vercel.app/api/ping",
    lines: [
      '{"status": "200 OK | OPEN FOR INTERNSHIP & FREELANCE"}',
      "-> Email     : rizqy.astiko19@gmail.com",
      "-> GitHub    : https://github.com/zelphyx",
      "-> LinkedIn  : https://linkedin.com/in/ilhamirizqy",
      "-> Instagram : https://instagram.com/ilhriz",
    ],
  },
};

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "api",
    code: "01",
    title: "Backend Services (NestJS & Laravel)",
    subtitle: "NestJS / Laravel / MySQL / PostgreSQL / REST",
    badgeBg: "#FFD600",
    snippetTitle: "igate.ticket.service.ts",
    snippet: `const order = await this.orders.reserve({
  eventId: dto.eventId,
  buyerEmail: dto.email,
}); // igate.hmifundip.com ticketing core`,
  },
  {
    id: "data",
    code: "02",
    title: "Data Modeling & CMS Infrastructure",
    subtitle: "PostgreSQL / Prisma / Docker / Admin Panels",
    badgeBg: "#FF8A3D",
    snippetTitle: "bara-momentum.post.ts",
    snippet: `return this.prisma.article.findMany({
  where: { published: true },
  orderBy: { createdAt: "desc" },
}); // bemfsmundip.com backend`,
  },
  {
    id: "ai",
    code: "03",
    title: "Python FastAPI, Vision & RAG",
    subtitle: "Python / FastAPI / Computer Vision / PPG / RAG",
    badgeBg: "#38BDF8",
    snippetTitle: "maternin.triage_api.py",
    snippet: `@app.post("/triage")
async def screen_maternal(vitals: VitalsInput):
    risk = cv_classifier.predict(vitals)
    return rag_guidance(risk)`,
  },
];

export const FLIP_STATS: FlipStatItem[] = [
  {
    id: "repos",
    metric: "26+",
    label: "PUBLIC GITHUB REPOS",
    badge: "@ZELPHYX",
    accentBg: "#FFD600",
    backTitle: "SHIPPED ON GITHUB",
    backItems: [
      "IGate-Backend (igate.hmifundip.com) & BaraMomentum_BE",
      "Maternin-AI-Service, Glucoin-BE/AI & AI-Neurocare",
      "KakiDaki-BE, NeaRUS, Solidwood & Ottoman Barbershop",
    ],
  },
  {
    id: "arenas",
    metric: "04+",
    label: "COMPETITION ARENAS",
    badge: "2026 TRACKS",
    accentBg: "#FF8A3D",
    backTitle: "NATIONAL COMPETITIONS",
    backItems: [
      "EBCC UGM 2026 Semifinalist (WoodTrace) & COMPFEST UI",
      "Gemastik XIX Softdev (Maternin) & JOINTS UGM (Neurocare)",
      "Garuda Hacks 7.0 (KakiDaki), Dinacom 11.0 & Techcomfest",
    ],
  },
  {
    id: "credentials",
    metric: "BNSP",
    label: "CERTIFIED + TOEIC 815",
    badge: "GPA 3.63",
    accentBg: "#38BDF8",
    backTitle: "VERIFIED CREDENTIALS",
    backItems: [
      "BNSP Junior Web Developer Certified (2025)",
      "Official TOEIC Score: 815 / 990 (2024)",
      "UNDIP S1 Informatics (GPA 3.63) & Kentdevon Intern",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "igate",
    index: "01",
    repoName: "IGate-Backend",
    title: "I-Gate Ticketing",
    subtitle: "Event Ticketing Backend for HMIF Universitas Diponegoro",
    role: "Backend Engineer",
    category: "Event Ticketing",
    year: "2026",
    contextBadge: "HMIF UNDIP EVENT",
    accent: "#FFD600",
    summary:
      "Backend ticketing platform for the Informatics Department annual event at Universitas Diponegoro (igate.hmifundip.com), built with NestJS, TypeScript, and MySQL.",
    problemAndSolution:
      "Department-wide event registration needs reliable ticket inventory, structured order tracking, and clean verification flows. I built the NestJS and MySQL backend handling order records, ticket validation, and event administration endpoints.",
    architectureHighlights: [
      "Built typed NestJS REST APIs backed by MySQL for event registration, ticket quotas, and attendee verification.",
      "Structured modular service layers for checkout state tracking, admin validation, and clean deployment at igate.hmifundip.com.",
      "Documented endpoints and database contracts for smooth frontend integration with the event web portal.",
    ],
    pipelineFlow: [
      "Event Web Portal",
      "NestJS REST API",
      "Validation Layer",
      "Order Service",
      "MySQL Database",
    ],
    techStack: ["NestJS", "TypeScript", "MySQL", "REST API"],
    metrics: [
      { label: "Role", value: "Backend" },
      { label: "Event", value: "HMIF UNDIP" },
      { label: "Status", value: "Live Site" },
    ],
    image: "/projects/igate.jpeg",
    liveUrl: "https://igate.hmifundip.com",
    githubUrl: "https://github.com/zelphyx/IGate-Backend",
  },
  {
    id: "bem-fsm-undip",
    index: "02",
    repoName: "BaraMomentum_BE",
    title: "BEM FSM UNDIP 2026",
    subtitle: "Official Branding Portal & Content Backend (Kabinet Bara Momentum)",
    role: "Backend Engineer",
    category: "Organization Infra",
    year: "2026",
    contextBadge: "KABINET BARA MOMENTUM",
    accent: "#FF8A3D",
    summary:
      "Official branding website and backend infrastructure for BEM FSM Universitas Diponegoro (bemfsmundip.com), built with NestJS, Prisma, PostgreSQL, and Docker.",
    problemAndSolution:
      "Student executive board portals need an easy-to-update content hub rather than static hardcoded pages. I built the NestJS, Prisma, and PostgreSQL backend powering articles, cabinet profiles, and faculty information on bemfsmundip.com.",
    architectureHighlights: [
      "Architected the NestJS and Prisma backend with PostgreSQL schemas for cabinet profiles, news, and announcements.",
      "Containerized services with Docker for consistent local testing and live deployment.",
      "Served the updated faculty information center live at bemfsmundip.com alongside Media & Info bureau workflows.",
    ],
    pipelineFlow: [
      "bemfsmundip.com",
      "NestJS API",
      "Prisma ORM",
      "PostgreSQL",
      "Docker Stack",
    ],
    techStack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Docker"],
    metrics: [
      { label: "Role", value: "Backend" },
      { label: "Org", value: "BEM FSM UNDIP" },
      { label: "Status", value: "Live Site" },
    ],
    image: "/projects/bemf.jpeg",
    liveUrl: "https://bemfsmundip.com",
    githubUrl: "https://github.com/zelphyx/BaraMomentum_BE",
  },
  {
    id: "maternin",
    index: "03",
    repoName: "Maternin-AI-Service",
    title: "Maternin AI",
    subtitle: "Maternal Pregnancy Monitoring & Risk Screening Service (Gemastik XIX)",
    role: "AI Engineer",
    category: "Gemastik XIX Softdev",
    year: "2026",
    contextBadge: "GEMASTIK XIX",
    accent: "#FF5E5B",
    summary:
      "Pregnancy monitoring and antenatal care web platform built for Gemastik XIX Software Development, pairing Python FastAPI, computer vision screening, and RAG guidance.",
    problemAndSolution:
      "Expectant mothers need clear risk indicators and structured care reminders between routine checkups. As AI Engineer, I built the FastAPI microservice uniting computer vision checks, clinical datasets, and retrieval-grounded antenatal guidance.",
    architectureHighlights: [
      "Built the Python FastAPI inference service packaged with Docker and structured clinical risk datasets.",
      "Combined computer vision risk classification with LLM/RAG responses grounded in maternal care references.",
      "Exposed clean JSON endpoints documented for web frontend consumption during Gemastik XIX Software Development.",
    ],
    pipelineFlow: [
      "Maternal Input",
      "FastAPI Service",
      "CV Classifier",
      "RAG Context",
      "Care Guidance",
    ],
    techStack: ["Python", "FastAPI", "Computer Vision", "LLM / RAG", "Docker"],
    metrics: [
      { label: "Role", value: "AI Engineer" },
      { label: "Track", value: "Gemastik XIX" },
      { label: "Runtime", value: "FastAPI" },
    ],
    image: "/projects/maternin.svg",
    githubUrl: "https://github.com/zelphyx/Maternin-AI-Service",
  },
  {
    id: "glucoin",
    index: "04",
    repoName: "Glucoin-BE",
    secondaryRepoName: "Glucoin-AI",
    secondaryRepoUrl: "https://github.com/zelphyx/Glucoin-AI",
    title: "GlucoIn",
    subtitle: "Early Diabetes Detection, Lab OCR & Real-Time Health Assistant",
    role: "AI Engineer",
    category: "Techcomfest & Dinacom 11.0",
    year: "2026",
    contextBadge: "DINACOM 11.0",
    accent: "#38BDF8",
    summary:
      "Early diabetes detection web platform developed for Techcomfest and Dinacom 11.0, uniting Python FastAPI computer vision and OCR with PostgreSQL, Prisma, Socket.IO, and Gemini AI.",
    problemAndSolution:
      "Early signs of diabetes often go unchecked until formal lab visits. As AI Engineer, I built the Python computer vision detection, lab report OCR extraction, and Gemini assistant pipeline integrated with the backend and real-time chat.",
    architectureHighlights: [
      "Engineered Python FastAPI computer vision and OCR services (Glucoin-AI) for early diabetes risk screening.",
      "Integrated Gemini AI conversational guidance with Socket.IO channels and PostgreSQL / Prisma records (Glucoin-BE).",
      "Delivered end-to-end screening and tracking flows built for Techcomfest and Dinacom 11.0.",
    ],
    pipelineFlow: [
      "Web Upload",
      "FastAPI + CV / OCR",
      "Gemini Assistant",
      "Socket.IO",
      "Prisma + PostgreSQL",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Computer Vision",
      "OCR",
      "Gemini AI",
      "Prisma",
      "PostgreSQL",
      "Socket.IO",
    ],
    metrics: [
      { label: "Role", value: "AI Engineer" },
      { label: "Events", value: "Dinacom 11.0" },
      { label: "Repos", value: "BE + AI" },
    ],
    image: "/projects/glucoin.png",
    githubUrl: "https://github.com/zelphyx/Glucoin-BE",
  },
  {
    id: "kakidaki",
    index: "05",
    repoName: "KakiDaki-BE",
    title: "KakiDaki",
    subtitle: "Pre-Climb Mountain Condition Tracking & Readiness Backend",
    role: "AI Engineer & Backend",
    category: "Garuda Hacks 7.0",
    year: "2026",
    contextBadge: "GARUDA HACKS 7.0",
    accent: "#E9DFC8",
    summary:
      "Pre-climb mountain condition tracking and hiker readiness web platform built for Garuda Hacks 7.0 using NestJS, Prisma, PostgreSQL, Gemini AI, Google Fit, and Midtrans.",
    problemAndSolution:
      "Hikers frequently head to summits without checking both mountain conditions and personal readiness. I built the NestJS backend and Gemini readiness engine combining Google Fit activity metrics, trail condition data, and Midtrans payment flows.",
    architectureHighlights: [
      "Built the NestJS, Prisma, and PostgreSQL backend alongside Gemini AI readiness evaluation for pre-climb checks.",
      "Integrated Google Fit telemetry to tailor preparation schedules to each hiker's physical baseline.",
      "Added Midtrans payment endpoints and relational mountain condition tracking during Garuda Hacks 7.0.",
    ],
    pipelineFlow: [
      "Google Fit + Trail Info",
      "NestJS API",
      "Gemini Readiness",
      "Midtrans Pay",
      "PostgreSQL",
    ],
    techStack: [
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Gemini AI",
      "Google Fit",
      "Midtrans",
    ],
    metrics: [
      { label: "Role", value: "AI + Backend" },
      { label: "Event", value: "Garuda Hacks 7" },
      { label: "Repo", value: "KakiDaki-BE" },
    ],
    image: "/projects/kakidaki.jpeg",
    githubUrl: "https://github.com/zelphyx/KakiDaki-BE",
  },
  {
    id: "ai-neurocare",
    index: "06",
    repoName: "AI-Neurocare",
    title: "AI-Neurocare",
    subtitle: "Early Stroke Symptom Detection & Post-Stroke Care Platform",
    role: "AI Engineer",
    category: "JOINTS UGM Hackathon",
    year: "2026",
    contextBadge: "JOINTS UGM",
    accent: "#38BDF8",
    summary:
      "Early stroke symptom detection and post-stroke care platform built for JOINTS UGM Hackathon using TypeScript, Python, FastAPI, a PPG engine, and Docker.",
    problemAndSolution:
      "Rapid screening of stroke warning signals and structured post-stroke recovery follow-ups save critical time. As AI Engineer, I worked on the Python FastAPI and PPG signal analysis engine containerized alongside TypeScript services.",
    architectureHighlights: [
      "Implemented Python FastAPI inference endpoints wired to a PPG engine for non-invasive vascular signal screening.",
      "Connected screening outputs with TypeScript application modules for post-stroke care guidance.",
      "Packaged the full multi-service runtime inside Docker for reproducible hackathon demos at JOINTS UGM.",
    ],
    pipelineFlow: [
      "Signal / Symptom Input",
      "Python FastAPI",
      "PPG Engine",
      "Risk Output",
      "Post-Stroke Plan",
    ],
    techStack: ["TypeScript", "Python", "FastAPI", "PPG Engine", "Docker"],
    metrics: [
      { label: "Role", value: "AI Engineer" },
      { label: "Event", value: "JOINTS UGM" },
      { label: "Core", value: "PPG Engine" },
    ],
    image: "/projects/neurocare.jpeg",
    githubUrl: "https://github.com/zelphyx/AI-Neurocare",
  },
  {
    id: "solidwood",
    index: "07",
    title: "Solidwood",
    subtitle: "Furniture Product Catalog & Admin Management Website",
    role: "Fullstack Web Developer",
    category: "Industry Internship (PKL)",
    year: "2025",
    contextBadge: "KENTDEVON INTERNSHIP",
    accent: "#FF8A3D",
    summary:
      "Furniture catalog web platform built with Laravel during my onsite internship at Kentdevon Industries, complete with an administrative menu for product and inventory management.",
    problemAndSolution:
      "Managing export furniture catalogs manually slows down updates across product lines. I helped build the Laravel fullstack storefront and admin dashboard so staff can add, update, and organize furniture entries directly.",
    architectureHighlights: [
      "Developed fullstack catalog pages and product detail views in Laravel tailored to Kentdevon Industries' furniture line.",
      "Built administrative CRUD dashboards to simplify furniture catalog updates and category management.",
      "Delivered onsite during the Oct 2024 - Mar 2025 industry internship program.",
    ],
    pipelineFlow: [
      "Catalog Storefront",
      "Laravel MVC",
      "Admin Menu",
      "Relational DB",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Admin Dashboard"],
    metrics: [
      { label: "Role", value: "Fullstack" },
      { label: "Client", value: "Kentdevon" },
      { label: "Stack", value: "Laravel" },
    ],
    image: "/projects/solidwood.png",
  },
  {
    id: "direct-furniture",
    index: "08",
    title: "Direct Furniture",
    subtitle: "Online Furniture Catalog & Admin Portal",
    role: "Fullstack Web Developer",
    category: "Industry Internship (PKL)",
    year: "2025",
    contextBadge: "KENTDEVON INTERNSHIP",
    accent: "#FFD600",
    summary:
      "Furniture catalog website developed with Laravel for Kentdevon Industries, enabling clean product browsing for buyers and structured catalog administration for staff.",
    problemAndSolution:
      "Buyers needed a clean categorized showcase for indoor and garden furniture collections while staff required straightforward backend administration. I built catalog modules and admin tools in Laravel during my internship.",
    architectureHighlights: [
      "Built responsive category browsing and product showcase templates in Laravel.",
      "Simplified internal furniture listing management through a dedicated admin panel.",
      "Shipped alongside Solidwood as part of Kentdevon Industries' web catalog suite.",
    ],
    pipelineFlow: [
      "Category Showcase",
      "Laravel Controllers",
      "Admin Portal",
      "MySQL Catalog",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Fullstack Web"],
    metrics: [
      { label: "Role", value: "Fullstack" },
      { label: "Client", value: "Kentdevon" },
      { label: "Stack", value: "Laravel" },
    ],
    image: "/projects/directfurniture.png",
  },
  {
    id: "nearus",
    index: "09",
    repoName: "NeaRUS",
    title: "NeaRUS",
    subtitle: "Student Boarding House Rental Platform near SMK Raden Umar Said",
    role: "Backend Web Developer",
    category: "SMK Final Project",
    year: "2025",
    contextBadge: "SMK FINAL PROJECT",
    accent: "#E9DFC8",
    summary:
      "Boarding house rental website built with Laravel for students around SMK Raden Umar Said Kudus, serving room listings, availability tracking, and booking requests.",
    problemAndSolution:
      "Incoming vocational students often struggle to find verified boarding houses near campus. As Backend Developer for my SMK final project, I built the Laravel backend managing boarding listings, room filters, and reservation records.",
    architectureHighlights: [
      "Designed relational schemas and Laravel backend endpoints for boarding house listings, rooms, and tenant bookings.",
      "Implemented authentication and role separation for property owners and searching students.",
      "Completed as the graduation final project for Software & Game Development (PPLG) at SMK Raden Umar Said Kudus.",
    ],
    pipelineFlow: [
      "Student Search",
      "Laravel API",
      "Auth & Roles",
      "Booking Records",
      "MySQL",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "REST API"],
    metrics: [
      { label: "Role", value: "Backend" },
      { label: "Scope", value: "SMK Final" },
      { label: "Stack", value: "Laravel" },
    ],
    image: "/projects/nearus.png",
    githubUrl: "https://github.com/zelphyx/NeaRUS",
  },
  {
    id: "ottoman-barbershop",
    index: "10",
    title: "Ottoman Barbershop",
    subtitle: "Barbershop Administration & Haircut Booking Website",
    role: "Backend Web Developer",
    category: "Freelance Web Project",
    year: "2025",
    contextBadge: "FREELANCE",
    accent: "#FF5E5B",
    summary:
      "Administration and haircut service booking website built with Laravel as a freelance backend project for Ottoman Barbershop.",
    problemAndSolution:
      "Walk-in queues and manual appointment logs make barbershop scheduling chaotic during peak hours. I built the Laravel backend powering service menus, booking schedules, and shop administration.",
    architectureHighlights: [
      "Built Laravel booking workflows handling service selection, time-slot reservations, and customer records.",
      "Developed backend administration modules for staff to track appointments and daily operations.",
      "Delivered as an end-to-end freelance backend build for a real local business.",
    ],
    pipelineFlow: [
      "Booking Form",
      "Laravel Backend",
      "Schedule Manager",
      "Admin Dashboard",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Booking System"],
    metrics: [
      { label: "Role", value: "Backend" },
      { label: "Type", value: "Freelance" },
      { label: "Stack", value: "Laravel" },
    ],
    image: "/projects/ottoman.png",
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
    id: "exp-intern-kentdevon",
    index: "01",
    role: "Fullstack Developer Intern (Onsite)",
    organization: "Kentdevon Industries",
    period: "OCT 2024 - MAR 2025",
    category: "Engineering",
    badgeColor: "#FFD600",
    highlightTag: "INDUSTRY INTERNSHIP",
    summary:
      "Onsite fullstack web developer internship building furniture catalog websites (Solid Wood and Direct Furniture) and admin dashboards for Kentdevon Industries.",
    bullets: [
      "Built furniture catalog websites for Kentdevon Industries (Solid Wood and Direct Furniture) using Laravel.",
      "Simplified internal furniture inventory and catalog administration through dedicated admin menu workflows.",
    ],
    stack: ["Laravel", "PHP", "MySQL", "Fullstack Web", "Admin CMS"],
  },
  {
    id: "exp-freelance-builds",
    index: "02",
    role: "Backend & AI Systems Engineer (Freelance & Campus)",
    organization: "Independent & UNDIP Builds (@zelphyx)",
    period: "2025 - PRESENT",
    category: "Engineering",
    badgeColor: "#38BDF8",
    highlightTag: "ACTIVE FOCUS",
    summary:
      "Building backend services and Python AI APIs across freelance clients, department events (igate.hmifundip.com), and national hackathon teams.",
    bullets: [
      "Built the Laravel administration and booking backend for Ottoman Barbershop (2025 freelance project).",
      "Built the NestJS and MySQL ticketing backend for I-Gate HMIF UNDIP (igate.hmifundip.com).",
      "Earned BNSP Junior Web Developer Certification (2025) and official TOEIC score of 815 / 990 (2024).",
    ],
    stack: ["TypeScript", "NestJS", "Laravel", "Python", "FastAPI", "PostgreSQL", "MySQL", "Docker"],
  },
  {
    id: "org-bem-fsm",
    index: "03",
    role: "Staff Muda Biro Kantor Media dan Informasi",
    organization: "BEM FSM UNDIP (Kabinet Bara Momentum)",
    period: "2026",
    category: "Organizations",
    badgeColor: "#FF8A3D",
    highlightTag: "CAMPUS ORG",
    summary:
      "Updated the official BEM FSM UNDIP website (bemfsmundip.com) and managed public student information distribution through @bemfsm_undip.",
    bullets: [
      "Revamped and maintained the official faculty information center at bemfsmundip.com (BaraMomentum_BE).",
      "Managed public information updates and content distribution as Instagram admin for @bemfsm_undip.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Docker", "Media Operations"],
  },
  {
    id: "org-education",
    index: "04",
    role: "S1 Informatics Undergraduate (GPA 3.63)",
    organization: "Universitas Diponegoro (UNDIP)",
    period: "AUG 2025 - PRESENT",
    category: "Organizations",
    badgeColor: "#E9DFC8",
    highlightTag: "ACADEMIC",
    summary:
      "Studying Computer Science / Informatics at Universitas Diponegoro after graduating from SMK Raden Umar Said Kudus (PPLG, 2022 - 2025).",
    bullets: [
      "Maintaining a 3.63 GPA while building backend and AI competition projects across campus teams.",
      "Previously served as Staff Komisi 2 at MPK SMK Raden Umar Said Kudus (2022), channeling student aspirations and running commission programs.",
    ],
    stack: ["Informatics", "PPLG", "Software Engineering", "AI / ML"],
  },
  {
    id: "comp-ebcc-compfest",
    index: "05",
    role: "Semifinalist EBCC UGM (WoodTrace) & COMPFEST UI",
    organization: "Universitas Gadjah Mada & Universitas Indonesia",
    period: "2026",
    category: "Competitions",
    badgeColor: "#FF5E5B",
    highlightTag: "SEMIFINALIST",
    summary:
      "Reached the national semifinals at EBCC UGM 2026 with WoodTrace and competed in the COMPFEST UI 2026 Business Case Competition with ServeNow.",
    bullets: [
      "EBCC UGM 2026 Semifinalist: developed business and technical strategy for WoodTrace.",
      "COMPFEST UI 2026 Business Case Competition participant: designed the ServeNow case solution.",
    ],
    stack: ["Business Case", "Product Strategy", "WoodTrace", "ServeNow"],
  },
  {
    id: "comp-hackathons",
    index: "06",
    role: "AI & Backend Competitor (Gemastik XIX, Garuda Hacks 7.0, JOINTS UGM, Dinacom 11.0)",
    organization: "National Software & Hackathon Tracks",
    period: "2026",
    category: "Competitions",
    badgeColor: "#FFD600",
    highlightTag: "4 TECHNICAL TRACKS",
    summary:
      "Competed across four national engineering arenas in 2026, shipping working FastAPI, Computer Vision, PPG, and NestJS prototypes under tight deadlines.",
    bullets: [
      "GEMASTIK XIX (Software Development): AI Engineer for Maternin pregnancy monitoring platform.",
      "Garuda Hacks 7.0: AI Engineer & Backend for KakiDaki pre-climb mountain tracking backend.",
      "JOINTS UGM Hackathon: AI Engineer for AI-Neurocare stroke screening with Python FastAPI PPG Engine.",
      "Dinacom 11.0 & Techcomfest: AI Engineer for GlucoIn early diabetes detection platform.",
    ],
    stack: ["Python", "FastAPI", "Computer Vision", "RAG", "PPG Engine", "NestJS", "Gemini AI"],
  },
];
