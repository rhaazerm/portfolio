# Personal Developer Portfolio — Full-Stack Laravel & AI Application Developer

A fast, zero-clutter, static personal developer portfolio built with **Vite 6, Tailwind CSS v4, and Alpine.js**, designed with a monochrome **Editorial Bento & Precision Engineering** aesthetic inspired by Linear, Vercel, and Stripe.

It showcases **5 production full-stack & AI Micro-SaaS systems** with category filters, interactive system architecture diagrams, dark/light mode persistence, one-click email copy, and a print-ready Resume/CV modal.

---

## Key Features

- **Editorial Monochrome Aesthetic (Light & Dark Mode):**
  - `#FAFAFA` light mode and `#09090B` dark mode with instant persistence (`localStorage` + `prefers-color-scheme`) and zero flash on reload.
  - Crisp `1px` hairline borders (`border-zinc-200` / `dark:border-zinc-800`), subtle hero dot-grid texture, `Inter` UI typography, and `JetBrains Mono` for technical metadata, specs, and code labels.
- **Asymmetric Engineering Capabilities Bento Grid:**
  - Highlights Backend & Queue Architecture, Multimodal & RAG AI Pipelines, Database Transaction Integrity, and Mobile-Ready Sanctum REST APIs & Embeddable Widgets.
- **Interactive 5-Project Case Study Showcase:**
  - Category filter pills (`All (5)`, `AI & Micro-SaaS (4)`, `Business Systems (1)`).
  - Structured cards featuring inline Architecture Flows, Problem → Engineering Solution breakdowns, System Specs, monospace Tech Stack tags, Live Demo buttons, and GitHub Repository links:
    1. **AI Receipt & Expense Tracker** (`ai-receipt-tracker`)
    2. **AI Resume & Cover Letter Tailor** (`ai-resume-tailor`)
    3. **AI Automated SEO Blog Generator** (`ai-seo-blog-generator`)
    4. **AI Customer Support RAG Chatbot** (`ai-rag-support-chatbot`)
    5. **POS & Retail Inventory Web Store** (`pos-inventory-store`)
- **Slide-Over System Architecture Drawer:**
  - Clicking any project opens a responsive slide-over drawer rendering a clean HTML/CSS/SVG layered system architecture diagram (`UI` → `Service` → `AI` → `Data`), engineering highlights, and repository links.
- **Printable Resume / CV Modal & Direct Contact:**
  - Clean `@media print` stylesheet that prints only the monochrome CV sheet when saving to PDF.
  - One-click Copy Email with toast feedback.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Build Tool** | Vite 6 (`base: './'` for universal static hosting) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Interactivity** | Alpine.js 3 |
| **Typography** | Inter + JetBrains Mono |
| **CI/CD** | Ready for Vercel, Netlify, or GitHub Pages (`.github/workflows/deploy.yml` included) |

---

## Personalizing Your Details

All personal details, GitHub username, email, live demo URLs, and project copy are centralized in a single file:

- Edit [`src/data.js`](src/data.js):
  - Update `profile.name`, `profile.initials`, `profile.email`, `profile.githubUsername`, and `profile.location`.
  - Add your deployed live URLs to each project's `demoUrl` field when deployed.

---

## Local Installation & Build

```bash
cd developer-portfolio
npm install
npm run dev       # Local dev server with HMR
npm run build     # Production static build -> ./dist
npm run preview   # Preview production build locally
```

---

## Deployment

### Vercel / Netlify
1. Import the `developer-portfolio` GitHub repository.
2. Build Command: `npm run build`
3. Output Directory: `dist`

### GitHub Pages
A GitHub Actions workflow is pre-configured in `.github/workflows/deploy.yml`. Push to `main` (or `master`) and enable **Settings → Pages → Source: GitHub Actions**.
