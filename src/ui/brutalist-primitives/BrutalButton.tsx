import React from "react";
import type { BrutalTone } from "./BrutalBadge";

const BUTTON_TONES: Record<BrutalTone, string> = {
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

type ButtonSize = "sm" | "md" | "lg";

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs gap-1.5",
  md: "px-5 py-3 text-xs sm:text-sm gap-2",
  lg: "px-7 py-4 text-sm sm:text-base gap-2.5",
};

interface SharedProps {
  tone?: BrutalTone;
  size?: ButtonSize;
  cursorLabel?: "CLICK" | "VIEW" | "COPY" | "DRAG";
  className?: string;
  children: React.ReactNode;
}

type NativeButtonProps = SharedProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & {
    href?: undefined;
  };

type NativeAnchorProps = SharedProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & {
    href: string;
  };

export type BrutalButtonProps = NativeButtonProps | NativeAnchorProps;

export function BrutalButton(props: BrutalButtonProps) {
  const {
    tone = "primary",
    size = "md",
    cursorLabel = "CLICK",
    className = "",
    children,
    ...rest
  } = props;

  const baseClasses = [
    "coarse-hit-target inline-flex items-center justify-center font-mono font-semibold uppercase tracking-[0.08em]",
    "border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111]",
    "transition-[translate,transform,box-shadow,background-color] duration-150 ease-out",
    "hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[0px_0px_0px_#111111]",
    "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
    "cursor-pointer select-none",
    BUTTON_TONES[tone],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  if ("href" in props && typeof props.href === "string") {
    const anchorRest = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a data-cursor={cursorLabel} className={baseClasses} {...anchorRest} href={props.href}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonRest.type ?? "button"}
      data-cursor={cursorLabel}
      className={baseClasses}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
