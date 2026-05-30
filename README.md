# SYNAB LLC — Marketing Website

Standalone React 18 + Vite + Tailwind v4 single-page site for SYNAB LLC, a
technical services firm engineering cross-border commerce infrastructure for
independent merchants.

## Stack

- React 18, TypeScript 5.9, Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`), `tw-animate-css`, `@tailwindcss/typography`
- `framer-motion` for animation, `wouter` for routing, `@tanstack/react-query`
- shadcn-style primitives (`button`, `card`) on Radix `Slot`
- `lucide-react` icons, Space Grotesk + Space Mono fonts

## Run

```bash
npm install        # or pnpm install
npm run dev        # dev server (reads $PORT if set, else Vite default)
npm run build      # production build to dist/
npm run preview    # serve the build
npm run typecheck  # tsc --noEmit
```

The dev/preview servers read `process.env.PORT` when present; otherwise Vite
picks its default. Nothing is hardcoded.

## Notes

- Dark mode is permanently forced (`document.documentElement.classList.add('dark')`
  in `App.tsx`). A light palette is defined in `index.css` but inactive.
- For sub-path hosting set `VITE_BASE` (e.g. `VITE_BASE=/synab/ npm run build`);
  it defaults to `/`. Routing inherits `import.meta.env.BASE_URL` automatically.
- Google Fonts `@import` is the first line of `src/index.css` and must stay there.
- Replace `public/favicon.svg` and the `S / SYNAB` text marks in the navbar and
  footer with the official logo asset when available.
- Contact CTA points at `mailto:hello@synab.io` — update to the real address.

## Structure

```
src/
├── App.tsx              root layout, routing, QueryClient, forced dark mode
├── main.tsx             DOM entry
├── index.css            font imports, theme tokens, Tailwind v4 wiring
├── lib/utils.ts         cn() helper
├── pages/
│   ├── Home.tsx         all 8 sections (navbar → footer)
│   └── not-found.tsx    404
└── components/ui/       button, card primitives
```
