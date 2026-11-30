"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Check, Copy, FileText, Mail, Stamp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import {
  BrutalButton,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/ui/brutalist-primitives";
import { KineticText, MagneticWrapper } from "@/motion/wrappers";
import { playSfx } from "@/lib/brutalSfx";

interface ConfettiSpec {
  id: number;
  tx: string;
  ty: string;
  rot: string;
  bg: string;
  shape: "square" | "pill" | "diamond";
}

const CONFETTI_PARTICLES: ConfettiSpec[] = [
  { id: 1, tx: "-120px", ty: "-95px", rot: "-140deg", bg: "#C6F91F", shape: "square" },
  { id: 2, tx: "-85px", ty: "-130px", rot: "110deg", bg: "#FFD600", shape: "diamond" },
  { id: 3, tx: "-40px", ty: "-145px", rot: "-85deg", bg: "#FF5E5B", shape: "pill" },
  { id: 4, tx: "10px", ty: "-150px", rot: "145deg", bg: "#38BDF8", shape: "square" },
  { id: 5, tx: "55px", ty: "-138px", rot: "-120deg", bg: "#C084FC", shape: "diamond" },
  { id: 6, tx: "98px", ty: "-115px", rot: "95deg", bg: "#C6F91F", shape: "pill" },
  { id: 7, tx: "132px", ty: "-80px", rot: "160deg", bg: "#FF5E5B", shape: "square" },
  { id: 8, tx: "-142px", ty: "-45px", rot: "-165deg", bg: "#38BDF8", shape: "diamond" },
  { id: 9, tx: "148px", ty: "-32px", rot: "125deg", bg: "#FFD600", shape: "square" },
  { id: 10, tx: "-110px", ty: "24px", rot: "-95deg", bg: "#C084FC", shape: "pill" },
  { id: 11, tx: "116px", ty: "28px", rot: "105deg", bg: "#C6F91F", shape: "diamond" },
  { id: 12, tx: "-68px", ty: "-72px", rot: "75deg", bg: "#FFFDF5", shape: "square" },
  { id: 13, tx: "72px", ty: "-68px", rot: "-70deg", bg: "#FFFDF5", shape: "pill" },
  { id: 14, tx: "-22px", ty: "-98px", rot: "130deg", bg: "#FFD600", shape: "diamond" },
  { id: 15, tx: "32px", ty: "-92px", rot: "-135deg", bg: "#FF5E5B", shape: "square" },
  { id: 16, tx: "0px", ty: "-122px", rot: "90deg", bg: "#38BDF8", shape: "pill" },
];

export function InteractiveFooter() {
  const [copied, setCopied] = useState(false);
  const [burstKey, setBurstKey] = useState<number>(0);
  const [stampCount, setStampCount] = useState<number>(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    playSfx("stamp");
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    setBurstKey((prev) => prev + 1);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2800);
  };

  const handleStampClick = () => {
    playSfx("stamp");
    setStampCount((c) => c + 1);
  };

  return (
    <footer
      id="contact"
      className="relative bg-[var(--accent-primary)] text-[#111111] border-t-[4px] border-[#111111] overflow-hidden"
    >
      {/* Subtle dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(#111111 1.4px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10 sm:pt-20 sm:pb-12">
        {/* Eyebrow Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] px-3 py-1 bg-[#111111] text-[#FFFDF5]">
            04 // LET&apos;S COLLABORATE
          </span>
          <span className="font-mono text-xs font-bold uppercase px-3 py-1 bg-[#FFFDF5] border-2 border-[#111111]">
            SEMARANG • JEPARA • REMOTE
          </span>
        </div>

        {/* Giant Kinetic CTA Headline + Playful Rubber Stamp Area */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.95] text-[clamp(2.35rem,6.2vw,5.1rem)] max-w-4xl">
            <KineticText text="LET'S BUILD SYSTEMS THAT HIT HARD." />
          </h2>

          {/* Playful Rubber Stamp Widget */}
          <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
            <button
              type="button"
              onClick={handleStampClick}
              data-cursor="CLICK"
              className="coarse-hit-target inline-flex items-center gap-2 px-4 py-2 bg-[#FFFDF5] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0px_#111111] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-[translate,box-shadow] font-mono text-xs font-bold uppercase cursor-pointer"
            >
              <Stamp className="w-4 h-4" aria-hidden="true" />
              <span>{stampCount > 0 ? `Stamped ×${stampCount}` : "Drop a Hi Stamp"}</span>
            </button>

            <AnimatePresence mode="popLayout">
              {stampCount > 0 && (
                <motion.div
                  key={stampCount}
                  initial={{ scale: 1.7, rotate: -14, opacity: 0 }}
                  animate={{ scale: 1, rotate: -4, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 520, damping: 20 }}
                  className="bg-[#FF5E5B] text-[#111111] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em]"
                >
                  ★ SHIP APPROVED #{stampCount} ★
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Clean Two-Tier CTA & Social Bar */}
        <div className="space-y-5 pb-10 border-b-[3px] border-[#111111]">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="coarse-hit-target relative z-10 inline-flex items-center gap-3 px-6 py-4 bg-[#FFFDF5] text-[#111111] border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[2px_2px_0px_#111111] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-[translate,box-shadow] duration-150 font-mono text-sm sm:text-base font-bold cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-[#111111]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-5 h-5 text-[#111111]" aria-hidden="true" />
                  )}
                  <span>{PROFILE.email}</span>
                </button>
              </MagneticWrapper>

              {/* Short-lived 16-particle CSS/DOM Confetti Burst */}
              {burstKey > 0 && (
                <div
                  key={burstKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  {CONFETTI_PARTICLES.map((p) => (
                    <span
                      key={p.id}
                      style={
                        {
                          "--tx": p.tx,
                          "--ty": p.ty,
                          "--rot": p.rot,
                          backgroundColor: p.bg,
                        } as React.CSSProperties
                      }
                      className={`brutal-confetti-piece absolute border-2 border-[#111111] ${
                        p.shape === "square"
                          ? "w-3 h-3"
                          : p.shape === "pill"
                            ? "w-4 h-2"
                            : "w-3 h-3 rotate-45"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <BrutalButton
              href={`mailto:${PROFILE.email}`}
              tone="ink"
              size="lg"
              cursorLabel="CLICK"
              onClick={() => playSfx("click")}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send Email</span>
            </BrutalButton>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <BrutalButton
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="paper"
              size="sm"
              onClick={() => playSfx("click")}
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </BrutalButton>
            <BrutalButton
              href="https://linkedin.com/in/ilhamirizqy"
              target="_blank"
              rel="noopener noreferrer"
              tone="sky"
              size="sm"
              onClick={() => playSfx("click")}
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </BrutalButton>
            <BrutalButton
              href="https://instagram.com/rzq_19_"
              target="_blank"
              rel="noopener noreferrer"
              tone="coral"
              size="sm"
              onClick={() => playSfx("click")}
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram</span>
            </BrutalButton>
            <BrutalButton
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="lime"
              size="sm"
              onClick={() => playSfx("click")}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Resume PDF</span>
            </BrutalButton>
          </div>
        </div>

        {/* Bottom Colophon + Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs font-bold uppercase">
          <div>
            <p>© {new Date().getFullYear()} {PROFILE.fullName}</p>
            <p className="text-[#111111]/70 text-[11px] mt-0.5">
              NEXT.JS • TYPESCRIPT • TAILWIND • FRAMER MOTION • GITHUB SYNC
            </p>
          </div>

          <a
            href="#top"
            data-cursor="CLICK"
            onClick={() => playSfx("click")}
            className="coarse-hit-target inline-flex items-center gap-2 px-4 py-2 bg-[#111111] text-[#FFFDF5] border-2 border-[#111111] shadow-[4px_4px_0px_#FFFDF5] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-[translate,box-shadow]"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Accessible Live Region + Brutalist Stamp Toast Notification */}
      <div aria-live="polite" className="fixed bottom-6 right-6 z-50 pointer-events-none">
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -8, y: 20 }}
              animate={{ opacity: 1, scale: 1, rotate: -2, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 12 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              className="bg-[#C6F91F] text-[#111111] border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] px-5 py-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.08em] flex items-center gap-2.5"
            >
              <span className="w-6 h-6 bg-[#111111] text-[#C6F91F] flex items-center justify-center">
                ✓
              </span>
              <div>
                <p className="leading-none">STAMPED &amp; COPIED!</p>
                <p className="text-[10px] text-[#111111]/75 mt-1">{PROFILE.email}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
}
