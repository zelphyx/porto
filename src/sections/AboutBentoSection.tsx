"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Database,
  Layers,
  RefreshCw,
  Terminal as TerminalIcon,
  Workflow,
} from "lucide-react";
import {
  ARCHITECTURE_LAYERS,
  FLIP_STATS,
  TERMINAL_COMMANDS,
  type AccentKey,
  type FlipStatItem,
  type TerminalCommandKey,
} from "@/data/portfolio";
import { BrutalBadge, BrutalWindow } from "@/ui/brutalist-primitives";
import { TiltCardWrapper, useAccentTheme } from "@/motion/wrappers";
import { playSfx } from "@/lib/brutalSfx";

const COMMAND_KEYS: TerminalCommandKey[] = [
  "whoami",
  "stack",
  "github",
  "certs",
  "contact",
];

const LAYER_ICONS = {
  api: Layers,
  data: Database,
  ai: Cpu,
} as const;

interface TerminalOutputState {
  prompt: string;
  lines: string[];
}

function MiniTerminalWindow({ publicRepoCount }: { publicRepoCount: number }) {
  const { setAccent } = useAccentTheme();
  const [selectedChip, setSelectedChip] = useState<TerminalCommandKey | "">("whoami");
  const [output, setOutput] = useState<TerminalOutputState>({
    prompt: TERMINAL_COMMANDS.whoami.prompt,
    lines: TERMINAL_COMMANDS.whoami.lines,
  });
  const [visibleChars, setVisibleChars] = useState<number>(9999);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const prefersReducedMotion = useReducedMotion();

  const fullOutput = output.lines.join("\n");

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleChars(fullOutput.length);
      return;
    }

    setVisibleChars(0);
    let current = 0;
    const step = Math.max(4, Math.ceil(fullOutput.length / 22));
    const interval = window.setInterval(() => {
      current += step;
      if (current >= fullOutput.length) {
        setVisibleChars(fullOutput.length);
        window.clearInterval(interval);
      } else {
        setVisibleChars(current);
      }
    }, 16);

    return () => window.clearInterval(interval);
  }, [output, fullOutput, prefersReducedMotion]);

  const executeCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    playSfx("blip");
    const lower = trimmed.toLowerCase();
    const [cmd, arg] = lower.split(/\s+/);

    setHistory((prev) => [trimmed, ...prev.slice(0, 14)]);
    setHistoryIdx(-1);

    if (cmd in TERMINAL_COMMANDS) {
      const key = cmd as TerminalCommandKey;
      setSelectedChip(key);
      setOutput({
        prompt: TERMINAL_COMMANDS[key].prompt,
        lines: TERMINAL_COMMANDS[key].lines,
      });
      return;
    }

    setSelectedChip("");

    if (cmd === "help" || cmd === "ls") {
      setOutput({
        prompt: `ilhami@undip-dev:~$ ${trimmed}`,
        lines: [
          "Available commands:",
          "  whoami | stack | github | certs | contact",
          "  theme <yellow|lime|violet>  — switch live accent theme",
          "  coffee                      — check caffeine telemetry",
          "  clear                       — reset console output",
        ],
      });
      return;
    }

    if (cmd === "theme") {
      const valid: AccentKey[] = ["yellow", "lime", "violet"];
      if (arg && valid.includes(arg as AccentKey)) {
        setAccent(arg as AccentKey);
        playSfx("pop");
        setOutput({
          prompt: `ilhami@undip-dev:~$ ${trimmed}`,
          lines: [
            `✓ Switched CSS variable --accent-primary -> ${arg.toUpperCase()}`,
            "> Instant zero-reload theme update applied across the site.",
          ],
        });
      } else {
        setOutput({
          prompt: `ilhami@undip-dev:~$ ${trimmed}`,
          lines: [
            "Usage: theme <yellow | lime | violet>",
            "Example: theme lime",
          ],
        });
      }
      return;
    }

    if (cmd === "coffee") {
      setOutput({
        prompt: `ilhami@undip-dev:~$ ${trimmed}`,
        lines: [
          "☕ Espresso Level: 94% [█████████░]",
          `🐙 GitHub Sync   : ${publicRepoCount} public repos active on @zelphyx`,
          "⚡ Status        : Ready to ship NestJS & RAG architectures.",
        ],
      });
      return;
    }

    if (cmd === "clear") {
      setOutput({
        prompt: "ilhami@undip-dev:~$ clear",
        lines: ["Console cleared. Type `help` or click any preset chip above."],
      });
      return;
    }

    setOutput({
      prompt: `ilhami@undip-dev:~$ ${trimmed}`,
      lines: [
        `zsh: command not found: ${cmd}`,
        "Try `help`, `whoami`, `github`, `stack`, `theme lime`, or `coffee`.",
      ],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    executeCommand(inputVal);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" && history.length > 0) {
      e.preventDefault();
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setInputVal(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInputVal("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[nextIdx]);
      }
    }
  };

  return (
    <BrutalWindow
      title="TERMINAL.SH — interactive zsh"
      headerTone="yellow"
      bodyTone="ink"
      className="h-full"
      rightSlot={
        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#111111] text-[#FFD600]">
          TYPE OR CLICK
        </span>
      }
      bodyClassName="p-5 flex flex-col gap-4"
    >
      {/* Preset Command Chips */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Terminal preset commands"
      >
        {COMMAND_KEYS.map((cmdKey) => {
          const isSelected = selectedChip === cmdKey;
          return (
            <button
              key={cmdKey}
              type="button"
              onClick={() => executeCommand(cmdKey)}
              data-cursor="CLICK"
              aria-pressed={isSelected}
              className={`coarse-hit-target px-3 py-1.5 font-mono text-xs font-bold uppercase border-2 transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#C6F91F] text-[#111111] border-[#C6F91F]"
                  : "bg-[#1a1a1a] text-[#FFFDF5] border-[#FFFDF5]/35 hover:border-[#FFD600] hover:text-[#FFD600]"
              }`}
            >
              $ {cmdKey}
            </button>
          );
        })}
      </div>

      {/* Console Output + Live Typeable Prompt */}
      <div className="flex-1 bg-[#0a0a0a] border-2 border-[#FFFDF5]/20 p-4 min-h-[215px] flex flex-col justify-between gap-4">
        <div>
          <p className="font-mono text-xs sm:text-sm font-bold text-[#38BDF8] mb-2.5">
            {output.prompt}
          </p>
          <pre
            aria-live="polite"
            className="font-mono text-xs sm:text-[13px] leading-relaxed text-[#C6F91F] whitespace-pre-wrap break-words"
          >
            <code>{fullOutput.slice(0, visibleChars)}</code>
          </pre>
        </div>

        {/* Interactive CLI Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 pt-3 border-t border-[#FFFDF5]/20"
        >
          <label
            htmlFor="brutal-terminal-input"
            className="font-mono text-xs font-bold text-[#FFD600] shrink-0"
          >
            $
          </label>
          <input
            id="brutal-terminal-input"
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help', 'theme lime', 'github', or 'coffee'..."
            aria-label="Run interactive terminal command"
            className="w-full bg-transparent text-[#FFFDF5] placeholder:text-[#FFFDF5]/40 font-mono text-xs sm:text-[13px] outline-none"
          />
          <button
            type="submit"
            data-cursor="CLICK"
            className="px-2.5 py-1 bg-[#FFD600] text-[#111111] font-mono text-[10px] font-bold uppercase cursor-pointer shrink-0 hover:bg-[#C6F91F] transition-colors"
          >
            RUN ⏎
          </button>
        </form>
      </div>
    </BrutalWindow>
  );
}

function InteractiveArchitectureCard() {
  const [activeLayerId, setActiveLayerId] = useState<string>(
    ARCHITECTURE_LAYERS[0].id
  );
  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === activeLayerId) ??
    ARCHITECTURE_LAYERS[0];

  return (
    <TiltCardWrapper className="h-full">
      <BrutalWindow
        title="ARCHITECTURE.SYS"
        headerTone="sky"
        bodyTone="white"
        className="h-full"
        rightSlot={
          <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#FFFDF5] border border-[#111111]">
            3D TILT • CLICK LAYER
          </span>
        }
        bodyClassName="p-5 flex flex-col justify-between gap-4"
      >
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight mb-1.5">
            Backend Discipline Meets Applied AI
          </h3>
          <p className="text-sm text-[#111111]/80 leading-relaxed">
            Informatics undergraduate at{" "}
            <strong className="font-bold underline decoration-2 decoration-[#FF5E5B]">
              Universitas Diponegoro (UNDIP)
            </strong>{" "}
            building modular APIs, data pipelines, and grounded AI services.
          </p>
        </div>

        {/* Clickable Interactive Architecture Layers */}
        <div className="space-y-2" role="group" aria-label="Inspect architecture layer">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const Icon = LAYER_ICONS[layer.id as keyof typeof LAYER_ICONS] ?? Layers;
            const isSelected = layer.id === activeLayerId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  playSfx("click");
                  setActiveLayerId(layer.id);
                }}
                data-cursor="CLICK"
                aria-pressed={isSelected}
                className={`w-full text-left flex items-center gap-3 p-2.5 border-2 border-[#111111] transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[var(--accent-primary)] shadow-[3px_3px_0px_#111111]"
                    : "bg-[#FFFDF5] hover:bg-white"
                }`}
              >
                <span
                  style={{ backgroundColor: layer.badgeBg }}
                  className="w-8 h-8 border-2 border-[#111111] flex items-center justify-center shrink-0"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs font-bold uppercase text-[#111111]">
                    {layer.title}
                  </p>
                  <p className="font-mono text-[11px] text-[#111111]/70 truncate">
                    {layer.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase shrink-0">
                  {isSelected ? "●" : "→"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Swappable Code Snippet Preview */}
        <div className="bg-[#111111] text-[#FFFDF5] border-2 border-[#111111] p-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#FFD600] uppercase mb-1.5">
            <span className="inline-flex items-center gap-1">
              <Workflow className="w-3 h-3" aria-hidden="true" />
              {activeLayer.snippetTitle}
            </span>
            <span className="text-[#C6F91F]">ACTIVE LAYER</span>
          </div>
          <pre className="font-mono text-[11px] leading-relaxed text-[#FFFDF5]/90 overflow-x-auto">
            <code>{activeLayer.snippet}</code>
          </pre>
        </div>
      </BrutalWindow>
    </TiltCardWrapper>
  );
}

function FlippableStatCard({
  stat,
  metricOverride,
}: {
  stat: FlipStatItem;
  metricOverride?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1000 h-full">
      <button
        type="button"
        onClick={() => {
          playSfx("flip");
          setFlipped((prev) => !prev);
        }}
        data-cursor="CLICK"
        aria-pressed={flipped}
        aria-label={`${stat.label}: ${metricOverride ?? stat.metric}. Activate to flip card details.`}
        className="w-full h-full text-left cursor-pointer block focus-visible:outline-3 focus-visible:outline-[#111111]"
      >
        {/* CSS Grid col-start-1 row-start-1 ensures front & back share identical height without clipping */}
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          className="grid grid-cols-1 h-full preserve-3d"
        >
          {/* Front Face */}
          <div
            style={{ backgroundColor: stat.accentBg }}
            className="col-start-1 row-start-1 backface-hidden border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#FFFDF5] border-2 border-[#111111]">
                {stat.badge}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase bg-[#111111] text-[#FFFDF5] px-2 py-0.5">
                <RefreshCw className="w-3 h-3" aria-hidden="true" />
                FLIP
              </span>
            </div>

            <div className="py-1">
              <span className="block font-display font-bold text-5xl tracking-[-0.04em] leading-none text-[#111111]">
                {metricOverride ?? stat.metric}
              </span>
              <span className="block font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#111111] mt-2">
                {stat.label}
              </span>
            </div>

            <span className="font-mono text-[11px] font-bold text-[#111111]/75 underline decoration-2 underline-offset-4">
              Click to flip details →
            </span>
          </div>

          {/* Back Face */}
          <div className="col-start-1 row-start-1 backface-hidden flip-back-face bg-[#FFFDF5] border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] p-5 sm:p-6 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2 border-b-2 border-[#111111] pb-2">
              <span className="font-mono text-[11px] font-bold uppercase text-[#111111]">
                {stat.backTitle}
              </span>
              <span
                style={{ backgroundColor: stat.accentBg }}
                className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 border-2 border-[#111111] shrink-0"
              >
                BACK ↺
              </span>
            </div>

            <ul className="space-y-2">
              {stat.backItems.map((item) => (
                <li
                  key={item}
                  className="font-sans text-xs sm:text-[13px] font-semibold text-[#111111] leading-snug flex items-start gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-1.5 bg-[#111111] mt-1.5 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <span className="font-mono text-[10px] font-bold uppercase text-[#111111]/55">
              Click to return
            </span>
          </div>
        </motion.div>
      </button>
    </div>
  );
}

export function AboutBentoSection({
  publicRepoCount,
}: {
  publicRepoCount: number;
}) {
  return (
    <section
      id="about"
      className="px-4 sm:px-6 py-12 sm:py-16 border-t-[3px] border-[#111111] bg-[#F7F3E3]/70"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <BrutalBadge tone="violet" size="sm" flat className="mb-3">
              <TerminalIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>01 // ABOUT &amp; RETRO OS BENTO</span>
            </BrutalBadge>
            <h2 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-[-0.03em] leading-[1.02]">
              ENGINEERED FROM THE{" "}
              <span className="bg-[#C6F91F] px-2 border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] inline-block">
                SCHEMA UP.
              </span>
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-[13px] max-w-sm text-[#111111]/75 border-l-[3px] border-[#111111] pl-3.5">
            Type real commands in the console (try <code className="font-bold">theme lime</code>), click layers to inspect code, or flip any stat tile.
          </p>
        </div>

        {/* Top Asymmetric Bento Row (No opacity-0 wrapper that hides sections!) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <MiniTerminalWindow publicRepoCount={publicRepoCount} />
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <InteractiveArchitectureCard />
          </div>
        </div>

        {/* Bottom Row: 3 Auto-Sized Flippable Stat Cards (Unflattened 3D Context) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {FLIP_STATS.map((stat) => (
            <div key={stat.id} className="h-full">
              <FlippableStatCard
                stat={stat}
                metricOverride={
                  stat.id === "repos" ? `${publicRepoCount}+` : undefined
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
