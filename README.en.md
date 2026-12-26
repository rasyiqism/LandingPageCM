<div align="center">
  <img src="public/logo-mark.webp" alt="Crediblemark Logo" width="64" />

  <h1>Crediblemark</h1>
  <h3>Digital Systems Consultancy & Agency Website</h3>

  [![Astro](https://img.shields.io/badge/Astro-7.5-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
  [![Tailwind](https://img.shields.io/badge/Tailwind-4.2-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
</div>

---

## What is Crediblemark?

**Crediblemark** is a bilingual static site (English at `/`, Indonesian at `/id`) built with **Astro 7** and deployed to **GitHub Pages** via GitHub Actions.

### Key Features
- **Bilingual EN / ID**: static Astro routing with `hreflang` and first-visit locale detection.
- **3-Column GitHub Portfolio**: pulls public repos (and read-only private metadata via `GH_PORTFOLIO_TOKEN`) from `crediblemark-official`, `rasyiqism`, and `rasyiqi-code` at build time.
- **Client Archive**: 29 optimized client logos in original brand colors with an interactive cursor lens on desktop.
- **Service & Pricing Pages**: dedicated pages for Marketing Websites, E-Commerce, Custom Systems, and Digital Clinic.
- **Direct WhatsApp CTAs**: zero backend, zero database.

---

## Tech Stack

| Component | Technology |
| :--- | :--- |
| **Framework** | Astro 7.5 (Static Output) |
| **Styling** | Tailwind CSS 4.2 |
| **Font** | Inter Variable (`@fontsource-variable/inter`) |
| **Hosting** | GitHub Pages via GitHub Actions |
| **Runtime** | Bun |

---

## Quick Start

```bash
bun install
bun run dev
```

Typecheck and production build:

```bash
bun run check
bun run build
bun run preview
```

See [DEPLOY.md](DEPLOY.md) for GitHub Pages deployment details.

---

## License
Licensed under the **MIT License**.

---

<div align="center">
  <a href="README.md">Indonesian Version</a> | <a href="DEPLOY.md">Deployment</a> | <a href="mailto:support@crediblemark.com">Support</a>
</div>
