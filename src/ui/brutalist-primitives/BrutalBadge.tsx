import React from "react";

export type BrutalTone =
  | "primary"
  | "paper"
  | "white"
  | "yellow"
  | "coral"
  | "sky"
  | "tangerine"
  | "sand"
  | "ink";

const TONE_CLASSES: Record<BrutalTone, string> = {
  primary: "bg-[var(--accent-primary)] text-[#111111]",
  paper: "bg-[#FFFDF5] text-[#111111]",
  white: "bg-white text-[#111111]",
  yellow: "bg-[#FFD600] text-[#111111]",
  coral: "bg-[#FF5E5B] text-[#111111]",
  sky: "bg-[#38BDF8] text-[#111111]",
  tangerine: "bg-[#FF8A3D] text-[#111111]",
  sand: "bg-[#E9DFC8] text-[#111111]",
  ink: "bg-[#111111] text-[#FFFDF5]",
};

export interface BrutalBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BrutalTone;
  size?: "sm" | "md";
  flat?: boolean;
}

export function BrutalBadge({
  tone = "paper",
  size = "sm",
  flat = false,
  className = "",
  children,
  ...rest
}: BrutalBadgeProps) {
  const sizeClass =
    size === "sm"
      ? "px-2.5 py-1 text-[11px] tracking-[0.08em]"
      : "px-3.5 py-1.5 text-xs tracking-[0.1em]";

  const shadowClass = flat ? "" : "shadow-[4px_4px_0px_#111111]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-semibold uppercase border-2 border-[#111111] select-none ${TONE_CLASSES[tone]} ${sizeClass} ${shadowClass} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
