"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ACCENT_THEMES, type AccentKey } from "@/data/portfolio";

interface AccentContextValue {
  accent: AccentKey;
  setAccent: (next: AccentKey) => void;
  cycleAccent: () => void;
}

const AccentContext = createContext<AccentContextValue>({
  accent: "yellow",
  setAccent: () => {},
  cycleAccent: () => {},
});

export function useAccentTheme() {
  return useContext(AccentContext);
}

const STORAGE_KEY = "ilhami-brutal-accent";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState<AccentKey>("yellow");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as AccentKey | null;
      if (saved && ACCENT_THEMES.some((t) => t.key === saved)) {
        setAccentState(saved);
        document.documentElement.dataset.accent = saved;
      } else {
        document.documentElement.dataset.accent = "yellow";
      }
    } catch {
      document.documentElement.dataset.accent = "yellow";
    }
  }, []);

  const setAccent = useCallback((next: AccentKey) => {
    setAccentState(next);
    document.documentElement.dataset.accent = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const cycleAccent = useCallback(() => {
    setAccentState((prev) => {
      const idx = ACCENT_THEMES.findIndex((t) => t.key === prev);
      const next = ACCENT_THEMES[(idx + 1) % ACCENT_THEMES.length].key;
      document.documentElement.dataset.accent = next;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AccentContext.Provider value={{ accent, setAccent, cycleAccent }}>
        {children}
      </AccentContext.Provider>
    </MotionConfig>
  );
}
