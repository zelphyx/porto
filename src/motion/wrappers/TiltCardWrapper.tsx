"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardWrapperProps {
  children: React.ReactNode;
  maxTiltDeg?: number;
  className?: string;
}

export function TiltCardWrapper({
  children,
  maxTiltDeg = 5.5,
  className = "",
}: TiltCardWrapperProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const [canTilt, setCanTilt] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const smoothX = useSpring(normX, { stiffness: 240, damping: 24, mass: 0.4 });
  const smoothY = useSpring(normY, { stiffness: 240, damping: 24, mass: 0.4 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTiltDeg, -maxTiltDeg]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTiltDeg, maxTiltDeg]);

  useEffect(() => {
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCanTilt(fineMq.matches && !reduceMq.matches);
    sync();
    fineMq.addEventListener("change", sync);
    reduceMq.addEventListener("change", sync);
    return () => {
      fineMq.removeEventListener("change", sync);
      reduceMq.removeEventListener("change", sync);
    };
  }, []);

  const handlePointerEnter = () => {
    if (!canTilt || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || !rectRef.current) return;
    const rect = rectRef.current;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    normX.set(Math.max(-0.5, Math.min(0.5, px)));
    normY.set(Math.max(-0.5, Math.min(0.5, py)));
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    normX.set(0);
    normY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        canTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
