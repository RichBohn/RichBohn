# AGENTS.md

## Project overview

Personal portfolio website for Rich Bohn. Single-page React application built
with Vite + TypeScript. All source lives in `src/` (entry: `src/main.tsx`,
root component: `src/App.tsx`, sections in `src/components/`, content data in
`src/data.ts`).

## Common commands

Standard scripts are defined in `package.json`:

- `npm run dev` — start the Vite dev server (http://localhost:5173).
- `npm run build` — type-check (`tsc -b`) and produce a production build in `dist/`.
- `npm run preview` — serve the production build.
- `npm run lint` — run ESLint over the project.
- `npm test` — run the Vitest suite once (`npm run test:watch` for watch mode).

## Cursor Cloud specific instructions

- Dependencies are installed via the startup update script (`npm install`), so
  they are already present at the start of a session.
- The dev server is configured with `host: true` on port `5173`
  (see `vite.config.ts`), which is required for it to be reachable from the
  browser preview in the Cloud VM. Do not change the host binding.
- Tests use `jsdom` + Testing Library; the setup file `src/test/setup.ts` is
  wired via `vite.config.ts` (`test.setupFiles`) — new test files pick this up
  automatically.
