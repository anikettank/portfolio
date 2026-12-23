# Aniket Tank — Immersive 3D Portfolio

A vibrant, light-themed 3D portfolio built with React, TypeScript, Vite, Tailwind CSS, Three.js (`@react-three/fiber`, `@react-three/drei`), GSAP ScrollTrigger, Framer Motion, and Lenis.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Add your personal portrait photo:
   Place your photo at `public/images/aniket.jpg`.

3. Configure optional social/contact links:
   Copy `.env.example` to `.env` and fill in:
   - `VITE_LINKEDIN_URL`
   - `VITE_LEETCODE_URL`
   - `VITE_CONTACT_EMAIL`

4. Run locally:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Deployment on Vercel

This repository includes `vercel.json` configured for Vite static builds (`dist` output). Connect the repository to Vercel and add your optional `VITE_*` environment variables in Project Settings.
