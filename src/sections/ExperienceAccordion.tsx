"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Plus } from "lucide-react";
import {
  EXPERIENCE_CATEGORIES,
  EXPERIENCE_ITEMS,
  type ExperienceCategory,
} from "@/data/portfolio";
import { BrutalBadge } from "@/ui/brutalist-primitives";
import { playSfx } from "@/lib/brutalSfx";

export function ExperienceAccordion() {
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory>("All");
  const [openId, setOpenId] = useState<string>(EXPERIENCE_ITEMS[0].id);

  const filteredItems =
    activeCategory === "All"
      ? EXPERIENCE_ITEMS
      : EXPERIENCE_ITEMS.filter((item) => item.category === activeCategory);

  const toggleItem = (id: string) => {
    playSfx("click");
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="experience"
      className="px-4 sm:px-6 py-12 sm:py-16 border-t-[3px] border-[#111111] bg-[#F7F3E3]/70"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <BrutalBadge tone="sky" size="sm" flat className="mb-3">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>03 // TRACK RECORD &amp; ARENAS</span>
            </BrutalBadge>
            <h2 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-[-0.03em] leading-[1.02]">
              EXPERIENCE, ORGS &amp;{" "}
              <span className="bg-[#C084FC] px-2 border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] inline-block">
                COMPETITIONS.
              </span>
            </h2>
          </div>

          {/* Filter Tabs with Framer Motion layoutId Pill */}
          <div
            role="group"
            aria-label="Filter experience by category"
            className="flex flex-wrap gap-1.5 bg-white p-1.5 border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] self-start lg:self-auto"
          >
            {EXPERIENCE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    playSfx("click");
                    setActiveCategory(category);
                  }}
                  data-cursor="CLICK"
                  aria-pressed={isSelected}
                  className="coarse-hit-target relative px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.06em] cursor-pointer z-10"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="exp-category-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 28 }}
                      className="absolute inset-0 bg-[var(--accent-primary)] border-2 border-[#111111] -z-10"
                    />
                  )}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mechanical Accordion List */}
        <div className="space-y-3.5">
          {filteredItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `exp-panel-${item.id}`;
            const triggerId = `exp-trigger-${item.id}`;

            return (
              <motion.div
                key={item.id}
                layout="position"
                className="border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] bg-white overflow-hidden"
              >
                <h3 className="m-0">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    data-cursor="CLICK"
                    className={`w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-[var(--accent-primary)] border-b-[3px] border-[#111111]"
                        : "bg-white hover:bg-[#FFFDF5]"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-xs font-bold w-8 h-7 bg-[#111111] text-[#FFFDF5] flex items-center justify-center">
                          {item.index}
                        </span>
                        <span
                          style={{ backgroundColor: item.badgeColor }}
                          className="font-mono text-[10px] font-bold uppercase px-2.5 py-1 border-2 border-[#111111] min-w-[104px] text-center"
                        >
                          {item.category}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <span className="block font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-[#111111] leading-snug">
                          {item.role}
                        </span>
                        <span className="block font-mono text-xs font-bold text-[#111111]/70 mt-0.5">
                          {item.organization} • {item.period}
                        </span>
                      </div>
                    </div>

                    {/* Chunky Mechanical + rotating into × */}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 420, damping: 22 }}
                      className="w-9 h-9 shrink-0 bg-[#FFFDF5] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                    </motion.span>
                  </button>
                </h3>

                {/* GPU-composited Accordion Content (animates transform + opacity only) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ opacity: 0, y: -8, scaleY: 0.97 }}
                      animate={{ opacity: 1, y: 0, scaleY: 1 }}
                      exit={{ opacity: 0, y: -6, scaleY: 0.98 }}
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      style={{ transformOrigin: "top" }}
                      className="p-5 sm:p-6 bg-[#FFFDF5] space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <p className="text-sm sm:text-[15px] font-medium text-[#111111] max-w-3xl leading-relaxed">
                          {item.summary}
                        </p>
                        <span className="font-mono text-[10px] font-bold uppercase px-2.5 py-1 bg-white border-2 border-[#111111] shrink-0">
                          {item.highlightTag}
                        </span>
                      </div>

                      <ul className="space-y-2 border-l-[3px] border-[#111111] pl-4">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-sm text-[#111111]/85 leading-relaxed"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.stack.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 bg-[#111111] text-[#FFFDF5] font-mono text-[11px] font-bold uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
