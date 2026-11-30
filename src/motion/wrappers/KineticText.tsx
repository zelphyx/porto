"use client";

import React from "react";
import { motion } from "framer-motion";

interface KineticTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delayOffset?: number;
  /** Use true for above-the-fold hero headings so they never wait on IntersectionObserver */
  immediate?: boolean;
}

export function KineticText({
  text,
  className = "",
  wordClassName = "",
  delayOffset = 0,
  immediate = false,
}: KineticTextProps) {
  const words = text.split(" ");

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.24em] ${className}`}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden py-[0.06em] -my-[0.06em]"
        >
          <motion.span
            initial={{ y: "95%", opacity: 0.01 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: { once: true, amount: "some" },
                })}
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 26,
              delay: delayOffset + index * 0.045,
            }}
            className={`inline-block ${wordClassName}`}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
