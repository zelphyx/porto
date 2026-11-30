# Ilhami Rizqy Romadzoni Astiko — Portfolio v3.0

Playful Neobrutalist developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Architecture

- `src/data/portfolio.ts` — Single source of truth for profile, stickers, terminal presets, projects, and experience.
- `src/ui/brutalist-primitives/` — Reusable `BrutalCard`, `BrutalButton`, `BrutalBadge`, and `BrutalWindow` primitives.
- `src/motion/wrappers/` — Zero-rerender `MotionValue` wrappers (`CustomCursor`, `MagneticWrapper`, `TiltCardWrapper`, `KineticText`, `MotionProvider`).
- `src/sections/` — Distinct per-section interactive modules (`NavbarChrome`, `HeroPlayground`, `VelocityMarquee`, `AboutBentoSection`, `ProjectsSection`, `ExperienceAccordion`, `InteractiveFooter`).

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
