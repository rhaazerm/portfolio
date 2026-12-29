# RHAAZERM — Kinetic Neo-Brutalist Vibe Coder Portfolio (Electric Cobalt Edition)

A scroll-choreographed, 12-section **Neo-Brutalist Swiss Editorial** developer portfolio built with **Vite 6, Tailwind CSS v4, Alpine.js, GSAP + ScrollTrigger, and Lenis** inertial scrolling—styled strictly in **Electric Cobalt (`#2563EB`), Cool Alabaster (`#F6F7F9`), Deep Obsidian (`#0B0F19`), and Soft Ice Blue (`#DBEAFE`)**.

---

## 12-Section Interactive & Scroll-Driven Architecture

1. **Floating Editorial Navbar:** Brand monogram + `RHAAZERM`, live email copy pill (`Open for remote & freelance`), smooth Lenis anchor navigation, CV modal trigger, and Electric Cobalt `Let's Build` CTA.
2. **Hero & Scroll-Scrubbed Flower Zoom Transition (`GSAP pin + scrub`):** Full-screen dark developer backdrop with giant `RHAAZERM` display title, split-tone `VIBE CODER`, and a 10-petal geometric SVG flower that centers on scroll, pops in tilted `PROMPT` / `BUILD` / `SHIP ✓` brutalist badges, and rotates `360°` while scaling `22x` into the Manifesto banner.
3. **Full-Bleed Electric Cobalt Manifesto Banner:** Scroll-scrubbed word-by-word illumination from `opacity: 0.25` to pure white `#FFFFFF`.
4. **Scroll-Shrinking Portrait to 45° Diamond Frame & Split Bio:** Pinned scroll transition shrinking the portrait container into a centered `45°` cobalt-bordered diamond flanked by `PROMPT FIRST` and `SHIP DAILY`, followed by a 4-column Electric Cobalt metrics row.
5. **Dual-Direction Split-Screen Billboard:** Opposite vertical parallax columns (`left ↓` / `right ↑`) behind `I BUILD SOFTWARE THAT FEELS LIKE MAGIC, NOT HOMEWORK.`.
6. **Interactive Capabilities Accordion (`BEYOND THE CODE.`):** 3 engineering pillars paired with an interactive clickable/hoverable services accordion and dynamic preview panel.
7. **Studio Statement, Kinetic Striped `V-I-B-E` Grid & Infinite Marquee:** 4 modular blocks with scroll-scrubbed horizontal stripe layers above a seamless infinite tech marquee ticker.
8. **Interactive Project Showcase Stage (`01 of 05` to `05 of 05`):** Oversized switcher list with a **45° diamond `clip-path` wipe transition**, live system architecture strip, GitHub links, and slide-over **Architecture Case Study Drawer** for all 5 Laravel & AI systems.
9. **`PLAYGROUND` Bento Grid:** 2-row asymmetric Bento grid showcasing mini-tools, experiments, and the bold `#2563EB` `PROMPT LESS. SHIP MORE.` card.
10. **`CLIENT NOTES` Carousel & Giant Split Watermark:** Interactive `1 of 3` endorsement carousel above the oversized `CLIENT` [badge] `NOTES` watermark.
11. **Interactive Contact Brief Builder (`LET'S VIBE SOMETHING REAL!`):** Brutalist `TELL ME ABOUT IT` form with selectable Budget & Timeline pills, instant confirmation + `mailto:` launch, email copy, and printable Resume/CV modal.
12. **Giant Editorial Footer with Live WITA Clock:** Live ticking `Asia/Makassar` (`WITA / UTC+8`) clock, `Back to top ↑` button, edge-to-edge giant `RHAAZERM` display wordmark, and solid `#2563EB` copyright bar.

---

## Personalization

Update your real email, GitHub username, LinkedIn URL, and deployed live demo URLs in one file:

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

- **Vercel / Netlify:** Build Command `npm run build`, Output Directory `dist`.
- **GitHub Pages:** Pre-configured via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
