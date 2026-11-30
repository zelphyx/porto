"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, Terminal, Volume2, VolumeX, X } from "lucide-react";
import { ACCENT_THEMES } from "@/data/portfolio";
import { useAccentTheme } from "@/motion/wrappers/MotionProvider";
import { ScrambleText } from "@/motion/wrappers";
import { isSfxEnabled, playSfx, setSfxEnabled } from "@/lib/brutalSfx";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export function NavbarChrome() {
  const { accent, cycleAccent } = useAccentTheme();
  const gaugeFillRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(false);

  useEffect(() => {
    setSfxOn(isSfxEnabled());
  }, []);

  // Fallback for browsers without native CSS animation-timeline: scroll()
  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "scroll()");

    if (supportsScrollTimeline) return;

    const updateScrollGauge = () => {
      const el = gaugeFillRef.current;
      if (!el) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    updateScrollGauge();
    window.addEventListener("scroll", updateScrollGauge, { passive: true });
    window.addEventListener("resize", updateScrollGauge, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollGauge);
      window.removeEventListener("resize", updateScrollGauge);
    };
  }, []);

  const handleCycleTheme = () => {
    cycleAccent();
    playSfx("pop");
  };

  const handleToggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    setSfxEnabled(next);
  };

  const currentAccentObj =
    ACCENT_THEMES.find((t) => t.key === accent) ?? ACCENT_THEMES[0];

  return (
    <>
      {/* Chunky Retro Brutalist Top Scroll Progress Gauge */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-2.5 bg-[#FFFDF5] border-b-2 border-[#111111] overflow-hidden"
      >
        <div
          ref={gaugeFillRef}
          className="brutal-scroll-gauge-fill h-full w-full bg-[var(--accent-primary)]"
        />
        <div className="pointer-events-none absolute inset-0 grid grid-cols-10">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div key={idx} className="border-r border-[#111111]/30 h-full" />
          ))}
        </div>
      </div>

      {/* Full-Width Solid Sticky Brutalist Navbar */}
      <header className="sticky top-2.5 z-40 bg-[#FFFDF5] border-b-[3px] border-[#111111]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo with Hover Cipher Scramble */}
          <a
            href="#top"
            data-cursor="CLICK"
            onClick={() => playSfx("click")}
            className="inline-flex items-center gap-2.5 group shrink-0"
          >
            <span className="w-8 h-8 bg-[#111111] text-[var(--accent-primary)] border-2 border-[#111111] flex items-center justify-center transition-transform duration-150 group-hover:-rotate-6">
              <Terminal className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <ScrambleText
                text="ILHAMI.DEV"
                className="font-display font-bold text-base leading-none tracking-tight uppercase"
              />
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[#111111]/60 mt-0.5">
                @ZELPHYX • v3.0
              </span>
            </div>
          </a>

          {/* Primary Desktop Nav */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="CLICK"
                onClick={() => playSfx("click")}
                className="px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.06em] border-2 border-transparent hover:border-[#111111] hover:bg-[var(--accent-primary)] transition-colors duration-150"
              >
                <span className="text-[#111111]/45 mr-1">0{idx + 1}.</span>
                <ScrambleText text={item.label} />
              </a>
            ))}
          </nav>

          {/* Right Controls: Tactile SFX Switch + Accent Switcher + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleSfx}
              data-cursor="CLICK"
              aria-label={sfxOn ? "Turn mechanical sound effects off" : "Turn mechanical sound effects on"}
              aria-pressed={sfxOn}
              className={`coarse-hit-target inline-flex items-center gap-1.5 px-2.5 py-1.5 border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-[translate,box-shadow,background-color] duration-150 font-mono text-[11px] font-bold uppercase cursor-pointer ${
                sfxOn ? "bg-[#C6F91F] text-[#111111]" : "bg-white text-[#111111]/75"
              }`}
            >
              {sfxOn ? (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{sfxOn ? "SFX ON" : "SFX"}</span>
            </button>

            <button
              type="button"
              onClick={handleCycleTheme}
              data-cursor="CLICK"
              aria-label={`Cycle accent color theme, current is ${currentAccentObj.label}`}
              className="coarse-hit-target inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-[translate,box-shadow] duration-150 cursor-pointer"
            >
              <span className="flex items-center gap-1" aria-hidden="true">
                {ACCENT_THEMES.map((theme) => (
                  <span
                    key={theme.key}
                    style={{ backgroundColor: theme.hex }}
                    className={`w-3.5 h-3.5 border-[1.5px] border-[#111111] transition-transform ${
                      theme.key === accent ? "scale-110 ring-1 ring-[#111111]" : "opacity-55"
                    }`}
                  />
                ))}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                {currentAccentObj.label}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-primary-nav"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="coarse-hit-target md:hidden inline-flex items-center justify-center w-10 h-10 bg-[#FFFDF5] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <nav
            id="mobile-primary-nav"
            aria-label="Mobile Primary"
            className="md:hidden border-t-2 border-[#111111] bg-[#FFFDF5] px-4 py-3 flex flex-col gap-2"
          >
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  playSfx("click");
                  setMobileMenuOpen(false);
                }}
                className="coarse-hit-target flex items-center justify-between px-4 py-2.5 font-mono text-xs font-bold uppercase border-2 border-[#111111] bg-white active:bg-[var(--accent-primary)]"
              >
                <span>
                  0{idx + 1}. {item.label}
                </span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
