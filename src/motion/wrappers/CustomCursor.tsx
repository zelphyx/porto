"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "IDLE" | "VIEW" | "DRAG" | "CLICK" | "COPY";

const MODE_COLORS: Record<CursorMode, string> = {
  IDLE: "var(--accent-primary)",
  CLICK: "#FFD600",
  VIEW: "#C6F91F",
  DRAG: "#38BDF8",
  COPY: "#FF5E5B",
};

const MODE_TEXT: Record<CursorMode, string> = {
  IDLE: "",
  CLICK: "CLICK ⏎",
  VIEW: "VIEW ↗",
  DRAG: "DRAG ✥",
  COPY: "COPY ⎘",
};

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const opacityMv = useMotionValue(0);
  const scaleMv = useMotionValue(0.85);

  const x = useSpring(rawX, { stiffness: 560, damping: 36, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 560, damping: 36, mass: 0.3 });
  const scale = useSpring(scaleMv, { stiffness: 460, damping: 26, mass: 0.3 });

  const pillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const currentModeRef = useRef<CursorMode>("IDLE");

  useEffect(() => {
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapability = () => {
      setEnabled(finePointerMq.matches && !reducedMotionMq.matches);
    };

    updateCapability();
    finePointerMq.addEventListener("change", updateCapability);
    reducedMotionMq.addEventListener("change", updateCapability);

    return () => {
      finePointerMq.removeEventListener("change", updateCapability);
      reducedMotionMq.removeEventListener("change", updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const applyMode = (nextMode: CursorMode) => {
      if (currentModeRef.current === nextMode) return;
      currentModeRef.current = nextMode;

      const pill = pillRef.current;
      const label = labelRef.current;
      if (!pill || !label) return;

      pill.style.backgroundColor = MODE_COLORS[nextMode];
      label.textContent = MODE_TEXT[nextMode];

      if (nextMode === "IDLE") {
        pill.dataset.expanded = "false";
        scaleMv.set(0.85);
      } else {
        pill.dataset.expanded = "true";
        scaleMv.set(1);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      rawX.set(e.clientX + 14);
      rawY.set(e.clientY + 14);
      if (opacityMv.get() === 0) {
        opacityMv.set(1);
      }
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const explicit = target.closest<HTMLElement>("[data-cursor]");
      if (explicit) {
        const val = explicit.dataset.cursor as CursorMode | undefined;
        if (val && val in MODE_TEXT) {
          applyMode(val);
          return;
        }
      }

      const interactive = target.closest("a, button, summary, [role='button']");
      if (interactive) {
        applyMode("CLICK");
      } else {
        applyMode("IDLE");
      }
    };

    const handlePointerDown = () => {
      scaleMv.set(0.9);
    };

    const handlePointerUp = () => {
      scaleMv.set(currentModeRef.current === "IDLE" ? 0.85 : 1);
    };

    const handlePointerLeaveWindow = () => {
      opacityMv.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerover", handlePointerOver, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeaveWindow);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeaveWindow);
    };
  }, [enabled, opacityMv, rawX, rawY, scaleMv]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[110] pointer-events-none select-none will-change-transform"
      style={{ x, y, opacity: opacityMv, scale }}
    >
      <div
        ref={pillRef}
        data-expanded="false"
        style={{ backgroundColor: "var(--accent-primary)" }}
        className="border-2 border-[#111111] shadow-[3px_3px_0px_#111111] text-[#111111] font-mono text-[10px] font-bold uppercase tracking-[0.1em] flex items-center justify-center transition-[padding] duration-100 data-[expanded=false]:w-3.5 data-[expanded=false]:h-3.5 data-[expanded=true]:px-2.5 data-[expanded=true]:py-1"
      >
        <span ref={labelRef} className="leading-none whitespace-nowrap" />
      </div>
    </motion.div>
  );
}
