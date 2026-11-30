"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Clock,
  FileText,
  GraduationCap,
  GripHorizontal,
  MapPin,
  Plus,
  RotateCcw,
  Shuffle,
} from "lucide-react";
import {
  BONUS_STICKERS,
  HERO_STICKERS,
  PROFILE,
  type StickerItem,
} from "@/data/portfolio";
import {
  BrutalBadge,
  BrutalButton,
  BrutalWindow,
  GithubIcon,
  LinkedinIcon,
} from "@/ui/brutalist-primitives";
import { KineticText, MagneticWrapper, ScrambleText } from "@/motion/wrappers";
import { playSfx } from "@/lib/brutalSfx";

interface HeroPlaygroundProps {
  publicRepoCount: number;
  syncedLive: boolean;
}

export function HeroPlayground({
  publicRepoCount,
  syncedLive,
}: HeroPlaygroundProps) {
  const playgroundRef = useRef<HTMLDivElement>(null);
  const [canDragStickers, setCanDragStickers] = useState(false);
  const [stickers, setStickers] = useState<StickerItem[]>(HERO_STICKERS);
  const [bonusIndex, setBonusIndex] = useState(0);
  const [stickerResetKey, setStickerResetKey] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [wibTime, setWibTime] = useState<string>("--:--:-- WIB");

  // Gate sticker dragging to desktop fine pointers so mobile touch scroll is never blocked
  useEffect(() => {
    const checkViewportAndPointer = () => {
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const desktopWidth = window.innerWidth >= 1024;
      setCanDragStickers(finePointer && desktopWidth);
    };

    checkViewportAndPointer();
    window.addEventListener("resize", checkViewportAndPointer, { passive: true });
    return () => window.removeEventListener("resize", checkViewportAndPointer);
  }, []);

  // Safe client-only live WIB (Asia/Jakarta) clock to avoid SSR hydration mismatch
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: PROFILE.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const tick = () => {
      setWibTime(`${formatter.format(new Date())} WIB`);
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSpawnSticker = () => {
    if (bonusIndex >= BONUS_STICKERS.length) return;
    playSfx("pop");
    const nextSticker = BONUS_STICKERS[bonusIndex];
    setStickers((prev) => [...prev, nextSticker]);
    setBonusIndex((i) => i + 1);
  };

  const handleShuffleStickers = () => {
    playSfx("flip");
    setShuffleSeed((s) => s + 1);
    setStickers((prev) => {
      const copy = [...prev];
      const first = copy.shift();
      if (first) copy.push(first);
      return copy;
    });
  };

  const handleResetStickers = () => {
    playSfx("click");
    setStickers(HERO_STICKERS);
    setBonusIndex(0);
    setShuffleSeed(0);
    setStickerResetKey((c) => c + 1);
  };

  return (
    <section
      id="top"
      className="relative px-4 sm:px-6 pt-8 pb-10 sm:pt-11 sm:pb-12 overflow-x-clip"
    >
      {/* Playground Bounds Container: stickers start neatly in dock below and can be tossed anywhere here */}
      <div ref={playgroundRef} className="relative max-w-6xl mx-auto">
        {/* Main Clean 12-Column Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          {/* Left Column: Headline + Positioning + CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <BrutalBadge tone="lime" size="sm" flat>
                UNDIP INFORMATICS
              </BrutalBadge>
              <BrutalBadge tone="paper" size="sm" flat>
                <span className="inline-block w-2 h-2 rounded-full bg-[#111111]" />
                <span>
                  GITHUB @ZELPHYX • {publicRepoCount} REPOS{syncedLive ? " (LIVE)" : ""}
                </span>
              </BrutalBadge>
            </div>

            {/* Single Semantic H1 with Immediate Kinetic Spring Entrance */}
            <h1
              id="main-content"
              tabIndex={-1}
              className="font-display font-bold uppercase text-[#111111] tracking-[-0.04em] leading-[1.01] text-[clamp(2.5rem,5.4vw,4.65rem)] outline-none"
            >
              <span className="block">
                <KineticText text="ILHAMI RIZQY" immediate />
              </span>
              <span className="inline-block bg-[var(--accent-primary)] px-3 py-0.5 border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] my-2">
                <KineticText text="FULLSTACK & AI" delayOffset={0.1} immediate />
              </span>
              <span className="block">
                <KineticText text="SYSTEMS BUILDER." delayOffset={0.18} immediate />
              </span>
            </h1>

            <div className="space-y-2 max-w-xl">
              <p className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-[#111111]">
                {PROFILE.fullName}
              </p>
              <p className="text-base sm:text-[17px] text-[#111111]/80 leading-relaxed">
                {PROFILE.heroPitch}
              </p>
            </div>

            {/* Clean Magnetic CTA Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticWrapper>
                <BrutalButton
                  href="#projects"
                  tone="primary"
                  size="md"
                  cursorLabel="VIEW"
                  onClick={() => playSfx("click")}
                >
                  <ScrambleText text="Explore GitHub Work" />
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </BrutalButton>
              </MagneticWrapper>

              <MagneticWrapper>
                <BrutalButton
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="white"
                  size="md"
                  cursorLabel="CLICK"
                  onClick={() => playSfx("click")}
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </BrutalButton>
              </MagneticWrapper>

              <div className="flex items-center gap-2">
                <MagneticWrapper strength={0.25}>
                  <BrutalButton
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tone="paper"
                    size="md"
                    aria-label="GitHub profile (zelphyx)"
                    className="!px-3"
                    onClick={() => playSfx("click")}
                  >
                    <GithubIcon className="w-4 h-4" />
                  </BrutalButton>
                </MagneticWrapper>
                <MagneticWrapper strength={0.25}>
                  <BrutalButton
                    href="https://linkedin.com/in/ilhamirizqy"
                    target="_blank"
                    rel="noopener noreferrer"
                    tone="sky"
                    size="md"
                    aria-label="LinkedIn profile (Ilhami Rizqy)"
                    className="!px-3"
                    onClick={() => playSfx("click")}
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </BrutalButton>
                </MagneticWrapper>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Retro OS Status Window */}
          <div className="lg:col-span-5">
            <BrutalWindow
              title="STATUS_MONITOR.EXE"
              headerTone="ink"
              bodyTone="white"
              rightSlot={
                <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#C6F91F] text-[#111111]">
                  ONLINE
                </span>
              }
              bodyClassName="p-5 space-y-4"
            >
              {/* Availability Strip */}
              <div className="bg-[#C6F91F] border-2 border-[#111111] px-3.5 py-2.5 flex items-center gap-3">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#111111] opacity-45" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#111111]" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#111111]/70">
                    STATUS
                  </p>
                  <p className="font-mono text-xs font-bold uppercase text-[#111111] truncate">
                    {PROFILE.availability}
                  </p>
                </div>
              </div>

              {/* Live WIB Clock */}
              <div className="bg-[#111111] text-[#FFFDF5] p-4 border-2 border-[#111111]">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#FFFDF5]/65 uppercase mb-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FFD600]" aria-hidden="true" />
                    LOCAL TIME (WIB / UTC+7)
                  </span>
                  <span className="text-[#C6F91F]">SYNCED</span>
                </div>
                <p className="font-mono text-2xl sm:text-[28px] font-bold tracking-wider tabular-nums text-[#FFD600] leading-tight">
                  {wibTime}
                </p>
              </div>

              {/* Compact 2-Column Metadata */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-3 bg-[#FFFDF5] border-2 border-[#111111]">
                  <dt className="inline-flex items-center gap-1 text-[10px] uppercase text-[#111111]/60 font-bold">
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    CAMPUS
                  </dt>
                  <dd className="font-bold text-[#111111] mt-1 leading-snug">
                    Informatics, UNDIP
                  </dd>
                </div>

                <div className="p-3 bg-[#FFFDF5] border-2 border-[#111111]">
                  <dt className="inline-flex items-center gap-1 text-[10px] uppercase text-[#111111]/60 font-bold">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    BASE
                  </dt>
                  <dd className="font-bold text-[#111111] mt-1 leading-snug">
                    {PROFILE.location}
                  </dd>
                </div>
              </dl>

              {/* Core Stack Tags */}
              <div className="flex flex-wrap gap-1.5">
                {["NestJS", "Next.js", "Prisma", "PostgreSQL", "BullMQ", "Python AI"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-[#FFFDF5] border-2 border-[#111111] font-mono text-[11px] font-bold"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </BrutalWindow>
          </div>
        </div>

        {/* Interactive Sticker Playground Dock with Spawn / Shuffle / Reset Controls */}
        <div className="mt-8 border-2 border-dashed border-[#111111]/45 bg-white/80 px-4 sm:px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#111111]/75">
              <GripHorizontal className="w-4 h-4" aria-hidden="true" />
              {canDragStickers
                ? "PLAYGROUND DOCK — DRAG & TOSS STICKERS ANYWHERE ABOVE ↑"
                : "TAP STICKERS TO BOUNCE • SPAWN MORE BELOW"}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {bonusIndex < BONUS_STICKERS.length && (
                <button
                  type="button"
                  onClick={handleSpawnSticker}
                  data-cursor="CLICK"
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#C6F91F] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-[translate,box-shadow] font-mono text-[10px] font-bold uppercase cursor-pointer"
                >
                  <Plus className="w-3 h-3" aria-hidden="true" />
                  <span>Spawn Sticker ({BONUS_STICKERS.length - bonusIndex})</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleShuffleStickers}
                data-cursor="CLICK"
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FFD600] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-[translate,box-shadow] font-mono text-[10px] font-bold uppercase cursor-pointer"
              >
                <Shuffle className="w-3 h-3" aria-hidden="true" />
                <span>Shuffle</span>
              </button>

              <button
                type="button"
                onClick={handleResetStickers}
                data-cursor="CLICK"
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FFFDF5] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-[translate,box-shadow] font-mono text-[10px] font-bold uppercase cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div
            key={stickerResetKey}
            className="flex flex-wrap items-center gap-2.5 sm:gap-3 touch-pan-y"
          >
            {stickers.map((sticker, idx) => {
              const dynamicRotate =
                shuffleSeed % 2 === 1 ? -sticker.rotate : sticker.rotate;
              return canDragStickers ? (
                <motion.div
                  key={sticker.id}
                  layout="position"
                  drag
                  dragConstraints={playgroundRef}
                  dragElastic={0.16}
                  dragMomentum
                  dragTransition={{ bounceStiffness: 360, bounceDamping: 22 }}
                  onDragStart={() => playSfx("click")}
                  onDragEnd={() => playSfx("pop")}
                  initial={{ opacity: 0, scale: 0.7, rotate: dynamicRotate * 1.4 }}
                  animate={{ opacity: 1, scale: 1, rotate: dynamicRotate }}
                  transition={{
                    type: "spring",
                    stiffness: 340,
                    damping: 20,
                    delay: idx < 5 ? 0.08 + idx * 0.04 : 0,
                  }}
                  whileHover={{ scale: 1.07, rotate: 0 }}
                  whileDrag={{ scale: 1.12, rotate: 0, zIndex: 40 }}
                  data-cursor="DRAG"
                  style={{ backgroundColor: sticker.bg }}
                  className="relative z-20 cursor-grab active:cursor-grabbing select-none px-3.5 py-1.5 border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#111111]"
                >
                  {sticker.label}
                </motion.div>
              ) : (
                <motion.button
                  key={sticker.id}
                  type="button"
                  onClick={() => playSfx("pop")}
                  whileTap={{ scale: 0.9, rotate: 0 }}
                  animate={{ rotate: dynamicRotate * 0.5 }}
                  style={{ backgroundColor: sticker.bg }}
                  className="inline-block select-none px-3 py-1.5 border-2 border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111] cursor-pointer"
                >
                  {sticker.label}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
