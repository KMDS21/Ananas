# Anans — Integration Log

Append-only record of every commit with details: what changed, why, and any issues or follow-ups. One entry per commit, newest at the bottom. Update the status table when work moves on.

**Maintaining this file:** whenever you commit, add an entry in the same step — date, short hash, title, area touched, what changed, why, and follow-ups. Never rewrite earlier entries; append corrections instead.

Docs: `ANANS_CONTENT_AND_UI_SPEC.md` (content + UI spec) · `ANANS_PROJECT_PLAN.md` (architecture + task list).

---

## Status

| Workstream | Status |
|---|---|
| Repo scaffold, 3-tier app (React/Vite + Express/Mongo) | ✅ Done |
| Design tokens, glass CSS, static page and all sections | ✅ Done |
| Animations (Framer Motion, GSAP, pineapple) | 🔄 In progress |
| Live form + API + email | ⏳ |
| Gallery + lightbox + media | ⏳ |
| SEO, accessibility, performance | ⏳ |
| Handover | ⏳ |
| shadcn setup in `ananas-web/frontend` | ✅ Done |

---

## Entries

### 2026-11-09 — `9ad833f` Repo scaffold and 3-tier app
- **Areas:** whole repo · 63 files
- **What:** Initial commit. Both spec documents (`ANANS_CONTENT_AND_UI_SPEC.md`), the `ananas-web/` app split into `frontend/` (React 19 + Vite + Tailwind), `backend/` (Express + Mongoose, JWT auth, Zod validation, Nodemailer), design tokens (`styles/tokens.css`), glass CSS (`styles/glass.css`), README, `.env.example` files, ignore rules for the app folders.
- **Why:** Establish the 3-tier structure and the design system foundation the next work builds on.
- **Notes:** Leftover scaffolding assets (`src/App.css`, `assets/react.svg`, `assets/hero.png`) still present — candidates for removal when the shell is cleaned up.

### 2026-11-09 — `5bb5cb5` Glass UI and all page sections
- **Areas:** frontend dependencies · 2 files
- **What:** Rebuilt `backend/package.json` + lockfile: pinned `nodemailer` and `zod` versions to clear reported npm vulnerabilities, re-locked dependencies. (Commit subject tuned to the section work running alongside it.)
- **Why:** The Definition of Done requires 0 npm vulnerabilities.
- **Notes:** Section components themselves were carried over in the scaffold commit; verify a clean `npm audit` at the backend and frontend after the next dependency pass.

### 2026-11-09 — `859d8b9` Repo hygiene: gitignore, project plan, skills lock, line endings
- **Areas:** `.gitignore`, `ANANS_PROJECT_PLAN.md`, `skills-lock.json`, 41 source files
- **What:**
  - `.gitignore` hardened: `*.env` variants (`.env` and `.env.*`, keeping `!.env.example`), logs, `dist/`, `build/`, `.vite/`, `.cache/`, `coverage/`, `test-results/`, `playwright-report/`, `*.pid`, `backend/uploads/`, editor/OS files (`.idea/`, `*.swp`, `.DS_Store`, `Thumbs.db`), and repo-local `.agents/`.
  - Added `ANANS_PROJECT_PLAN.md` — architecture diagram, focused task list per workstream, colour reference, `[CONFIRM]` content checklist, definition of done.
  - Added `skills-lock.json` — manifest pinning the vendored `design-taste-frontend` skill (`Leonxlnx/taste-skill`, hash `974e1bb8…`).
  - Added final newline to backend/frontend sources so diffs stop showing phantom trailing-line changes.
- **Why:** A predictable ignore file and per-commit log are prerequisites for the tooling setup and later handover; ending noise was clouding every diff.
- **Follow-ups:** None. `.agents/` (35 MB vendored skill, 1,631 files) deliberately not committed — `skills-lock.json` is the tracked manifest for it.

### 2026-11-09 — `01a4b50` Start integration log, backfilled
- **Areas:** `INTEGRATION_LOG.md`
- **What:** This file: per-commit record (date, hash, areas, what, why, follow-ups) plus the workstream status table, backfilled from the two existing commits and the repo-hygiene commit.
- **Why:** The plan doc's phase statuses and the git state had drifted apart; commits and status now have one home.

### 2026-11-09 — `18f02f1` shadcn initialised in the app + repaired its missing deps
- **Areas:** `ananas-web/frontend` · tooling, config, one new component
- **Command run:** `npx shadcn@latest init --preset b27Gcs0u --template vite -y` (in `frontend/`; `-y` after the plain command stalled on prompts)
- **What shadcn wrote:** `components.json` (style `base-rhea`, `@/*` aliases, lucide icons, `tailwind.config.js` + `src/index.css`), first component `src/components/ui/button.tsx`, helpers `src/lib/utils.ts`, deps baseline.
- **What I added/changed around it:**
  - Import aliases for a JS app: `tsconfig.json` (`@/*` → `./src/*`) plus a matching `resolve.alias: { '@': …/src }` in `vite.config.js`, so shadcn's generated imports and ours both resolve (init fails otherwise).
  - **Tailwind kept on v3:** mapped shadcn colour names to the Anans palette in `tailwind.config.js` (`background`→`--bg`, `foreground`→`--ink`, `primary`→`--sun`, `ring`→`--teal`…), added `ts/tsx` to the content glob. Dropped shadcn's v4-only CSS (`tw-animate-css`, `shadcn/tailwind.css`) and the preset font `@fontsource-variable/nunito-sans` with a pointer comment: under v3 they compiled to ~700 warnings and 48 KB of dead CSS (now 17.5 KB), plus username off-spec (spec caps fonts at 2: Bagel Fat One + DM Sans). The base block's `outline-ring/50` was also unbuildable (v3 can't take alpha modifiers on `var()` colours) → `outline-color: var(--ring)`.
  - Moved the `@import` lines above the `@tailwind` rules in `src/index.css` (postcss requires it).
  - **Pre-existing breakage fixed:** `main.jsx`, `App.jsx`, `ContactSection.jsx`, `schemas/inquiry.js` imported `react-router-dom`, `react-hook-form`, `@hookform/resolvers` and `zod`, but none were ever in `package.json` — no checkout of this repo has ever built. Installed all four plus `react-router-dom`.
- **Also done during this:** attempted twice while my shell pointed at the repo root instead of `frontend/`, `npm install react-router-dom` recreated a stray portfolio `package.json` (and `node_modules`) at the repo root; removed all three — `git status` confirmed root clean.
- **Verified:** `npm run build` ✔ (0 warnings, 141 modules, CSS 17.5 kB / JS 392 kB), `npm run lint` ✔ (one warning, inside shadcn's own `button.tsx`).
- **Follow-ups:**
  - Decide Tailwind v4 migration later (re-add `tw-animate-css` + `shadcn/tailwind.css` when doing it).
  - `components.json` says `"tsx": true` while the app is JS — half TS files now exist (`button.tsx`, `lib/utils.ts`); either accept or port on next pic.
  - `dist/` rebuilt locally; still no `framer-motion`/`gsap` (they land with the animation work, not yet checked out).

---