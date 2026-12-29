# RHAAZERM — Neo-Brutalist Swiss Editorial Developer Portfolio

A high-craft, scroll-driven **Neo-Brutalist Swiss Editorial** developer portfolio built with **Vite 6, Tailwind CSS v4, Alpine.js, GSAP + ScrollTrigger, and Lenis** smooth scrolling, styled in an **Electric Cobalt (`#2563EB`) & Cool Alabaster (`#F6F7F9`)** palette paired with Deep Obsidian (`#0B0F19`) and Soft Ice Blue (`#DBEAFE`).

---

## Key Features

- **Inertial Smooth Scroll & GSAP Choreography:**
  - Powered by **Lenis** synchronized with **GSAP ScrollTrigger** for butter-smooth scrolling, hero parallax, scroll-scrubbed manifesto typography, and `prefers-reduced-motion` accessibility.
- **Oversized Swiss Hero + 3D Cursor-Tilt Studio Card:**
  - Giant `Anton` display typography (`RHAAZERM — VIBE CODER`) layered behind an interactive 3D CSS/SVG perspective card that tilts smoothly with cursor movement.
- **Interactive Workflow Bloom (`PROMPT → BUILD → SHIP ✓`):**
  - Scroll-triggered geometric SVG bloom diagram synchronized with 3 clickable engineering stage cards (`01. Prompt & Architecture`, `02. Agentic Build`, `03. Refactor, Test & Ship`).
- **Full-Bleed Electric Cobalt Manifesto Banner (`#2563EB`):**
  - Word-by-word GSAP scroll-scrubbed reveal statement.
- **"Prompt First / Ship Daily" Split Bio & Metrics Strip:**
  - Center Swiss diamond-framed developer portrait slot flanked by crisp two-column engineering philosophy and a 4-column Electric Cobalt metrics row (`5+ Production Apps`, `48h MVP Prototypes`, `Laravel 12 + AI`, `100% Tested Code`).
- **Interactive Project Showcase Stage (`01 of 05` to `05 of 05`):**
  - Hover or click oversized project titles to switch the sticky live preview card, system flow strip, specs, Live Demo & GitHub links, and open the slide-over **Architecture Case Study Drawer** for all 5 Laravel & AI systems.
- **Kinetic 3D `V-I-B-E` Modular Grid & Seamless Tech Marquee:**
  - 4-column 3D flip cards in `#2563EB`, `#0B0F19`, `#DBEAFE`, and `#F6F7F9` above an infinite horizontal stack ticker.
- **Minimalist Contact & Printable Resume / CV Modal:**
  - One-click Copy Email pill with toast feedback, GitHub profile link, and `@media print` Resume/CV modal.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Build Tool** | Vite 6 (`base: './'` for Vercel, Netlify & GitHub Pages) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Motion & Smooth Scroll** | GSAP 3 + ScrollTrigger, Lenis |
| **Interactivity** | Alpine.js 3 |
| **Typography** | Anton (Display), Plus Jakarta Sans (Editorial Body), JetBrains Mono (Specs/Labels) |

---

## Personalization

Update all personal branding, email, GitHub username, and deployed `demoUrl` links in a single file:

- [`src/data.js`](src/data.js)

---

## Local Development & Build

```bash
cd developer-portfolio
npm install
npm run dev       # Local Vite dev server with HMR
npm run build     # Production static build -> ./dist
npm run preview   # Preview built site locally
```

---

## Deployment

- **Vercel / Netlify:** Connect this repository with Build Command `npm run build` and Output Directory `dist`.
- **GitHub Pages:** Pre-configured in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
