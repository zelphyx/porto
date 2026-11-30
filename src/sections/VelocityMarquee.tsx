"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { MARQUEE_BOTTOM, MARQUEE_TOP } from "@/data/portfolio";
import { playSfx } from "@/lib/brutalSfx";

function wrapRange(min: number, max: number, v: number): number {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

interface TickerTrackProps {
  items: string[];
  baseVelocity: number;
  isInView: boolean;
  isPaused: boolean;
  tone: "ink" | "accent";
  tiltClass: string;
}

function TickerTrack({
  items,
  baseVelocity,
  isInView,
  isPaused,
  tone,
  tiltClass,
}: TickerTrackProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 360,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.6], {
    clamp: false,
  });
  const prefersReducedMotion = useReducedMotion();

  const directionRef = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (!isInView || isPaused || prefersReducedMotion) return;

    const safeDelta = Math.min(delta, 50);
    let moveBy = directionRef.current * baseVelocity * (safeDelta / 1000);

    const vf = velocityFactor.get();
    if (vf < 0) {
      directionRef.current = -1;
    } else if (vf > 0) {
      directionRef.current = 1;
    }

    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 4.2);
    baseX.set(wrapRange(-50, 0, baseX.get() + moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const repeated = [...items, ...items, ...items, ...items];

  const surfaceClass =
    tone === "ink"
      ? "bg-[#111111] text-[#FFFDF5] border-y-[3px] border-[#111111]"
      : "bg-[var(--accent-primary)] text-[#111111] border-y-[3px] border-[#111111]";

  const separatorClass =
    tone === "ink"
      ? "bg-[#C6F91F] text-[#111111]"
      : "bg-[#111111] text-[#FFFDF5]";

  return (
    <div
      className={`w-[104%] -ml-[2%] overflow-hidden py-2.5 select-none ${surfaceClass} ${tiltClass}`}
    >
      <motion.div
        style={{ x }}
        className="flex items-center whitespace-nowrap w-max will-change-transform"
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center">
            <span className="font-display font-bold text-base sm:text-xl uppercase tracking-tight px-5">
              {item}
            </span>
            <span
              aria-hidden="true"
              className={`font-mono text-[10px] font-bold px-1.5 py-0.5 border-2 border-[#111111] ${separatorClass}`}
            >
              ✦
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function VelocityMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "120px 0px" });
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      ref={sectionRef}
      aria-label="Core technology stack ticker"
      className="relative py-6 sm:py-8 overflow-x-clip"
    >
      <div className="flex flex-col gap-7 sm:gap-9">
        <TickerTrack
          items={MARQUEE_TOP}
          baseVelocity={-3.2}
          isInView={isInView}
          isPaused={isPaused}
          tone="ink"
          tiltClass="-rotate-[0.9deg]"
        />
        <TickerTrack
          items={MARQUEE_BOTTOM}
          baseVelocity={2.9}
          isInView={isInView}
          isPaused={isPaused}
          tone="accent"
          tiltClass="rotate-[0.9deg]"
        />
      </div>

      {/* WCAG 2.2.2 Accessible Pause / Play Control */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => {
            playSfx("click");
            setIsPaused((prev) => !prev);
          }}
          data-cursor="CLICK"
          className="coarse-hit-target inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFFDF5] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-[translate,box-shadow] font-mono text-[11px] font-bold uppercase cursor-pointer"
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>Play Ticker</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>Pause Ticker</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
