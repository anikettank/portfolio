# Aniket Tank — Creative Developer & 3D Portfolio

An interactive, Neo-Brutalist & 3D-driven personal portfolio for **Aniket Tank** (BCA — Full Stack Web Development & Mobile Applications), built with React, TypeScript, Three.js, GSAP ScrollTrigger, Framer Motion, and Lenis.

- **Production URL (Target):** https://anikettank.vercel.app
- **GitHub Repository:** https://github.com/anikettank/portfolio

---

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **3D Graphics:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Animation & Smooth Scroll:** GSAP + ScrollTrigger, Framer Motion, Lenis
- **Icons:** Lucide React
- **External APIs:** GitHub REST API (`api.github.com`), GitHub Contributions API (`github-contributions-api.jogruber.de`)
- **Hosting:** Vercel (`vercel.json`)

---

## Architecture Overview

- `src/App.tsx`: Root application coordinating Lenis smooth scrolling, GSAP ScrollTrigger background transitions, lazy-loaded 3D scenes, custom cursor, scroll progress rail, and intro curtain.
- `src/components/three/`:
  - `HeroIdentity3D.tsx`: Interactive 3D `AT` monogram sculpture with multi-speed orbital rings and `IntersectionObserver` loop pausing.
  - `ScrollStage3D.tsx`: Global scroll-choreographed 3D background sculptures and camera motion.
  - `IsometricWorld3D.tsx`: Orbitable stacked 3D cube tower synced with the Tech Stack section.
  - `LightingRig.tsx`: Procedural studio `<Lightformer>` lighting rig.
- `src/components/ui/`: `IntroCurtain.tsx`, `Navbar.tsx`, `CustomCursor.tsx`, `Magnetic.tsx`, `ScrollProgressRail.tsx`, `SectionDivider.tsx`, `SectionHeading.tsx`, `IdentityAvatar.tsx`.
- `src/components/sections/`: `HeroSection.tsx`, `AboutSection.tsx`, `TechStackSection.tsx`, `ProjectsSection.tsx`, `GitHubSection.tsx`, `ConnectSection.tsx`, `Footer.tsx`.
- `src/data/portfolio.ts`: Maintained configuration for all 5 projects (`ShareDish`, `MPLADS Sentinel`, `Sparsh Holidays`, `Decor and Props`, `Spendly`) and technology categories.
- `src/config/socials.ts`: Contact email (`anikettank2008@gmail.com`) and social profile links.

---

## Environment Variables

Copy `.env.example` to `.env` for optional configuration (never commit `.env`):

```env
VITE_LINKEDIN_URL=
VITE_CONTACT_EMAIL=anikettank2008@gmail.com
```

---

## Local Development

```bash
npm install
npm run dev
```

Run type-checking and production build:

```bash
npm run lint
npm run build
npm run preview
```

---

## Deployment on Vercel

`vercel.json` is pre-configured for Vite (`npm run build` -> `dist` output).

1. Import `https://github.com/anikettank/portfolio` into Vercel.
2. Set Framework Preset to **Vite**, Build Command to `npm run build`, Output Directory to `dist`.
3. Optionally configure `VITE_LINKEDIN_URL` and `VITE_CONTACT_EMAIL` in Vercel Project Settings -> Environment Variables.
4. Assign the production domain `anikettank.vercel.app` (if available on your Vercel account) and deploy `main`.

---

## SEO & Search Engine Discovery

- `index.html`: Canonical URL (`https://anikettank.vercel.app/`), Open Graph tags (`og-preview.png` 1200×630), Twitter Card tags, and Schema.org `WebSite` / `Person` / `ProfilePage` JSON-LD.
- `public/robots.txt`: Permits public crawling and links to `https://anikettank.vercel.app/sitemap.xml`.
- `public/sitemap.xml`: Canonical sitemap for `https://anikettank.vercel.app/`.
