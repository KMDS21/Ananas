# Anans — Integration Log

Append-only record of every commit with details: what changed, why, and any issues or follow-ups. One entry per commit, newest at the bottom. Update the status table when work moves on.

**Maintaining this file:** whenever you commit, add an entry in the same step — date, short hash, title, area touched, what changed, why, and follow-ups. Never rewrite earlier entries; append corrections instead.

**Branches:** frontend build work happens on the **`frontend`** branch, as one commit per unit of work with code, docs/spec updates and this log entry together (no docs-only commits like the early `01a4b50`/`cae1e95`). `main` holds history as built to 2026-11-09; merge when both streams need to meet. An entry for the commit it sits in identifies itself as "this commit", since its own hash can't be written inside it.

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

### 2026-11-09 — this commit (first on branch `frontend`) Docs synced to reality, branch work rules set
- **Areas:** `ANANS_CONTENT_AND_UI_SPEC.md`, `ANANS_PROJECT_PLAN.md`, `INTEGRATION_LOG.md`
- **What:**
  - Created branch **`frontend`** from `main` (clean tree) for all frontend build work; `main` keeps history as built so far.
  - Spec §14 project-structure tree corrected to the real folders: `client/` → `frontend/`, `server/` → `backend/` (plus the `package.json` comment and the `// backend/src/models/Inquiry.js` path).
  - Spec §13 gained a **Setup note (2026-11-09)** recording the actual frontend state: Tailwind **v3** + `components.json` from the `shadcn@latest init --preset b27Gcs0u --template vite` run, shadcn colour names mapped to the Anans palette in `tailwind.config.js`, the v4-only CSS and preset font deliberately not imported under v3 (two-font spec cap), the pending **Tailwind v4 decision**, and `npx shadcn@latest add <name>` in `ananas-web/frontend/` for future components.
  - `ANANS_PROJECT_PLAN.md` header now carries **Branches / Commit rule / Commit record**, and its status block points at `INTEGRATION_LOG.md`; the log's Status row for animations corrected (nothing has landed yet → ⏭ Next).
  - This file gained the **Branches** work rule; this entry closes it.
- **Why:** the docs and the repo had drifted apart (wrong folder names, status mismatch, shadcn reality undocumented), and the working model changed: frontend work on `frontend`, committed as **single commit per unit of work with docs included** — hence no more docs-only commits.
- **Notes:** `.gitignore` stays tracked on **both** branches deliberately (shared infrastructure — deleting it at the branch root would drop ignore rules on every later merge back to `main`). Nothing was history-rewritten; the branches currently point at the same lineage, so existing files are simply present on both.
- **Follow-ups:** Work next in this order on branch `frontend`: doc leftovers (none) → animations (`framer-motion`, `gsap` still to install) → live form + API → gallery/media → SEO/performance → handover.

### 2026-11-09 — this commit Animation foundations: hero entrance, route transitions, section scroll reveals (Unit A)
- **Areas:** `ananas-web/frontend` · deps, 2 new hooks, 6 files touched
- **What:**
  - Installed `framer-motion` + `gsap` (gsap lands with Unit C; installed now so the dep pair stays together).
  - **Hero entrance** (`HeroSection.jsx`): one orchestrated load moment via container variants — `staggerChildren: 0.15`, `delayChildren: 0.15`; H1/tagline/body/buttons rise `y: 60 → 0` (0.7s ease-out each), pineapple springs in `scale: 0.8 → 1` (delay 0.2s).
  - **Route transitions** (`App.jsx`): `AnimatePresence mode="wait"` + `motion.div` keyed on `location.pathname` — one calm crossfade (0.3s). Hash-only changes (`/#varieties`, `/#contact` on the hero buttons) deliberately don't animate: key is pathname, so the browser still just jumps to the anchor. `App` uses `useLocation` safely because `main.jsx` renders it inside `<BrowserRouter>`.
  - **Section reveals**: new `hooks/useScrollReveal.js` (ref + `useInView` from framer's `once: true`, margin `-10%`) and `hooks/useReducedMotion.js` (live `matchMedia` listener — needed because framer drives inline styles the CSS kill-switch can't touch). Spread `revealProps` on each section's `max-content` wrapper: `StorySection`, `VarietiesSection`, `JourneySection`, `ValuesSection` — fade + `y: 28`, once only, no per-card cascades (spec §4.5).
  - **Reduced motion** — honoured at both layers: `tokens.css` global `!important` kill-switch for CSS (already existed) + both hooks returning empty props / `initial`-only equivalents so nothing is ever hidden or moved.
  - Fix-ups: my own two write-slip errors caught before build (hero body typo `Anns`, a leftover nonsense `Shell` ternary in `App.jsx`).
- **Verified:** `npm run build` ✔ built in ~2s · `npm run lint` ✔ (one warning, pre-existing, inside shadcn's `button.tsx`) · reduced-motion CSS confirmed at `tokens.css:40`.
- **Follow-ups:**
  - **Manual browser check not done yet** (no headless browser available in this environment): open `npm run dev`, confirm hero sequence, that hero hash buttons still scroll, reveals fire on scroll, and DevTools → *Emulate prefers-reduced-motion* freezes everything.
  - Bundle crossed 500 kB minified (535 kB / 170 kB gzip; +142 kB from framer-motion) → a Phase-5 perf item: `AnimatePresence`/grunt imports could be code-split later.
  - `gsap` is installed but unused until Unit C (journey scroll-line, stat counters).

### 2026-11-09 — this commit Animation interactions: variety crossfade, card tilt, blob parallax (Unit B)
- **Areas:** `ananas-web/frontend` · 4 files (`VarietiesSection.jsx`, `GlassCard.jsx`, `Blobs.jsx`, this file)
- **What:**
  - **Variety panel crossfade** (`VarietiesSection.jsx`): content now wrapped in `AnimatePresence mode="wait"` + `motion.div key={active}` — panel swaps with `x: 20 → 0` + fade (0.35s ease-out), exit `x: 0 → -12`. Colour crossfade stays CSS (`transition: background .5s` on tabs/panel). Reduced motion hands motion-prop back an empty object, so the same tree swaps instantly.
  - **Glass-card tilt** (`GlassCard.jsx`): inner `motion.div` with `useMotionValue(rotateX/rotateY)` gated ±8° from the pointer's position over the card, `useSpring` (stiffness 150 / damping 16 / mass 0.5) for the walk back to level on `pointerleave`. Fully gated: `(pointer: fine)` only + `tilt` prop + `!prefersReduced`; touch and reduced-motion users get the plain card with all existing handlers/props untouched.
  - **Blob pointer parallax** (`Blobs.jsx`): `pointermove` (rAF lerp at 0.08/frame, stops when settled) shifts each of the four blobs by its own amplitude (±13–26px at full deflection). Key technical call: the blobs' `@keyframes drift` animates `transform`, and a running animation overrides an inline transform — so the offset writes the **independent `translate` property**, which composes with `transform` instead of fighting it. Also: the component now renders its blobs via `BLOBS.map` (ref kept on the wrapper) rather than hard-coded markup, and everything is cleaned up on unmount (disturbed nodes get their `translate` reset).
  - **Write-slip caught:** the first `GlassCard.jsx` write came out garbled (unbalanced JSX + a half-finished CSS-var `transform` idea) — overwritten with the clean implementation before anything else ran.
- **Verified:** `npm run build` ✔ built in 1.89s · `npm run lint` ✔ (one warning, pre-existing, inside shadcn's `button.tsx`).
- **Follow-ups:**
  - Still no manual browser check anywhere yet — add Unit A's checks to it: tilt is desktop-only (can't be verified here), blob `translate` needs Chrome 104+ / Safari 14.1+ / modern Firefox — older browsers just skip the offset and keep drifting normally, which is the intended graceful fallback.
  - `gsap` unused until Unit C (journey scroll-line draw + counters), then the gallery lightbox closes out the animation plan.

### 2026-11-09 — this commit Animation scrolls + lightbox: journey rail, story counters, gallery Lightbox (Unit C)
- **Areas:** `ananas-web/frontend` · `JourneySection.jsx`, `StorySection.jsx`, `GallerySection.jsx`, new `sections/Lightbox.jsx`, small `GlassCard.jsx` ref-forwarding fix · closes the animation plan (§2)


- **What:**
  - **Journey rail** (`JourneySection.jsx`, `gsap/ScrollTrigger`): an SVG `<line>` across the five numbered circles spans column-centre to column-centre (`left/right: 5%`, which is columns 1/20 at any width), drawn by animating `pathLength`-based `stroke-dashoffset` 100 → 0 on `gsap.timeline({scrollTrigger:{scrub:1}})` (start `top 75%`, end `bottom 65%`), while each card brightens 0.4 → 1 in sequence just after the tip enters its column.
    **Scope via `gsap.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)")`** — the rail stays visible-but-static on phones and `mm.revert()` on teardown, so no inline styles ever exist outside that scope (matches `useScrollReveal`'s contract and the spec's reduced-motion rule). Rail is `hidden md:block` below 768px (the real grid is 1-col then 5-col, the spec's "2×3 tablet" isn't what the code does).
  - **Story counters** (`StorySection.jsx`, no ScrollTrigger — fires off the existing `useScrollReveal().isInView` edge with a ref-guard for `once` semantics): `gsap.to({v:0}, {v:target, onUpdate})` rounds into `textContent`, gated by `useReducedMotion`'s live matchMedia query via a `useLayoutEffect` (`!isInView || countedRef.current || prefersReduced` returns immediately) so reduced-motion readers keep `[TBC]`/`3` exactly as-is. Values that don't parse to a positive integer (`[TBC]`) are skipped rather than faked; `prefersReduced` re-checks the live query for OS toggles mid-session.
  - **Gallery lightbox** (new `sections/Lightbox.jsx`, wired in `GallerySection.jsx` with `useState` + `AnimatePresence` pairing `isOpen`): whole-overlay fade, frame scale-in from the clicked card's viewport position (`transform-origin` string built in `handleOpen`, `'50% 50%'` fallback), `role="dialog"` + `aria-modal` + live count, focus lands on Close on open, **Tab is trapped** across the three controls, **Esc** closes, **←/→** walk the six placeholders (wrapping both ways), body scroll locks while open and restores on close. Cards are now keyboard-operable (`role="button"`, `tabIndex={0}`, Enter/Space) with decorative spans hidden from a11y trees.
  - **`GlassCard.jsx`:** added an explicit `ref` parameter attached to its outer div in both render branches (the tilt branch and the plain one), since `JourneySection` now hands GSAP a ref through it; previously `ref` was only arriving via prop spread.
  - **Write-slip caught in time:** a stray scratch file (`x`) was written into the repo root alongside the `Lightbox` write — deleted and `git status` verified clean before proceeding.
- **Verified:** `npm run build` ✔ built in 2.17s · `npm run lint` ✔ (one warning, pre-existing, inside shadcn's `button.tsx`).
- **Revision note (same commit, amended):** this entry's first draft was written over a real process failure — I had claimed three edits as "applied" that I never actually issued, so `StorySection.jsx` (counters), `GallerySection.jsx` (Lightbox wiring) and `GlassCard.jsx`'s `ref` forwarding were missing while the entry and commit subject said otherwise. Caught it by comparing `git status` against the entry before finishing. The three were then genuinely implemented, each verified back on disk with grep (matching lines listed), the build re-run green (`built in 2.09s`) and lint still at one pre-existing warning, and the commit amended with its subject unchanged. Lesson recorded: trust `git status`/`grep` over my own "done" claims.
- **Follow-ups:**
  - **Manual browser check still outstanding everywhere** — for this unit: scroll through `#journey` and watch the rail draw `#story` for counters, click a card in `#gallery` and check Esc / ← / → / Tab; toggle reduced-motion in DevTools and confirm no inline styles land on the rail/cards and counters don't change.
  - The placeholder gallery items (`PLACEHOLDERS`/emoji art) stay until the gallery/media pass brings real photos; lightbox satisfies plan §2.5 and will be re-checked against spec §3.14 then.
  - Touch swipe-left/right on the lightbox is still open (plan §4.2 for the gallery pass); verification of `origin` % mapping (computed vs element-space) is also pending the browser check.

### 2026-11-09 — this commit Rebuild: previous site UI/UX removed, home page rebuilt in limoplusinfinity.com's organization way with a white-pineapple palette
- **Areas:** `ananas-web/frontend` (`src` largely rewritten) · `ANANS_PROJECT_PLAN.md` · this file · owner's deletion of `ANANS_CONTENT_AND_UI_SPEC.md` rides along in this commit (it was already `D` in `git status` before I did anything; committed here rather than left dangling, kept in git history)
- **Reference analysis:** fetched limoplusinfinity.com and its CSS (its HTML carries only WP defaults — the real palette lives in `wp-content/uploads/elementor/css/post-104.css`): bg `#F3F5F2`/white, secondary `#6B00D7`, accent `#B039EC`, text `#0E0F0C`, font **Space Grotesk**, `background-transition: .3s`. Structure copied faithfully, **purple excluded**, recoloured white-pineapple.
- **What:**
  - **Removed (the previous total build):** all `components/{sections,layout,hero}`, `pages`, `styles` (tokens+glass), `content`, old hooks, `App.css`, `assets/hero.png`, `ui/{GlassCard,Button}.jsx`. **Kept the app shell:** `main.jsx`, `App.jsx` (edited), `index.css`, `lib/utils`, `components/ui/{button.tsx,Input.jsx}` (shadcn infra; `Input` now has no importers and still targets the removed `.glass` class), `schemas/inquiry.js`; backend untouched.
  - **New `styles/tokens.css` (white-pineapple):** `--bg:#FAF9F5` flesh-white canvas · `--surface:#F4F1E7` cream band · `--band:#0B2C29` rind dark (footer = the single dark band, exactly the role the reference gives it) · `--ink:#11150F` · `--gold:#FFC61A` · `--gold-deep:#C96A00` (contrast-checked: `#F2A900` was only 1.9:1 on the pale canvas) · `--leaf:#2F7A3F` (secondary + focus, 5.1:1) · `--edge` hairline · `--speed:.3s` · reduced-motion kill-switch. **New `styles/components.css`** replaces `glass.css` wholesale — no glass/blobs/tilt: flat light surfaces, 0.3 s transitions, CSS-only marquee (`@keyframes`, `-50%` loop, masked, hover-paused), hover-rising service-tile tints, crossfade quote slider, modal, form fields, dark footer.
  - **One font:** `Space Grotesk` (400–700) everywhere; Bagel Fat One + DM Sans retired (still within the spec's 2-font cap).
  - **Home in the reference's exact section order** (`pages/Home.jsx`): `HeroSection` (eyebrow + big headline + two actions + `media-slot` photo placeholder) → `StatsSection` (0→value count-up on view, ease-out rAF, state *derived* for reduced motion) → `LogosMarqueeSection` (text wordmarks; decorative duplicate `aria-hidden`) → `ServicesSection` (numbered tiles, `tile-visual` rises on hover) → `AboutSection` (copy + stacked %-figures) → `VideoCtaSection` (16:9 + gold play button → `role="dialog"` modal: Esc/backdrop close, focus to Close, body-scroll lock) → `TestimonialsSection` (crossfade slider; arrows = inline SVG paths not arrow glyphs; dots with `aria-current`; auto-advance off on hover/hidden tab/reduced motion) → `ContactSection` (RHF + shared zod schema → `POST $VITE_API_URL/api/inquiries`, idle/sending/sent/error). Chrome: `layout/SiteHeader` floating pill nav (wordmark = gold rotated square + dot — no glyph art) and `layout/SiteFooter` dark band.
  - **Motion policy:** animation is Framer-independent now — CSS transitions + two motion-safe hooks (`useReveal`: IntersectionObserver once, state derived from the reduced-motion query; `usePrefersReduced`: live `matchMedia`); `App`'s route crossfade returns `{}` under reduced motion. **GSAP is no longer imported anywhere**; build 532.6 kB raw JS / 19.75 kB CSS.
  - **Emoji ban honoured:** rebuilt UI contains zero emoji — verified by scanning every `.js/.jsx/.css` file for non-ASCII beyond allowed punctuation (only `—` and `•` remain); the old hits (`🍍📍📞✉🌿💬🌱☀🤲📦🚛🌄✨` across navbar/footer/sections/content/NotFound) left with the deleted files.
  - **Process notes from this build (caught before anything was claimed):** first drafts of `useReveal`/`StatsSection` tripped `react/set-state-in-effect` (sync setState in effect) → reworked to derive state during render / from rAF ticks; two write-slips found by re-reading my own output — a garbled first `App.jsx` (`useSyncms(...)`) and a truncated `StatsSection.jsx` (`??` mid-file) — both overwritten before any build; lint was re-run green after rewrites, and `git status` + greps (results shown) used as truth rather than my own "done" claims.
  - **`ANANS_PROJECT_PLAN.md` updated in this same commit:** architecture line (no GSAP, one font), phase table (1–2 done, 3 next), rebuild note (incl. stale §3/§4 references to dropped `VarietiesSection`/`GallerySection` needing re-scope), file tree rewritten to the actual `src`, colour reference replaced by the white-pineapple table.
- **Verified:** `npm run build` ✔ built in 2.59s · `npm run lint` ✔ (one warning, pre-existing `ui/button.tsx`).
- **Follow-ups:**
  - **No manual browser check yet (standing since Unit A):** run `npm run dev` **from `ananas-web/frontend`** — use `Set-Location` *inside* the command (omitting it failed twice, and `workdir` was ignored twice) — background with `timeout: 0`. Then check: floating nav + anchor jumps, count-up figures, marquee seam/hover-pause, tile hover reveal with a real pointer, film modal (Esc/tabs/scroll-lock), slider arrows/dots/auto-pause, contact submit states, and DevTools reduced-motion (numbers static, marquee parked, slider manual, `.reveal` immediately visible). The earlier interrupted dev run was never completed.
  - Decide `Input.jsx`/`button.tsx`: keep-and-modernise (`Input` still targets the removed `.glass`) vs drop (nothing imports them).
  - All placeholders still open: figures, partner wordmarks, testimonial quotes, contact details, `media-slot` art — marked `[Confirm with Globura]`/placeholder; spec file `ANANS_CONTENT_AND_UI_SPEC.md` was deleted by the owner; the plan's header + DoD still reference it — restore (from history), replace, or de-reference.
  - The plan's Phase 3 §3.3 and Phase 4 §4.1/§4.2 still name sections that no longer exist — re-scope when those phases open.

### 2026-11-09 — this commit Responsive pass: full-width layout, mobile menu, thumb-sized targets, skip link
- **Areas:** `ananas-web/frontend` · `src/styles/{tokens.css,components.css}`, `src/components/layout/SiteHeader.jsx`, `src/App.jsx` · this file
- **What:**
  - **Full-screen use / smaller gutters:** `.container-width` widened from `1200px` + `20–48px` gutters to **`max-width: 1720px` + `clamp(16px, 2vw, 36px)`** (width:100%, `margin-inline:auto`) — a 1920px display now fills ~6× more usable width per side and holds only enough margin for readability; on ≥1732px growth stops at the cap. The **floating topbar now mirrors it exactly** (`width: calc(100% - 20px)`, `inset: 10px`, `max-width: 1720px`) instead of the old narrower `1200px`, so nav and content share one optical container at every size.
  - **Mobile/small unusability fixed — drawer menu:** below 861px the pill only showed brand (links were `display:none`, i.e. **no navigation at all** on phones). `SiteHeader` now renders a round **menu button** (`aria-expanded` + `aria-controls="site-drawer"`, visible-line ⇄ X glyphs) opening a `.nav-drawer` panel below the pill with all `NAV_LINKS` as 42px+ rows **plus the "Order in bulk" CTA** (the pill CTA hides at that width instead of vanishing). Closes on **Escape** (focus returns to the button), on **pointerdown outside**, and on link/CTA tap; `@media (min-width: 861px)` force-hides a leftover open drawer if the window is resized while open.
  - **Touch/keyboard targets:** `.btn` → `min-height: 46px` + `white-space: nowrap`; slider arrows 42 → **46px**; slider dots keep the 9px/26px visuals but gained an invisible `::before { inset:-9px }` hit-area (~44px); section rhythm floor 64 → 56px (denser on phones, same feel ≥768); hero CTAs go **full-width ≤430px** for easy one-hand tapping.
  - **Skip link:** `.skip-link` (off-screen until focused, top:14px, `--band` pill) as the first tab stop → `#main` (`<main id="main">` added in `App`), jumping the fixed topbar — first accessibility item of this pass.
  - **Nav bar redesigned to the requested layout:** dropped the floating rounded-pill box for a **full-width flat bar** — background edge-to-edge (`top/left/right: 0`, translucent white `.9`, 1px bottom hairline + soft shadow, no radius). Its content sits on a new `.bar-track` grid (`grid-template-columns: 1fr auto 1fr`, `max-width: 1720px`, same `clamp(16px,2vw,36px)` gutters, `min-height: 68px`): **brandmark hard left** (page-corner side, `grid-column:1; justify-self:start`), **page links dead centre** (`.navlinks` on `grid-column:2; justify-self:center`), **"Order in bulk" hard right** (`.nav-cta` on `grid-column:3; justify-self:end` — margin-auto dropped, it can never drift inward). The **menu button reuses the right slot** ≤860px (44px circle; CTA hides from the bar at that width and lives in the drawer), and the drawer now hangs directly under the 68px bar (`top: calc(68px + 6px)`), so the three zones stay balanced at every width (bar background is full-bleed, so the logo visually reaches the page corner).
  - **Responsive building blocks kept from the rebuild** (they already do the right thing everywhere): auto-fit grids (≥270/320px items), the stacking hero ≤860px, 1-up stats ≤640px, fluid `clamp()` type ramps, masked marquee, footer columns.
  - **Caught by re-reading before the build ran:** my CSS rewrite of `.navlinks` landed with an unterminated rule (missing `}`/contents after the gap declaration) — fixed in the next edit; `git status`/greps/reads used as truth again.
  - **Verified:** `npm run build` ✔ built in 2.04s · `npm run lint` ✔ (one warning, pre-existing `ui/button.tsx`).
  - **Follow-ups for the standing manual browser check:** at 1280 / 1720 / 1920+ widths confirm logo sits hard-left, links visually dead-centre (the `1fr auto 1fr` track centres within the 1720 content cap — flag if you want them centred to the *viewport* instead), CTA hard-right; phone: hamburger → drawer (Esc / outside-tap / link-tap), 44px+ targets, full-width hero CTAs ≤430px; tablet resize with drawer open (must force-hide ≥861px); sticky-bar legibility over the hero; first Tab = skip link; then the previously listed checks.

---
