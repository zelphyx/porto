"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layers,
  List,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/portfolio";
import type { GitHubProfileSnapshot, GitHubRepoSummary } from "@/lib/github";
import {
  BrutalBadge,
  BrutalButton,
  BrutalWindow,
  GithubIcon,
} from "@/ui/brutalist-primitives";
import { playSfx } from "@/lib/brutalSfx";

type ProjectViewMode = "stack" | "list" | "github";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#38BDF8",
  Python: "#C6F91F",
  Dart: "#C084FC",
  PHP: "#FF5E5B",
  JavaScript: "#FFD600",
  Java: "#FFD600",
  "C++": "#FF5E5B",
  CSS: "#38BDF8",
};

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "2026";
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

interface ProjectsSectionProps {
  initialGitHub: GitHubProfileSnapshot;
}

export function ProjectsSection({ initialGitHub }: ProjectsSectionProps) {
  const [github, setGithub] = useState<GitHubProfileSnapshot>(initialGitHub);
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<ProjectViewMode>("stack");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  // Live GitHub Repo Explorer filter state
  const [selectedLang, setSelectedLang] = useState<string>("All");
  const [repoQuery, setRepoQuery] = useState<string>("");

  const dialogRef = useRef<HTMLDialogElement>(null);

  // Map live GitHub repo lookup by repo name for enriching flagship projects
  const repoLookup = useMemo(() => {
    const map = new Map<string, GitHubRepoSummary>();
    for (const r of github.repos) {
      map.set(r.name.toLowerCase(), r);
    }
    return map;
  }, [github.repos]);

  // Distinct languages for live GitHub filter chips
  const availableLanguages = useMemo(() => {
    const set = new Set<string>();
    for (const r of github.repos) {
      if (r.language) set.add(r.language);
    }
    return ["All", ...Array.from(set)];
  }, [github.repos]);

  const filteredGitHubRepos = useMemo(() => {
    const q = repoQuery.trim().toLowerCase();
    return github.repos.filter((repo) => {
      const langOk = selectedLang === "All" || repo.language === selectedLang;
      const queryOk =
        q.length === 0 ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description ?? "").toLowerCase().includes(q) ||
        (repo.language ?? "").toLowerCase().includes(q);
      return langOk && queryOk;
    });
  }, [github.repos, repoQuery, selectedLang]);

  // Zero-rerender cursor-following preview MotionValues for List View
  const rawPreviewX = useMotionValue(0);
  const rawPreviewY = useMotionValue(0);
  const previewOpacity = useMotionValue(0);
  const previewScale = useMotionValue(0.92);

  const smoothPreviewX = useSpring(rawPreviewX, {
    stiffness: 340,
    damping: 28,
    mass: 0.35,
  });
  const smoothPreviewY = useSpring(rawPreviewY, {
    stiffness: 340,
    damping: 28,
    mass: 0.35,
  });
  const smoothPreviewScale = useSpring(previewScale, {
    stiffness: 360,
    damping: 26,
  });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setFinePointer(mq.matches && !reduceMq.matches);
    update();
    mq.addEventListener("change", update);
    reduceMq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      reduceMq.removeEventListener("change", update);
    };
  }, []);

  // Open native modal <dialog> when selectedProject is set
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  // Fallback light-dismiss for browsers without native HTMLDialogElement.prototype.closedBy (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = "";
      setSelectedProject(null);
    };

    dialog.addEventListener("close", handleNativeClose);

    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent, el: HTMLDialogElement) => {
        const rect = el.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e, dialog);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      };

      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      cleanupFallback?.();
    };
  }, []);

  const handleRefreshGitHub = async () => {
    playSfx("blip");
    setRefreshing(true);
    try {
      const res = await fetch("/api/github");
      if (res.ok) {
        const fresh = (await res.json()) as GitHubProfileSnapshot;
        setGithub(fresh);
        playSfx("pop");
      }
    } catch {
      // Keep current snapshot cleanly
    } finally {
      setRefreshing(false);
    }
  };

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer) return;
    const clampedX = Math.min(window.innerWidth - 350, e.clientX + 26);
    const clampedY = Math.max(90, Math.min(window.innerHeight - 240, e.clientY - 100));
    rawPreviewX.set(clampedX);
    rawPreviewY.set(clampedY);
  };

  const handleListMouseLeave = () => {
    previewOpacity.set(0);
    previewScale.set(0.92);
    setHoveredProject(null);
  };

  const openProjectDrawer = (project: ProjectItem) => {
    playSfx("pop");
    previewOpacity.set(0);
    setSelectedProject(project);
  };

  const selectedLiveMeta = selectedProject
    ? repoLookup.get(selectedProject.repoName.toLowerCase())
    : undefined;

  return (
    <section
      id="projects"
      className="px-4 sm:px-6 py-12 sm:py-16 border-t-[3px] border-[#111111]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + 3-Way View Switcher (Stack / List / Live GitHub) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <BrutalBadge tone="coral" size="sm" flat>
                <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>02 // SELECTED &amp; GITHUB PROJECTS</span>
              </BrutalBadge>
              <BrutalBadge tone="lime" size="sm" flat>
                <GitBranch className="w-3 h-3" aria-hidden="true" />
                <span>
                  @{github.login} • {github.repos.length} REPOS{" "}
                  {github.syncedLive ? "SYNCED" : "CACHED"}
                </span>
              </BrutalBadge>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-[-0.03em] leading-[1.02]">
              BUILT &amp; SHIPPED ON{" "}
              <span className="bg-[#FFD600] px-2 border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] inline-block">
                GITHUB.
              </span>
            </h2>
          </div>

          {/* Tactile 3-Mode View Switcher */}
          <div
            role="group"
            aria-label="Toggle project view mode"
            className="inline-flex flex-wrap bg-white p-1 border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] self-start lg:self-auto"
          >
            {(
              [
                { id: "stack", label: "Stack", icon: Layers },
                { id: "list", label: "Index", icon: List },
                {
                  id: "github",
                  label: `GitHub Live (${github.repos.length})`,
                  icon: GitBranch,
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playSfx("click");
                    setViewMode(tab.id);
                  }}
                  data-cursor="CLICK"
                  aria-pressed={isActive}
                  className="coarse-hit-target relative px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.06em] flex items-center gap-1.5 cursor-pointer z-10"
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-view-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 bg-[var(--accent-primary)] border-2 border-[#111111] -z-10"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MODE 1: STICKY STACK VIEW */}
        {viewMode === "stack" && (
          <div className="space-y-6 pb-2">
            {FEATURED_PROJECTS.map((project, idx) => {
              const liveMeta = repoLookup.get(project.repoName.toLowerCase());
              const repoUrl = liveMeta?.htmlUrl ?? project.githubUrl;
              const liveDemoUrl = liveMeta?.homepage ?? project.liveUrl;
              const updatedLabel = liveMeta
                ? formatShortDate(liveMeta.updatedAt)
                : project.year;

              return (
                <div
                  key={project.id}
                  style={{
                    top: `calc(5.65rem + ${idx * 0.95}rem)`,
                  }}
                  className="md:sticky"
                >
                  <BrutalWindow
                    title={`PROJECT_${project.index} // ${project.repoName}`}
                    headerTone="ink"
                    bodyTone="white"
                    rightSlot={
                      <span
                        style={{ backgroundColor: project.accent }}
                        className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 text-[#111111]"
                      >
                        UPD {updatedLabel}
                      </span>
                    }
                    bodyClassName="p-5 sm:p-6"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      {/* Project Copy & Stack */}
                      <div className="lg:col-span-7 space-y-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ backgroundColor: project.accent }}
                            className="font-mono text-[11px] font-bold uppercase px-2.5 py-0.5 border-2 border-[#111111]"
                          >
                            #{project.index} • {project.category}
                          </span>
                          {liveMeta?.language && (
                            <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 bg-[#FFFDF5] border-2 border-[#111111]">
                              {liveMeta.language}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-[-0.03em] text-[#111111]">
                            {project.title}
                          </h3>
                          <p className="font-mono text-xs font-bold text-[#111111]/70 mt-0.5">
                            {project.subtitle}
                          </p>
                        </div>

                        <p className="text-sm sm:text-[15px] text-[#111111]/85 leading-relaxed">
                          {project.summary}
                        </p>

                        {/* Clean Metrics Bar */}
                        <div className="grid grid-cols-3 gap-2.5">
                          {project.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="bg-[#FFFDF5] border-2 border-[#111111] px-2.5 py-1.5"
                            >
                              <span className="block font-mono text-[10px] uppercase text-[#111111]/55 font-bold">
                                {m.label}
                              </span>
                              <span className="block font-mono text-xs font-bold text-[#111111] truncate">
                                {m.value}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Tech Stack Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 bg-[#FFFDF5] border border-[#111111] font-mono text-[11px] font-bold uppercase"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="pt-1 flex flex-wrap items-center gap-2.5">
                          <BrutalButton
                            tone="primary"
                            size="sm"
                            cursorLabel="VIEW"
                            onClick={() => openProjectDrawer(project)}
                          >
                            <span>Inspect Architecture</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </BrutalButton>
                          <BrutalButton
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tone="paper"
                            size="sm"
                            cursorLabel="CLICK"
                            onClick={() => playSfx("click")}
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            <span>{project.repoName}</span>
                          </BrutalButton>
                          {project.secondaryRepoUrl && project.secondaryRepoName && (
                            <BrutalButton
                              href={project.secondaryRepoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              tone="lime"
                              size="sm"
                              cursorLabel="CLICK"
                              onClick={() => playSfx("click")}
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                              <span>{project.secondaryRepoName}</span>
                            </BrutalButton>
                          )}
                          {liveDemoUrl !== repoUrl && (
                            <BrutalButton
                              href={liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              tone="sky"
                              size="sm"
                              cursorLabel="VIEW"
                            >
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Live</span>
                            </BrutalButton>
                          )}
                        </div>
                      </div>

                      {/* Framed Preview Image */}
                      <div className="lg:col-span-5">
                        <button
                          type="button"
                          onClick={() => openProjectDrawer(project)}
                          data-cursor="VIEW"
                          aria-label={`Open architecture details for ${project.title}`}
                          className="w-full text-left group cursor-pointer block border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0px_#111111] transition-[translate,box-shadow] overflow-hidden bg-[#111111]"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={project.image}
                              alt={`${project.title} system preview`}
                              width={800}
                              height={500}
                              loading="lazy"
                              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </div>
                        </button>
                      </div>
                    </div>
                  </BrutalWindow>
                </div>
              );
            })}

            {/* Quick CTA bar to explore all live GitHub repos */}
            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-2 border-dashed border-[#111111]/45 bg-white/80 px-5 py-4">
              <p className="font-mono text-xs sm:text-sm font-bold text-[#111111]">
                Want to browse all {github.repos.length} public repositories synced directly from{" "}
                <span className="underline decoration-2">github.com/{github.login}</span>?
              </p>
              <BrutalButton
                tone="lime"
                size="sm"
                onClick={() => {
                  playSfx("pop");
                  setViewMode("github");
                }}
              >
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open GitHub Live Vault ({github.repos.length})</span>
              </BrutalButton>
            </div>
          </div>
        )}

        {/* MODE 2: COMPACT INDEX LIST + CURSOR-FOLLOWING PREVIEW */}
        {viewMode === "list" && (
          <div
            onPointerMove={handleListPointerMove}
            onPointerLeave={handleListMouseLeave}
            className="relative border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] bg-white divide-y-[2.5px] divide-[#111111]"
          >
            {FEATURED_PROJECTS.map((project) => {
              const liveMeta = repoLookup.get(project.repoName.toLowerCase());
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openProjectDrawer(project)}
                  onPointerEnter={() => {
                    if (!finePointer) return;
                    setHoveredProject(project);
                    previewOpacity.set(1);
                    previewScale.set(1);
                  }}
                  data-cursor="VIEW"
                  className="w-full text-left px-5 sm:px-7 py-5 grid grid-cols-1 md:grid-cols-12 items-center gap-4 hover:bg-[var(--accent-primary)] transition-colors duration-150 cursor-pointer group"
                >
                  <div className="md:col-span-7 flex items-start sm:items-center gap-4">
                    <span
                      style={{ backgroundColor: project.accent }}
                      className="font-mono text-xs font-bold w-9 h-9 border-2 border-[#111111] flex items-center justify-center shrink-0"
                    >
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight text-[#111111]">
                        {project.title}
                      </h3>
                      <p className="font-mono text-xs text-[#111111]/70 truncate mt-0.5">
                        zelphyx/{project.repoName} — {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5 flex flex-wrap items-center gap-2 md:justify-end">
                    <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 bg-[#FFFDF5] border-2 border-[#111111]">
                      {liveMeta?.language ?? project.category}
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase px-2 py-1 bg-[#111111] text-[#FFFDF5]">
                      {liveMeta ? formatShortDate(liveMeta.updatedAt) : project.year}
                    </span>
                    <span className="w-9 h-9 bg-[#FFFDF5] border-2 border-[#111111] flex items-center justify-center group-hover:translate-x-1 transition-transform shrink-0">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Desktop Cursor-Following Framed Preview Window */}
            {finePointer && hoveredProject && (
              <motion.div
                aria-hidden="true"
                style={{
                  x: smoothPreviewX,
                  y: smoothPreviewY,
                  opacity: previewOpacity,
                  scale: smoothPreviewScale,
                }}
                className="fixed top-0 left-0 z-30 w-[320px] pointer-events-none border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] bg-[#FFFDF5] overflow-hidden will-change-transform"
              >
                <div
                  style={{ backgroundColor: hoveredProject.accent }}
                  className="px-3 py-1.5 border-b-2 border-[#111111] flex items-center justify-between font-mono text-[10px] font-bold uppercase text-[#111111]"
                >
                  <span>PREVIEW // {hoveredProject.title}</span>
                  <span>{hoveredProject.repoName}</span>
                </div>
                <div className="aspect-[16/10] bg-[#111111] overflow-hidden">
                  <img
                    src={hoveredProject.image}
                    alt=""
                    width={640}
                    height={400}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* MODE 3: LIVE GITHUB REPOSITORY VAULT (DIRECTLY FROM github.com/zelphyx) */}
        {viewMode === "github" && (
          <BrutalWindow
            title={`GITHUB_VAULT // github.com/${github.login}`}
            headerTone="ink"
            bodyTone="paper"
            rightSlot={
              <button
                type="button"
                onClick={handleRefreshGitHub}
                disabled={refreshing}
                data-cursor="CLICK"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#C6F91F] text-[#111111] font-mono text-[10px] font-bold uppercase cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3 h-3 ${refreshing ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>{refreshing ? "Syncing..." : "Re-Sync API"}</span>
              </button>
            }
            bodyClassName="p-5 sm:p-6 space-y-5"
          >
            {/* Search & Language Filter Toolbar */}
            <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#111111]/60"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={repoQuery}
                  onChange={(e) => setRepoQuery(e.target.value)}
                  placeholder="Search repos (e.g. NestJS, IoT, Glucoin, KakiDaki)..."
                  aria-label="Search GitHub repositories"
                  className="w-full pl-9 pr-3 py-2 bg-white border-2 border-[#111111] font-mono text-xs font-bold placeholder:text-[#111111]/45 outline-none focus:bg-[#FFFDF5]"
                />
              </div>

              <div
                role="group"
                aria-label="Filter repositories by language"
                className="flex flex-wrap gap-1.5"
              >
                {availableLanguages.map((lang) => {
                  const active = selectedLang === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        playSfx("click");
                        setSelectedLang(lang);
                      }}
                      data-cursor="CLICK"
                      aria-pressed={active}
                      className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase border-2 border-[#111111] cursor-pointer transition-colors ${
                        active
                          ? "bg-[var(--accent-primary)] shadow-[2px_2px_0px_#111111]"
                          : "bg-white hover:bg-[#FFFDF5]"
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Repository Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGitHubRepos.map((repo) => {
                const badgeBg =
                  (repo.language && LANG_COLORS[repo.language]) || "#FFD600";
                return (
                  <a
                    key={repo.id}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="VIEW"
                    onClick={() => playSfx("click")}
                    className="group bg-white border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0px_#111111] transition-[translate,box-shadow] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-mono text-sm font-bold text-[#111111] break-all group-hover:underline decoration-2">
                          {repo.name}
                        </h3>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-xs text-[#111111]/80 leading-relaxed line-clamp-3">
                        {repo.description ||
                          `Public ${repo.language ?? "code"} repository hosted on github.com/${github.login}.`}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-[#111111]/25 font-mono text-[10px] font-bold uppercase">
                      <span
                        style={{ backgroundColor: badgeBg }}
                        className="px-2 py-0.5 border border-[#111111] text-[#111111]"
                      >
                        {repo.language ?? "REPO"}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[#111111]/65">
                        {repo.stars > 0 && (
                          <span className="inline-flex items-center gap-0.5">
                            <Star className="w-3 h-3" aria-hidden="true" />
                            {repo.stars}
                          </span>
                        )}
                        <span>{formatShortDate(repo.updatedAt)}</span>
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            {filteredGitHubRepos.length === 0 && (
              <p className="font-mono text-xs font-bold text-center py-8 bg-white border-2 border-[#111111]">
                No repositories matched &ldquo;{repoQuery}&rdquo;. Try clearing your filter.
              </p>
            )}
          </BrutalWindow>
        )}
      </div>

      {/* Native <dialog> Flush-Right Neobrutalist Architecture Drawer */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-drawer-title"
        {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
        className="project-drawer bg-[#FFFDF5] text-[#111111] border-l-[4px] border-[#111111] shadow-[-10px_0px_0px_#111111]"
      >
        {selectedProject && (
          <div className="flex flex-col min-h-full">
            {/* Sticky Modal Header */}
            <div
              style={{ backgroundColor: selectedProject.accent }}
              className="sticky top-0 z-20 px-5 sm:px-7 py-4 border-b-[3px] border-[#111111] flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-[#111111] text-[#FFFDF5]">
                  #{selectedProject.index}
                </span>
                <span className="font-mono text-xs font-bold uppercase truncate">
                  zelphyx/{selectedProject.repoName}
                </span>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  data-cursor="CLICK"
                  onClick={() => playSfx("click")}
                  className="coarse-hit-target inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFDF5] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-[translate,box-shadow] font-mono text-xs font-bold uppercase cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 flex-1">
              <div>
                <h1
                  id="project-drawer-title"
                  className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-[-0.03em]"
                >
                  {selectedProject.title}
                </h1>
                <p className="font-mono text-xs sm:text-sm font-bold text-[#111111]/70 mt-1">
                  {selectedProject.subtitle}
                </p>
                {selectedLiveMeta && (
                  <p className="font-mono text-[11px] font-bold text-[#111111]/65 mt-2">
                    GitHub Synced • Primary Language: {selectedLiveMeta.language ?? "Multi"} • Last Push:{" "}
                    {formatShortDate(selectedLiveMeta.updatedAt)}
                  </p>
                )}
              </div>

              <div className="border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden bg-[#111111]">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} interface and system overview`}
                  width={800}
                  height={500}
                  className="w-full aspect-[16/10] object-cover object-top"
                />
              </div>

              <div className="bg-white border-2 border-[#111111] p-4 sm:p-5">
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#111111]/65 mb-2">
                  // PROBLEM &amp; SOLUTION
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#111111]">
                  {selectedProject.problemAndSolution}
                </p>
              </div>

              <div>
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>SYSTEM EXECUTION PIPELINE</span>
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.pipelineFlow.map((node, i) => (
                    <React.Fragment key={node}>
                      <span className="px-2.5 py-1 bg-[#FFD600] border-2 border-[#111111] font-mono text-xs font-bold">
                        {node}
                      </span>
                      {i < selectedProject.pipelineFlow.length - 1 && (
                        <span aria-hidden="true" className="font-mono font-bold text-sm">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] mb-3">
                  // ARCHITECTURE HIGHLIGHTS
                </h2>
                <ul className="space-y-2.5">
                  {selectedProject.architectureHighlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 bg-white border-2 border-[#111111] p-3 text-sm leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5 text-[#111111]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] mb-3">
                  // TECH STACK
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-[#111111] text-[#FFFDF5] font-mono text-xs font-bold uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t-[3px] border-[#111111] flex flex-wrap gap-3">
                <BrutalButton
                  href={selectedLiveMeta?.htmlUrl ?? selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="lime"
                  size="md"
                  cursorLabel="VIEW"
                  onClick={() => playSfx("click")}
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Open {selectedProject.repoName}</span>
                </BrutalButton>
                {selectedProject.secondaryRepoUrl && selectedProject.secondaryRepoName && (
                  <BrutalButton
                    href={selectedProject.secondaryRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tone="sky"
                    size="md"
                    cursorLabel="VIEW"
                    onClick={() => playSfx("click")}
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Open {selectedProject.secondaryRepoName}</span>
                  </BrutalButton>
                )}
                {selectedLiveMeta?.homepage && (
                  <BrutalButton
                    href={selectedLiveMeta.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    tone="white"
                    size="md"
                    cursorLabel="VIEW"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </BrutalButton>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
