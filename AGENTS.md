# AGENTS.md

## Project overview

SellMoreNow — independent CRM analyst website for Richard Bohn. Multi-page React
application built with Vite + TypeScript + React Router. Source lives in `src/`:

- Entry: `src/main.tsx`
- Router: `src/App.tsx`
- Pages: `src/pages/`
- Components: `src/components/`
- Data: `src/data/` (categories, snapshots)
- Design brief: `etch-brief.md`

## Common commands

- `npm run dev` — start the Vite dev server (http://localhost:5173).
- `npm run build` — type-check (`tsc -b`) and produce a production build in `dist/`.
- `npm run preview` — serve the production build.
- `npm run lint` — run ESLint over the project.
- `npm test` — run the Vitest suite once (`npm run test:watch` for watch mode).

## Cursor Cloud specific instructions

- Dependencies are installed via the startup update script (`npm install`).
- The dev server is configured with `host: true` on port `5173`
  (see `vite.config.ts`), which is required for browser preview in the Cloud VM.
- Tests use `jsdom` + Testing Library; setup file `src/test/setup.ts` is wired
  via `vite.config.ts`.

## Design constraints (from etch-brief.md)

- Colors: primary `#01415C`, accent `#C45C26`, background `#F4F7F8`
- Fonts: Outfit (headings), Source Serif 4 (body)
- Style: text-led, minimal, no card grids or corporate gloss
- Primary CTA: Home → "Browse the CRM Stack"; Snapshots → "Buy the Kindle review on Amazon"
