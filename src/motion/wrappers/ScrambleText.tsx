"use client";

import React, { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_";

interface ScrambleTextProps {
  text: string;
  className?: string;
}

// Zero React re-render hover cipher scramble effect (direct DOM textContent mutation via RAF)
export function ScrambleText({ text, className = "" }: ScrambleTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const triggerScramble = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const el = spanRef.current;
    if (!el) return;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    let frame = 0;
    const totalFrames = Math.max(12, text.length * 2);

    const step = () => {
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " " || i < revealCount) {
          out += ch;
        } else {
          out += GLYPHS[(i * 7 + frame * 3) % GLYPHS.length];
        }
      }
      el.textContent = out;
      frame += 1;

      if (frame <= totalFrames) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        el.textContent = text;
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  return (
    <span
      ref={spanRef}
      onPointerEnter={triggerScramble}
      className={className}
    >
      {text}
    </span>
  );
}
