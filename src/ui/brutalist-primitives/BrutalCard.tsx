import React from "react";
import type { BrutalTone } from "./BrutalBadge";

const CARD_TONES: Record<BrutalTone, string> = {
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

export interface BrutalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: BrutalTone;
  interactive?: boolean;
  shadowSize?: "md" | "lg";
}

export const BrutalCard = React.forwardRef<HTMLDivElement, BrutalCardProps>(
  function BrutalCard(
    {
      tone = "paper",
      interactive = false,
      shadowSize = "lg",
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const shadowClass =
      shadowSize === "lg"
        ? "shadow-[8px_8px_0px_#111111]"
        : "shadow-[4px_4px_0px_#111111]";

    const interactiveClass = interactive
      ? shadowSize === "lg"
        ? "transition-[translate,transform,box-shadow] duration-150 ease-out hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_#111111] active:translate-x-[8px] active:translate-y-[8px] active:shadow-none"
        : "transition-[translate,transform,box-shadow] duration-150 ease-out hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[0px_0px_0px_#111111]"
      : "";

    return (
      <div
        ref={ref}
        className={`border-[3px] border-[#111111] ${CARD_TONES[tone]} ${shadowClass} ${interactiveClass} ${className}`}
        {...rest}
      >
        {children}
      </div>
    );
  }
);
