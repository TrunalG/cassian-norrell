# Project Tracker — Cassian Norrell Exact Replica

**Reference Website:** [https://cassnor.framer.website/](https://cassnor.framer.website/)  
**Target:** Exact 1:1 visual, typographic, layout, copy, route, and animation parity with the reference Framer site.

---

## 1. Status Overview

| Phase | Status | Notes |
| :--- | :--- | :--- |
| Current Codebase Audit | Done | Audited `app/page.tsx`, `app/globals.css`, `app/layout.tsx`, `package.json`, `next.config.mjs` |
| Live Reference Inspection | Done | Inspected `https://cassnor.framer.website/` end-to-end via Chrome DevTools |
| Tech Stack Upgrade | Done | Installed `motion`, `lenis`, and `geist` local font package |
| Design Tokens & Typography | Done | Matched `#000000` / `#FFFFFF` / `#E5E7EB` palette and exact `Geist` + `Geist Mono` scales |
| Multi-Page Routes & Content | Done | Built `/works`, `/works/[slug]`, `/about`, `/contact`, `/legal/terms-of-service`, `/legal/privacy-policy` |
| Animations & Interactions | Done | Split-char scroll blur reveal, sticky scroll-expanding showreel, card corner-bracket hover, FAQ chevron accordion, live clock, inverted marquee |

---

## 2. What We Already Have (Current Codebase)

Inspected in `app/page.tsx`, `app/globals.css`, `app/layout.tsx`, and `package.json`:

- **Framework:** Next.js `16.4.6` (App Router), React `19`, TypeScript `5.7.3`, Tailwind CSS `v4.3.3`, `shadcn` (`@base-ui/react`), `lucide-react`, `tw-animate-css`.
- **Media Assets:** The Hero video (`OkFJ1jaWFt0bE4PnFt7S2IOvA.mp4`), Showreel video (`As8Zelyphu18fIUuYQNJdR5f2o.mp4`), and all 6 project images/videos from `framerusercontent.com` are already wired in `app/page.tsx`.
- **Section Skeletons:** All 8 main homepage sections exist in `app/page.tsx` (`Header`, `Hero`, `Behind The Work`, `Selected Work`, `The Hype Is Reel`, `Why Choose Us`, `Our Services`, `FAQ`, `Footer`) with basic responsive CSS in `app/globals.css`.

---

## 3. Exact Gap Analysis: Current Site vs. `https://cassnor.framer.website/`

### A. Routes & Multi-Page Architecture
- [ ] **Current:** Single-page `app/page.tsx` using `#index`, `#works`, `#about`, `#contact` anchor links.
- [ ] **Reference:** Full multi-page App Router structure:
  - `/` (Index / Home)
  - `/works` (`WE LISTEN. WE CRAFT. WE DELIVER.` + `Selected Work [12]`)
  - `/works/[slug]` (Case study detail pages: `silent-craft`, `urban-shadow`, `echoes`, `midnight-run`, `neon-pulse`, `the-artisan` with full-width hero image, 2-line synopsis, 3-column metadata `Client / Role / Years`, and multi-image gallery)
  - `/about` (`ABOUT ME` bio, `ROLL` philosophy mentioning `The North Face, Jordan, UFC, Black Diamond, and SAQ`, and `BEHIND THE SCENES` 9-photo gallery)
  - `/contact` (`GOT A VISION? WE'VE GOT CAFFEINE AND EMOTIONAL AVAILABILITY.`, `EMAIL ME`, `CALL ME`)
  - `/legal/terms-of-service` & `/legal/privacy-policy`

### B. Typography & Color Tokens
- [ ] **Fonts:** Load `Geist` (sans) and `Geist_Mono` via `next/font/google` in `app/layout.tsx` (currently using `Arial` and unimported `'Geist Mono'`).
- [ ] **OpenType Features:** Enable `"blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on` on `Geist` headings.
- [ ] **Exact Type Scale:** `h1` `90px` (1.1em), `h3` `51px` (1.4em), `h4` `38px` (1.4em), `h6` `21px` (1.4em), body/mono `16px` uppercase `Geist Mono` (1.2em).
- [ ] **Colors:** Switch from `#050505` / `#0d0e0f` / `#17627b` to pure `#000000` background, `#FFFFFF` primary text, `#E5E7EB` hover/secondary light, and inverted `#FFFFFF` bg / `#000000` text for the footer marquee.

### C. Section-by-Section Layout, Copy & Animation Gaps
- [ ] **Navbar:** Use `16px` uppercase `Geist Mono` links routing to `/`, `/works`, `/about`, `/contact` with active route underline.
- [ ] **Hero:**
  - Keep 4-column vertical hairline grid + bottom-left `└` corner bracket + centered translucent `+` crosshair badge (decorative focal point, not a blur toggle button).
  - Implement per-character split text on the subheading (`Filmmaker and Director Creating Cinematic Stories for Brands and Artists`).
- [ ] **Behind The Work (`BEHIND THE WORK`):**
  - Implement per-character split text with **scroll-driven blur-to-sharp reveal** (`filter: blur(...)` → `0px` and opacity reveal on scroll).
- [ ] **Selected Work `[12]`:**
  - Link each card to `/works/[slug]` instead of `#contact`.
  - Match exact hover state: swap to secondary preview still, reveal **4 white L-shaped corner brackets (`┌ ┐ └ ┘`)**, show **centered translucent `+` badge**, and reveal **bottom-left title + bottom-right client name** overlaid on the card.
- [ ] **Showreel (`THE HYPE IS REEL`):**
  - Replace static 2-column split with centered sticky/fading `THE HYPE IS REEL` H1, a **sticky scroll-expanding video container** (scales up smoothly as you scroll), and bottom H4 caption.
- [ ] **Why Choose Us (`WHY CHOOSE US`):**
  - Align the 2×2 grid (`001`–`004`) into columns 2 & 3 of a 3-column layout (shifted right), with `Geist Mono` `16px` uppercase descriptions. (Also note `002` copy in reference says *"PLACE THE CAR IN A CONTEXT"*).
- [ ] **Our Services (`OUR SERVICES`):**
  - Match vertical stack of 6 service blocks (`H4` title + uppercase `Geist Mono` description) instead of horizontal 4-column table rows.
- [ ] **FAQ (`FAQ`):**
  - Update answers to match exact reference copy (e.g., ProRes / H.264 / H.265, 3–4 weeks timeline, etc.).
  - Use `⌄` / `⌃` chevron toggle with smooth `motion` height/opacity `AnimatePresence` transition.
- [ ] **Footer:**
  - 3-column upper grid (`MENU` + `SOCIAL` in Col 1, `GET IN TOUCH` in Col 2, right-aligned `CASSIAN NORRELL / DIRECTOR / FILMS • COMMERCIALS • NARRATIVE` in Col 3).
  - Middle row: **live ticking `HH:MM:SS` clock + `CALIFORNIA, USA`** on left, `TERM OF USE ↗` & `PRIVACY POLICY ↗` centered.
  - Full-width inverted (`#FFFFFF` bg / `#000000` text) continuous horizontal marquee: `CASSIAN NORRELL®` (`90px` Geist).
  - Bottom bar: `© 2026 CASSIAN NORRELL`.

---

## 4. Technology Requirements (POV)

To achieve **1:1 Framer parity** in Next.js:
1. **`motion` (Framer Motion):** Core requirement—Framer itself runs on Framer Motion. Needed for `useScroll` + `useTransform` (sticky expanding showreel, scroll-driven character blur reveal), `whileInView`, and `AnimatePresence` (FAQ accordion & page transitions).
2. **`lenis`:** Smooth inertial scrolling matching Framer's scroll feel.
3. **`next/font/google`:** Built-in `Geist` and `Geist_Mono` loading with CSS variables and zero layout shift.
4. **Modular Architecture:** Split `app/page.tsx` into reusable components (`Navbar`, `Hero`, `SplitBlurText`, `SelectedWork`, `ShowreelSection`, `WhyChooseUs`, `Services`, `FAQ`, `Footer`, `SmoothScroll`) and a shared `data/projects.ts` for both `/` and `/works/[slug]`.
