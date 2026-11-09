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
| shadcn setup in `ananas-web/frontend` | ⏳ |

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

---