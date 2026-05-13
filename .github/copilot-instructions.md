# Copilot instructions for fin5-project

Be concise. This file contains the minimal, practical pointers an AI coding agent needs to be productive in this repo.

- Project type: React + TypeScript + Vite SPA. Entry: `src/main.tsx` which mounts `src/App.tsx` into `#root` in `index.html`.
- Build: use npm scripts in `package.json`:
  - `npm run dev` — start Vite dev server (HMR).
  - `npm run build` — runs `tsc -b` then `vite build` (TypeScript project build runs first).
  - `npm run preview` — preview built app.
  - `npm run lint` — run ESLint (flat config in `eslint.config.js`).

- TypeScript specifics:
  - Primary tsconfig: `tsconfig.app.json` (noEmit, `moduleResolution: 'bundler'`, `jsx: 'react-jsx'`).
  - Build relies on `tsc -b`; keep incremental/reference-safe changes in mind when moving files.

- Conventions and patterns in code:
  - UI is a single-page, local-state driven app: `src/App.tsx` uses a `screen` string state to switch views rather than a router. When adding screens follow this pattern or introduce a router consistently across the app.
  - Styling uses global CSS files imported directly (see `src/App.css` and `src/index.css`). New components typically import their own CSS (e.g. `src/components/MyComp.tsx` -> `import './MyComp.css'`).
  - Assets live in `src/assets` and are referenced with root imports (e.g. `import hero from './assets/hero.png'`).

- Lint and formatting:
  - ESLint uses a flat config in `eslint.config.js` and React/Hooks plugins. Run `npm run lint` before PRs.

- Language and localization:
  - The UI contains Russian copy in-place (see `src/App.tsx`). Do not change user-facing text unless part of a translation/feature task — preserve original strings when refactoring.

- When adding features:
  - Create new components under `src/components/` and prefer small, focused .tsx files.
  - Wire styles using local CSS files; avoid introducing global style systems without updating `index.css`.
  - If adding new dependencies, update `package.json` and ensure `npm run build` still succeeds (TypeScript build runs first).

- Integration points & external deps:
  - No server or API client is present in the repo. The app is purely client-side at the moment.
  - Dependencies are minimal: `react`, `react-dom`, Vite and plugins (see `package.json`).

- Helpful file references:
  - App entry: `src/main.tsx`
  - Primary UI: `src/App.tsx` (single-file flow with `screen` state)
  - Global styles: `src/index.css`, `src/App.css`
  - Build configs: `vite.config.ts`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`

If anything is unclear or you need more specifics (tests, CI, routing), tell me which area to expand and I will update this file.
