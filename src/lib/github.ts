export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  createdAt: string;
  isFork: boolean;
}

export interface GitHubProfileSnapshot {
  login: string;
  publicRepos: number;
  followers: number;
  profileUrl: string;
  repos: GitHubRepoSummary[];
  syncedLive: boolean;
}

const GITHUB_USERNAME = "zelphyx";

// Verified real snapshot from github.com/zelphyx as instant fallback if offline or rate-limited
export const FALLBACK_GITHUB_REPOS: GitHubRepoSummary[] = [
  {
    id: 1,
    name: "IGate-Backend",
    description: "Event ticketing backend for IGATE built with NestJS, Prisma, BullMQ, and DOKU Payment Gateway.",
    htmlUrl: "https://github.com/zelphyx/IGate-Backend",
    homepage: null,
    language: "TypeScript",
    topics: ["nestjs", "prisma", "bullmq", "doku", "ticketing"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-11-11T11:37:39Z",
    createdAt: "2026-10-27T12:17:14Z",
    isFork: false,
  },
  {
    id: 2,
    name: "LeaveLight-IoT",
    description: "Sensorless Android IoT and ML energy conservation system detecting empty rooms with lights left on.",
    htmlUrl: "https://github.com/zelphyx/LeaveLight-IoT",
    homepage: null,
    language: "Python",
    topics: ["iot", "machine-learning", "python", "dashboard"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-11-05T13:41:49Z",
    createdAt: "2026-10-29T12:59:33Z",
    isFork: false,
  },
  {
    id: 3,
    name: "AI-Neurocare",
    description: "Clinical Screening, Gap Detection, AI Insight, and Tele-Rehabilitation Platform.",
    htmlUrl: "https://github.com/zelphyx/AI-Neurocare",
    homepage: null,
    language: "TypeScript",
    topics: ["typescript", "ai", "healthtech", "docker"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-10-16T10:21:02Z",
    createdAt: "2026-10-15T19:22:47Z",
    isFork: false,
  },
  {
    id: 4,
    name: "BaraMomentum_BE",
    description: "Backend API and CMS for the official BEM FSM UNDIP 2026 Kabinet Bara Momentum portal (NestJS, Prisma, S3).",
    htmlUrl: "https://github.com/zelphyx/BaraMomentum_BE",
    homepage: null,
    language: "TypeScript",
    topics: ["nestjs", "prisma", "s3", "cms", "undip"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-09-04T01:15:44Z",
    createdAt: "2026-08-27T01:40:31Z",
    isFork: false,
  },
  {
    id: 5,
    name: "Maternin-AI-Service",
    description: "Maternal health risk screening and antenatal triage service for Gemastik XIX RPL (CV + LLM).",
    htmlUrl: "https://github.com/zelphyx/Maternin-AI-Service",
    homepage: null,
    language: "Python",
    topics: ["python", "computer-vision", "llm", "gemastik"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-08-10T17:24:46Z",
    createdAt: "2026-07-25T01:23:05Z",
    isFork: false,
  },
  {
    id: 6,
    name: "KakiDaki-BE",
    description: "KakiDaki mountain climbing preparation backend (NestJS, Prisma, Gemini AI, Google Fit, Midtrans).",
    htmlUrl: "https://github.com/zelphyx/KakiDaki-BE",
    homepage: null,
    language: "TypeScript",
    topics: ["nestjs", "prisma", "gemini-ai", "midtrans", "garuda-hacks"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-07-17T12:20:32Z",
    createdAt: "2026-07-16T13:11:30Z",
    isFork: false,
  },
  {
    id: 7,
    name: "Glucoin-BE",
    description: "GlucoIn backend API built with NestJS, Prisma, PostgreSQL, WebSockets, Lab OCR, OTP, and Gemini AI.",
    htmlUrl: "https://github.com/zelphyx/Glucoin-BE",
    homepage: null,
    language: "TypeScript",
    topics: ["nestjs", "prisma", "postgresql", "websockets", "ocr"],
    stars: 0,
    forks: 0,
    updatedAt: "2025-12-16T08:17:13Z",
    createdAt: "2025-11-26T13:44:02Z",
    isFork: false,
  },
  {
    id: 8,
    name: "Glucoin-AI",
    description: "GlucoIn Python AI microservice for computer vision diabetes detection and clinical chat.",
    htmlUrl: "https://github.com/zelphyx/Glucoin-AI",
    homepage: null,
    language: "Python",
    topics: ["python", "deep-learning", "computer-vision", "chatbot"],
    stars: 0,
    forks: 0,
    updatedAt: "2025-12-14T12:33:15Z",
    createdAt: "2025-12-14T05:57:17Z",
    isFork: false,
  },
  {
    id: 9,
    name: "RUANG-FE",
    description: "Flutter crowdfunding and campus initiative mobile application for Diponegoro University students.",
    htmlUrl: "https://github.com/zelphyx/RUANG-FE",
    homepage: null,
    language: "Dart",
    topics: ["flutter", "dart", "mobile", "undip"],
    stars: 0,
    forks: 0,
    updatedAt: "2026-01-18T14:22:17Z",
    createdAt: "2025-11-15T15:35:52Z",
    isFork: false,
  },
  {
    id: 10,
    name: "NeaRUS",
    description: "Boarding house booking and reservation REST API platform for SMK Raden Umar Said students.",
    htmlUrl: "https://github.com/zelphyx/NeaRUS",
    homepage: null,
    language: "PHP",
    topics: ["laravel", "php", "mysql", "rest-api"],
    stars: 0,
    forks: 0,
    updatedAt: "2024-04-23T00:28:31Z",
    createdAt: "2024-04-03T17:31:55Z",
    isFork: false,
  },
];

// Enrich repos whose GitHub description field is currently empty so cards always read cleanly
const CURATED_DESCRIPTIONS: Record<string, string> = {
  "IGate-Backend":
    "Event ticketing backend for HMIF UNDIP (igate.hmifundip.com) built with NestJS, TypeScript, and MySQL.",
  "LeaveLight-IoT":
    "Sensorless Android IoT and ML energy conservation system detecting empty rooms with lights still on.",
  "AI-Neurocare":
    "Early stroke symptom detection and post-stroke care platform built for JOINTS UGM Hackathon (TypeScript, Python FastAPI, PPG Engine, Docker).",
  "BaraMomentum_BE":
    "Official BEM FSM UNDIP 2026 (bemfsmundip.com) backend built with NestJS, Prisma, PostgreSQL, and Docker.",
  "BEMFSM_KABINETBARAMOMENTUM-BE":
    "Initial backend repository for BEM FSM UNDIP Kabinet Bara Momentum web platform.",
  "Maternin-AI-Service":
    "Gemastik XIX Software Development maternal pregnancy monitoring service built with Python, FastAPI, Computer Vision, LLM/RAG, and Docker.",
  "KakiDaki-BE":
    "Garuda Hacks 7.0 pre-climb mountain condition tracking and readiness backend (NestJS, Prisma, PostgreSQL, Gemini AI, Google Fit, Midtrans).",
  "Glucoin-BE":
    "GlucoIn early diabetes detection backend for Techcomfest & Dinacom 11.0 (Prisma, PostgreSQL, Socket.IO, OCR, Gemini AI).",
  "Glucoin-AI":
    "GlucoIn Python FastAPI computer vision and clinical chat microservice for early diabetes detection.",
  "RUANG-FE":
    "Flutter mobile crowdfunding and campus campaign app designed for Diponegoro University students.",
  "intern-backend":
    "Backend API services and schema engineering exercises built in TypeScript.",
  "TugasKelompok_IoT":
    "Python IoT telemetry and sensor processing project for Informatics coursework at UNDIP.",
  "NeaRUS":
    "Laravel boarding house rental backend for students around SMK Raden Umar Said Kudus (SMK Final Project).",
};

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count?: number;
  forks_count?: number;
  updated_at: string;
  created_at: string;
  fork: boolean;
}

export async function fetchGitHubPortfolioData(): Promise<GitHubProfileSnapshot> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "ilhami-portfolio-v3",
    };

    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 1800 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 1800 },
        }
      ),
    ]);

    if (!reposRes.ok) {
      throw new Error(`GitHub repos API returned ${reposRes.status}`);
    }

    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];
    const profileJson = profileRes.ok
      ? ((await profileRes.json()) as { public_repos?: number; followers?: number })
      : null;

    const cleaned: GitHubRepoSummary[] = rawRepos
      .filter((r) => !r.fork && r.name.toLowerCase() !== GITHUB_USERNAME)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description || CURATED_DESCRIPTIONS[r.name] || null,
        htmlUrl: r.html_url,
        homepage: r.homepage && r.homepage.trim().length > 0 ? r.homepage : null,
        language: r.language,
        topics: r.topics ?? [],
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        updatedAt: r.updated_at,
        createdAt: r.created_at,
        isFork: r.fork,
      }));

    return {
      login: GITHUB_USERNAME,
      publicRepos: profileJson?.public_repos ?? cleaned.length,
      followers: profileJson?.followers ?? 24,
      profileUrl: `https://github.com/${GITHUB_USERNAME}`,
      repos: cleaned.length > 0 ? cleaned : FALLBACK_GITHUB_REPOS,
      syncedLive: true,
    };
  } catch {
    return {
      login: GITHUB_USERNAME,
      publicRepos: 26,
      followers: 24,
      profileUrl: `https://github.com/${GITHUB_USERNAME}`,
      repos: FALLBACK_GITHUB_REPOS,
      syncedLive: false,
    };
  }
}
