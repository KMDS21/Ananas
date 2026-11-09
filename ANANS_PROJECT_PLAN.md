# Anans — Project Plan

> **Brand:** Anans by Globura Pvt Ltd, Sri Lanka
> **Stack:** 3-Tier MERN — React (Vite) · Express · MongoDB
> **Spec:** `ANANS_CONTENT_AND_UI_SPEC.md`
> **Branches:** `main` (history so far) · `frontend` (all frontend build work from 2026-11-09)
> **Commit rule:** one commit per unit of work — code, spec/plan updates and its `INTEGRATION_LOG.md` entry in a single commit (no docs-only commits)
> **Commit record:** `INTEGRATION_LOG.md` (append-only)
> **Updated:** 2026-11-09

---

## Architecture

```
┌──────────────────────────────────────────────────────────┐
│  Tier 1 — Presentation   ananas-web/frontend/            │
│  React + Vite + Tailwind CSS + Framer Motion + GSAP      │
├──────────────────────────────────────────────────────────┤
│  Tier 2 — Application    ananas-web/backend/             │
│  Node.js + Express + Zod + JWT + Nodemailer              │
├──────────────────────────────────────────────────────────┤
│  Tier 3 — Data           MongoDB (local or Atlas)        │
│  Mongoose: Inquiry · Variety · GalleryItem · Admin       │
└──────────────────────────────────────────────────────────┘
```

---

## Phase Overview

| # | Phase | Tier | Status |
|---|---|---|---|
| 0 | Scaffold — repo, tokens, models, routes | Both | ✅ Done |
| 1 | Static pages — glass UI, all sections | Frontend | ✅ Done |
| 2 | Animations — Framer Motion + GSAP + pineapple | Frontend | 🔄 Next |
| 3 | Live form + API + email | Both | ⏳ |
| 4 | Real gallery + lightbox | Frontend + Backend | ⏳ |
| 5 | SEO + accessibility + performance | Frontend | ⏳ |
| 6 | Handover — README, checklist, analytics | Both | ⏳ |

**Commit record lives in `INTEGRATION_LOG.md`** (append-only: hash, areas, what, why, follow-ups). Also done since the table's last pass: hardened `.gitignore`, repo-wide line-ending cleanup, shadcn init in `ananas-web/frontend` (`18f02f1`), and docs synced to the real `frontend/` + `backend/` tree.

---

## FRONTEND FOCUS — Detailed Task List

### Phase 2 — Animations 🔄 Next

#### 2.1 Framer Motion — Hero Entrance
- [ ] Wrap `HeroSection` text in `motion.div` with staggered `variants`
- [ ] H1 brand word: slide up + fade in (`y: 60 → 0, opacity: 0 → 1`)
- [ ] Tagline: slide up with 0.15s delay
- [ ] Body text: slide up with 0.25s delay
- [ ] CTA buttons: slide up with 0.35s delay
- [ ] Pineapple: scale in from 0.8 → 1 with spring easing
- [ ] Wrap in `AnimatePresence` for route transitions

#### 2.2 Framer Motion — Section Entrances
- [ ] Create `useScrollReveal` hook (IntersectionObserver → `useInView`)
- [ ] Apply to `StorySection`, `VarietiesSection`, `JourneySection`, `ValuesSection`
- [ ] Keep reveals minimal — only fade+translate, no per-card cascade (spec says avoid fading every section)

#### 2.3 Framer Motion — Variety Panel Transition
- [ ] Wrap variety panel content in `AnimatePresence` + `motion.div` with `key={active}`
- [ ] Animate: `x: 20 → 0, opacity: 0 → 1` on tab change
- [ ] Colour crossfade already works via CSS `transition: background 0.5s`

#### 2.4 Framer Motion — Glass Card Hover Tilt (Desktop)
- [ ] In `GlassCard.jsx` use `motion.div` + `useMotionValue` for `rotateX`, `rotateY`
- [ ] On `onMouseMove` → map pointer position to -8/+8 deg tilt
- [ ] On `onMouseLeave` → spring reset to 0
- [ ] Disable on touch devices (`pointer: coarse` media query check)

#### 2.5 Framer Motion — Gallery Lightbox
- [ ] Create `Lightbox.jsx` component with `AnimatePresence`
- [ ] Click gallery card → open full-screen overlay, smooth scale-in
- [ ] Arrow key navigation (left/right), Esc to close
- [ ] Focus trap inside lightbox (a11y)
- [ ] `motion.img` scale from card position (shared layout animation)

#### 2.6 GSAP ScrollTrigger — Journey Line
- [ ] Add an SVG `<line>` or `<path>` connecting the 5 step circles in `JourneySection`
- [ ] Animate `stroke-dashoffset` from full length → 0 as user scrolls through section
- [ ] Each step card highlights (opacity 0.4 → 1) as the line reaches it
- [ ] Use `gsap.timeline({ scrollTrigger: { scrub: 1 } })`

#### 2.7 GSAP ScrollTrigger — Counter Animation (Story Stats)
- [ ] Animate the stat numbers from 0 → final value when section scrolls into view
- [ ] Use `gsap.to({ val: 0 }, { val: target, onUpdate })` pattern

#### 2.8 Blob Pointer Parallax
- [ ] In `Blobs.jsx` add `pointermove` handler
- [ ] Shift blobs 1–4 by different amounts relative to cursor (`translate(x*0.02rem, y*0.02rem)`)
- [ ] Use `requestAnimationFrame` for smooth performance

#### 2.9 Pineapple Upgrade (Optional)
- [ ] Evaluate Lottie JSON from LottieFiles (pineapple category)
- [ ] If available: replace SVG with `@lottiefiles/react-lottie-player`, keep pointer parallax wrapper
- [ ] If not: keep current SVG (already looks great)

---

### Phase 3 — Live Form & API

#### 3.1 Backend Wiring
- [ ] `cp backend/.env.example backend/.env` — fill in real values
- [ ] Start MongoDB locally (`mongod`)
- [ ] Run `npm run seed` in `backend/`
- [ ] Test health: `GET http://localhost:5000/api/health`

#### 3.2 Contact Form End-to-End
- [ ] `ContactSection.jsx` already calls `POST /api/inquiries` ✅
- [ ] Test: submit form → check MongoDB → check email inbox
- [ ] Add loading spinner to Submit button
- [ ] Handle network error (server offline) gracefully

#### 3.3 Varieties from API
- [ ] In `VarietiesSection.jsx` fetch `GET /api/varieties` on mount
- [ ] Fall back to `content/varieties.js` if fetch fails
- [ ] Loading skeleton while fetching

---

### Phase 4 — Gallery & Media

#### 4.1 Real Images
- [ ] Add plantation photos to `frontend/public/images/` (WebP format)
- [ ] Update `GallerySection.jsx` to use `<img>` with `loading="lazy"` and `alt`
- [ ] Masonry layout: CSS `columns` with `break-inside-avoid`

#### 4.2 Lightbox (from Phase 2.5)
- [ ] Wire lightbox to real images
- [ ] Swipe gesture on mobile (Framer Motion `drag="x"` on the overlay)

#### 4.3 Video
- [ ] Add harvest-day video loop `<video autoplay muted loop playsinline>`
- [ ] Compress to under 5 MB (HandBrake)
- [ ] Show only above the fold or in gallery — not both

---

### Phase 5 — SEO, Accessibility & Performance

#### 5.1 SEO
- [ ] Install `react-helmet-async`, wrap `App` in `<HelmetProvider>`
- [ ] `Home.jsx` → `<title>Anans: Fresh Sri Lankan Pineapples | Globura Pvt Ltd</title>`
- [ ] Meta description per page
- [ ] Open Graph tags + `og-image.png` (1200×630)
- [ ] JSON-LD `Organization` schema in `index.html`
- [ ] Add `public/sitemap.xml`
- [ ] Add `public/robots.txt`

#### 5.2 Accessibility
- [ ] Add skip-to-main `<a href="#main-content">` link (visually hidden, focus-visible)
- [ ] Check colour contrast — text on glass panels (add darker tint if needed)
- [ ] Verify `role="tablist"` / `role="tab"` / `aria-selected` on Varieties ✅
- [ ] Confirm all decorative SVGs have `aria-hidden="true"` ✅
- [ ] Test keyboard-only navigation (Tab / Shift+Tab / Enter / Space / Esc)
- [ ] Test with screen reader (NVDA on Windows)

#### 5.3 Performance
- [ ] Enable `font-display: swap` on Google Fonts import
- [ ] Add `fetchpriority="high"` on hero image
- [ ] Explicit `width` + `height` on all images (prevent layout shift)
- [ ] Run `vite build` and check bundle size
- [ ] Run Lighthouse (Chrome DevTools) → target mobile ≥ 90

---

### Phase 6 — Handover

- [ ] Final `README.md` — setup, env vars, seed, run, build
- [ ] Fill all `[CONFIRM]` placeholder values with real Globura data
- [ ] Change admin password from `ChangeMe123!`
- [ ] Add Google Analytics 4 or Plausible snippet
- [ ] Handover document for Globura (PDF or Markdown)
- [ ] Push all commits to remote repo

---

## Frontend File Tree

```
frontend/
├── public/
│   ├── favicon.svg            ✅
│   ├── og-image.png           ⬜
│   ├── sitemap.xml            ⬜
│   ├── robots.txt             ⬜
│   └── images/                ⬜ (real photos go here)
└── src/
    ├── main.jsx               ✅
    ├── App.jsx                ✅
    ├── index.css              ✅
    ├── styles/
    │   ├── tokens.css         ✅
    │   └── glass.css          ✅
    ├── components/
    │   ├── layout/
    │   │   ├── Blobs.jsx      ✅  ⬜ add pointer parallax
    │   │   ├── Navbar.jsx     ✅
    │   │   └── Footer.jsx     ✅
    │   ├── ui/
    │   │   ├── GlassCard.jsx  ✅  ⬜ add Framer tilt
    │   │   ├── Button.jsx     ✅
    │   │   └── Input.jsx      ✅
    │   ├── hero/
    │   │   └── AnimatedPineapple.jsx  ✅
    │   └── sections/
    │       ├── HeroSection.jsx        ✅  ⬜ Framer entrance
    │       ├── StorySection.jsx       ✅  ⬜ GSAP counter
    │       ├── VarietiesSection.jsx   ✅  ⬜ AnimatePresence panel
    │       ├── JourneySection.jsx     ✅  ⬜ GSAP scroll line
    │       ├── ValuesSection.jsx      ✅
    │       ├── GallerySection.jsx     ✅  ⬜ real images + lightbox
    │       └── ContactSection.jsx     ✅
    ├── pages/
    │   ├── Home.jsx           ✅
    │   └── NotFound.jsx       ✅
    ├── animations/            ⬜ gsap timelines, framer variants
    ├── hooks/
    │   ├── useScrollReveal.js ⬜
    │   └── useReducedMotion.js ⬜
    ├── services/
    │   └── api.js             ⬜ axios/fetch wrapper
    ├── schemas/
    │   └── inquiry.js         ✅
    └── content/
        ├── varieties.js       ✅
        ├── journey.js         ✅
        └── values.js          ✅
```

---

## Colour Reference

| Token | Hex |
|---|---|
| `--bg` | `#0B2C29` |
| `--sun` | `#FFC93C` |
| `--lime` | `#9BE564` |
| `--teal` | `#19C3C3` |
| `--coral` | `#FF6B6B` |
| `--violet` | `#C79BFF` |
| `--orange` | `#FF7B00` |

Variety accents: MD2 `#FFC93C` · Mauritius `#9BE564` · Kew `#FF8A5C`

---

## Content [CONFIRM] Checklist

- [ ] Hectares under cultivation
- [ ] Markets / regions served
- [ ] Certifications (GAP, ISO, HACCP, Organic — only real ones)
- [ ] Farming practices (only what is true)
- [ ] Processed product range (slices, juice, dried, jam, puree)
- [ ] Packaging specs (cartons, crates, min order qty)
- [ ] Company address, phone, email, WhatsApp
- [ ] Timeline milestones (founding year, first harvest, Anans brand launch)
- [ ] Team names, roles, bios, photos
- [ ] Partner / buyer logos (written permission required)

---

## Definition of Done

- [ ] All pages match spec; `[CONFIRM]` items filled
- [ ] Lighthouse mobile: Performance ≥ 90 · Accessibility ≥ 95 · SEO ≥ 95
- [ ] Works keyboard-only
- [ ] Works with `prefers-reduced-motion: reduce`
- [ ] Contact form end-to-end: validate → MongoDB → email
- [ ] 0 npm vulnerabilities
- [ ] Remote repo pushed

---

*Anans by Globura Pvt Ltd © 2026*

