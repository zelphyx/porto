import React from "react";
import type { BrutalTone } from "./BrutalBadge";

const HEADER_TONES: Record<BrutalTone, string> = {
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

export interface BrutalWindowProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  headerTone?: BrutalTone;
  bodyTone?: BrutalTone;
  rightSlot?: React.ReactNode;
  bodyClassName?: string;
}

export function BrutalWindow({
  title,
  headerTone = "ink",
  bodyTone = "paper",
  rightSlot,
  className = "",
  bodyClassName = "",
  children,
  ...rest
}: BrutalWindowProps) {
  return (
    <div
      className={`border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] flex flex-col overflow-hidden ${HEADER_TONES[bodyTone]} ${className}`}
      {...rest}
    >
      <div
        className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b-[3px] border-[#111111] select-none ${HEADER_TONES[headerTone]}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-[#FF5E5B] border-2 border-[#111111] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#FFD600] border-2 border-[#111111] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#38BDF8] border-2 border-[#111111] inline-block" />
          </div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] truncate ml-1">
            {title}
          </span>
        </div>
        {rightSlot && <div className="shrink-0 flex items-center">{rightSlot}</div>}
      </div>
      <div className={`flex-1 ${bodyClassName}`}>{children}</div>
    </div>
  );
}
