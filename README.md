# Cassian Norrell — Filmmaker & Director Portfolio

A Next.js (App Router) recreation of the **Cassian Norrell** cinematic portfolio ([https://cassnor.framer.website](https://cassnor.framer.website)).

## Tech Stack

### Currently Installed
- **Framework:** Next.js `16.4.6` (App Router)
- **UI Library:** React `19` + TypeScript `5.7.3`
- **Styling:** Tailwind CSS `v4.3.3` (`@tailwindcss/postcss`), `tw-animate-css`, `shadcn` (`@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge`)
- **Icons:** `lucide-react`
- **Analytics:** `@vercel/analytics`

### Planned / Recommended Additions (for Framer Parity)
- **Animations & Scroll Physics:** `motion` (Framer Motion) for spring physics, scroll-linked transforms (`useScroll`, `useTransform`), `whileInView` reveals, and `AnimatePresence` transitions
- **Smooth Scrolling:** `lenis` for inertia-based smooth scrolling matching Framer's feel
- **Typography:** `next/font/google` (e.g., `Geist_Mono` / exact sans-serif & mono fonts from the reference site)
- **Media / Video Controls:** Custom showreel lightbox/modal player with audio toggle & progress controls

## Project Structure

```text
├── app/
│   ├── globals.css      # Global styles, CSS variables, section layouts & responsive rules
│   ├── layout.tsx       # Root layout, metadata, viewport, analytics
│   └── page.tsx         # Main landing page (Header, Hero, Intro, Works, Hype, Why, Services, FAQ, Footer)
├── components/
│   └── ui/
│       └── button.tsx   # shadcn/base-ui button primitive
├── lib/
│   └── utils.ts         # cn() class merging utility
├── public/              # Static icons & placeholder assets
├── PROJECT_TRACKER.md   # Detailed gap analysis, checklist, and implementation roadmap
└── README.md            # Project overview and setup instructions
```

## Getting Started

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts
- `pnpm dev` — Start development server
- `pnpm build` — Create production build
- `pnpm start` — Run production server
