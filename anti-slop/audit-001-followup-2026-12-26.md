# Antislop Audit #001 — Follow-Up Verification Report

- **Date:** 2026-12-26
- **Baseline:** [`audit-001-2026-12-26.md`](./audit-001-2026-12-26.md) (56 findings: 25 HIGH, 18 MEDIUM, 13 LOW)
- **Verification scope:** Static source sweeps, `astro check`, `astro build`, `dist/` HTML/SVG/heading/sitemap parser, and computed WCAG 2.x ratios (`contrast-check.py`).
- **Build Result:**
  - `bun run check`: **36 files — 0 errors, 0 warnings, 0 hints** (exit 0)
  - `bun run build`: **11 pages built in 1.71s** (exit 0)
  - `sitemap-0.xml`: **9 canonical URLs** (`/`, `/contact/`, `/custom-systems/`, `/guarantee/`, `/klinik-digital/`, `/portfolio/`, `/privacy/`, `/terms/`, `/website-bisnis/` — redirect shims `/wordpress` & `/web-repair` excluded)
  - Disk sizes: `public/` = **180K**, `dist/` = **1.1M**, `public/og-image.jpg` = **74K** (down from ~435 KB)

---

## Automated Regression Sweeps (`src/` + `dist/`)

| Check | Result | Evidence |
| --- | --- | --- |
| Em dashes (`—`) | **PASS** | 0 matches in `src/` |
| `text-zinc-500` | **PASS** | 0 matches in `src/` |
| Banned loops / grids (`animate-ping`, `animate-bounce`, `animate-nebula`, `bg-grid-travel`, `animate-pulse-glow`, `animate-text-shimmer`, `animate-float-rotate`, `animate-pulse`) | **PASS** | 0 matches in `src/` |
| `backdrop-blur` (R-10 dose cap ≤ 2) | **PARTIAL** | 4 matches: `Header.astro:30` (intentional) + 3 leftover hits in `contact.astro:124`, `portfolio.astro:75,167` |
| External Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) | **PASS** | 0 matches — self-hosted `@fontsource-variable/inter` |
| Unverified testimonials (`Andi Wijaya`, `Sari Puspita`, `Budi Hartono`) | **PASS** | 0 matches in `src/` |
| Unsourced claims / identity leaks (`CWV 90+`, `Lighthouse 95+`, `kebal`, `zero downtime`, `tanpa downtime`, `SLA 24/7`, `portal klien`, `Akun Pengguna`, `tim ahli`, `Slot terbuka`, `tim kami`, `agensi`, `jasa WordPress murah`, `source code and database`) | **PASS** | 0 matches in `src/` |
| Dead links (`href="#"`, `href=""`) | **PASS** | 0 matches in `src/` |
| Dead exports / unused `*En` keys | **PASS** | 0 matches in `src/` |
| Extra decorative colors (`blue`, `purple`, `sky`, `violet`) | **PASS** | 0 matches in `src/` |
| `overflow-x-hidden` | **PASS** | 0 matches in `src/` (replaced with `overflow-x-clip`) |
| White on `#a67c00` | **PASS** | 0 matches in `src/` (replaced with `bg-brand-yellow text-black`, 12.12:1) |
| `dist/` HTML integrity (9 canonical pages) | **PASS** | All 9 have `title`, `description`, `canonical`, exactly 1 `<h1>`, **0 skipped headings**, **0 broken links**, **0 broken assets**, **0 `<img>` without dimensions**, **0 `<svg>` without `aria-hidden="true"`** |
| `portfolio.astro` external OG image | **PASS** | `width="1200"`, `height="630"`, and `error` fallback verified |

### WCAG 2.x Contrast Verification (`contrast-check.py`)
- `#a1a1aa` (`zinc-400`) on `#000000` / `#030303` / `#09090b` / `#0a0a0a` / `#18181b`: **8.19 / 8.05 / 7.76 / 7.72 / 6.91:1 — PASS (AA normal)**
- `#000000` on `#EFBF04` & `#EFBF04` on `#000000` / `#09090b` / `#18181b`: **12.12 / 11.49 / 10.23:1 — PASS (AA normal)**
- Interactive resting border note (**PARTIAL** for R-25 non-text 3.0:1):
  - `border-zinc-500` (`#71717a`) on `#000000`: **4.35:1 — PASS**
  - `border-zinc-600` (`#52525b`) on `#000000`: **2.72:1 — slightly below 3.0:1**
  - `border-zinc-700` (`#3f3f46`) on `#000000`: **2.01:1 — below 3.0:1**

---

## Status of All 56 Findings

### HIGH — Hard Gate
| # | Rule | Status | Notes |
| ---: | --- | --- | --- |
| 1 | R-02 | **FIXED** | 0 em dashes across `src/` |
| 2 | R-03 | **FIXED** | `min-h-[44px]`/`min-w-[44px]` applied across Header, Footer, Hero, PricingCalculator, portfolio, QuickDiagnosis |
| 3 | R-03 | **FIXED** | `safe-area-inset-bottom` added on `#mobile-sticky-cta` & `PricingCalculator` summary bar; reserve padding added on `Footer.astro` & `PricingCalculator` |
| 4 | R-03 | **FIXED** | `About.astro` `iso-stage` converted to native click/tap/keyboard `<button aria-expanded>` toggle |
| 5 | R-03 | **FIXED** | Intermediate tablet breakpoints (`sm:grid-cols-2 lg:grid-cols-3`, fluid `FinancialLogic`, stacked `QuickDiagnosis` step 2 on mobile) |
| 6 | R-03 | **FIXED** | Tighter mobile padding (`py-14 md:py-24`) across sections and secondary pages |
| 7 | R-03 | **FIXED** | `overflow-x-hidden` replaced with `overflow-x-clip` in `BaseLayout.astro` |
| 8 | R-17 / R-36 | **FIXED** | All unsourced CWV/Lighthouse/uptime/SLA/OWASP/`Slot terbuka` claims removed or scoped to real terms |
| 9 | R-17 / R-36 | **FIXED** | `Testimonials.astro` reframed honestly as `Contoh Pola Solusi` (removed `"proyek nyata"`) |
| 10 | R-18 / R-38 | **FIXED** | Placeholder testimonials removed (`TESTIMONIALS = []`); 5-star UI removed when unverified |
| 11 | R-23 | **FIXED / MANUAL CHECK NEEDED** | `public/og-image.jpg` compressed to **74 KB**; owner should still visually confirm rights/approval for `expert.webp`, `logo.webp`, and `og-image.jpg` |
| 12 | R-25 | **FIXED** | 0 `text-zinc-500` left; all promoted to `text-zinc-400` (**6.91–8.19:1 PASS**) |
| 13 | R-25 | **FIXED** | Active category chip switched to `bg-brand-yellow text-black` (**12.12:1 PASS**) |
| 14 | R-25 | **PARTIAL** | `border-zinc-500` (**4.35:1**) passes, but `border-zinc-600` (**2.72:1**) and `border-zinc-700` (**2.01:1**) remain slightly below 3.0:1 non-text threshold on some interactive controls (`Header.astro`, `FaqAccordion.astro`, `contact.astro`) |
| 15 | R-27 | **FIXED** | `portfolio.astro` adds `error` fallback card for external GitHub OG images |
| 16 | R-28 | **FIXED** | Stale WP-only FAQ rewritten, `"and"` leak fixed, unused `*En` duplicate fields removed |
| 17 | R-32 | **FIXED** | `#solutions-toggle` dropdown has ArrowUp/ArrowDown cycling, `focusout` close, `Escape` close + focus restore, crisp `focus-visible` ring |
| 18 | R-32 | **FIXED** | Solid `focus-visible:ring-brand-yellow` in `FaqAccordion` & `PricingCalculator`; nested `<div role="button">` + `<a>` replaced with `<article>` + `<button>` + sibling `<a>` |
| 19 | R-38 | **FIXED** | Solo founder voice standardized; `"tim ahli"`, `"tim kami"`, `"portal klien"`, `"Akun Pengguna"` removed |
| 20 | R-38 | **FIXED** | Dead exports `PROMOSI_CONTENT` and `INCLUDED_FEATURES` removed |
| 21 | R-39 | **FIXED** | Base-layer `cursor: pointer`, `cursor: not-allowed`, and `:focus-visible` rules added in `src/styles/global.css` |
| 22 | R-39 | **FIXED** | 0 skipped heading levels across all 9 canonical built HTML pages |
| 23 | R-39 | **FIXED** | 0 decorative `<svg>` elements missing `aria-hidden="true"` across all 11 built HTML pages |
| 24 | R-39 | **FIXED** | Skip link `<a href="#main">` added before `<header>` and `id="main"` added on `<main>` |
| 25 | R-40 | **FIXED** | Self-hosted `@fontsource-variable/inter` (0 Google Fonts requests); `width="1200" height="630"` on `portfolio.astro` OG `<img>` |

### MEDIUM — Purpose-Gate
| # | Rule | Status | Notes |
| ---: | --- | --- | --- |
| 26–29 | R-01 | **FIXED** | Blue/nebula/yellow blur orbs and top gradient stripe removed |
| 30–32 | R-04 | **FIXED** | Sparkle icons removed; Unicode `✓`/`×`/`→` decorative bullets replaced |
| 33–34 | R-06 | **KEPT AS INTENTIONAL / FIXED** | `Inter` self-hosted and documented in `global.css` (`R-06` justification recorded) |
| 35 | R-07 | **FIXED** | `bg-grid-travel` and stock background grids/dots removed |
| 36 | R-08 | **FIXED** | Decorative arrows stripped from primary WhatsApp action buttons |
| 37 | R-09 | **FIXED** | Redundant eyebrow capsule pills and pulsing dots removed |
| 38 | R-10 | **PARTIAL** | Removed from mobile sticky bar and landing cards, but 3 residual `backdrop-blur` classes remain in `contact.astro:124`, `portfolio.astro:75`, and `portfolio.astro:167` |
| 39 | R-12 | **FIXED** | Elevation flattened; single focal offset shadow kept on Hero portrait frame |
| 40 | R-13 | **FIXED** | Stacked glows removed across CTA/cards/headlines/SVGs |
| 41 | R-14 | **FIXED** | Copy-paste card grids replaced with varied ruled strips, flagship+compact splits, and timelines |
| 42 | R-19 | **FIXED** | All endless looping animations (`animate-ping`/`pulse`/`bounce`/`nebula`/`float-rotate`/`pulse-glow`/`text-shimmer`) removed |
| 43 | R-39 | **FIXED** | `aria-current="page"` added on active desktop & mobile nav links |

### LOW — Quality Locks & Notes
| # | Rule | Status | Notes |
| ---: | --- | --- | --- |
| 44–46 | R-05 | **FIXED** | Asymmetric `website-bisnis` deliverables, diagnostic triage `klinik-digital`, varied home section rhythm |
| 47 | R-11 | **FIXED** | Standardized radius scale |
| 48 | R-15 | **FIXED** | Generic CTAs replaced with context-specific action labels |
| 49 | R-16 | **FIXED** | Empty buzzwords replaced with concrete engineering descriptions |
| 50 | R-21 | **KEPT AS INTENTIONAL** | Fixed obsidian `#000`/`#EFBF04` editorial dark theme documented in `src/styles/global.css` |
| 51 | R-29 | **FIXED** | Zero `blue`/`purple`/`sky`/`violet` classes remain; palette anchored on neutral zinc/white + `#EFBF04` |
| 52 | R-30 | **FIXED** | `website-bisnis.astro` and `klinik-digital.astro` now have genuinely distinct layouts |
| 53 | R-31 | **FIXED** | Fake live-status `Slot terbuka` dot removed |
| 54 | R-36 | **FIXED** | Copy tells (`"30 detik"`, negative parallelism, boilerplate fluff) tightened |
| 55 | R-39 | **KEPT AS INTENTIONAL** | Redirect shims (`/wordpress`, `/web-repair`) retained with `noindex` + canonical, excluded from sitemap |
| 56 | R-35 | **MANUAL CHECK NEEDED** | Static checks + build verified; live browser click-through across 320 / 375 / 768 / 1024 / 1440px viewports still needs to be run before production sign-off |

---

## Updated Delivery Gate (Blocks 1–4)

- **Block 1 (Hard Gate):** **PASS** on R-02, R-03 (static), R-17, R-18, R-24, R-26, R-27, R-28, R-32, R-33, R-34, R-36, R-37, R-38, R-39, R-40.
  - **2 residual follow-ups:** R-25 non-text border contrast (`border-zinc-600` 2.72:1 / `border-zinc-700` 2.01:1 on `#000` -> promote interactive borders to `border-zinc-500` 4.35:1) and R-35 live browser click-through + R-23 owner visual sign-off on brand assets.
- **Block 2 (Purpose-Gate):** **PASS** on R-01, R-04, R-06, R-07, R-08, R-09, R-12, R-13, R-14, R-19, R-22.
  - **1 residual follow-up:** R-10 `backdrop-blur` still present in `contact.astro:124` and `portfolio.astro:75,167` (4 total including `Header.astro:30`).
- **Block 3 (Liveliness):** **PASS** — `ENERGY 2 / RHYTHM 3 / MOTION 1` dial documented in `global.css`, strong focal hierarchy, restrained `#EFBF04` accent, clear black/yellow identity motif.
- **Block 4 (Craftsmanship & Quality Locks):** **PASS** across C-1..C-5 (static), R-05, R-11, R-15, R-16, R-20, R-21, R-29, R-30, R-31.
