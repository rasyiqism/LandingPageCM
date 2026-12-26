<div align="center">
  <img src="public/logo-mark.webp" alt="Crediblemark Logo" width="64" />

  <h1>Crediblemark</h1>
  <h3>Website Agency & Konsultan Sistem Digital</h3>

  [![Astro](https://img.shields.io/badge/Astro-7.5-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
  [![Tailwind](https://img.shields.io/badge/Tailwind-4.2-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
</div>

---

## Apa itu Crediblemark?

**Crediblemark** adalah situs statis bilingual (Inggris di `/`, Indonesia di `/id`) yang dibangun dengan **Astro 7** dan di-deploy ke **GitHub Pages** melalui GitHub Actions.

### Fitur Utama
- **Bilingual EN / ID**: routing statis Astro dengan `hreflang` dan deteksi bahasa awal untuk pengunjung baru.
- **Portfolio GitHub 3 Kolom**: menarik daftar repo publik (dan metadata read-only repo privat via `GH_PORTFOLIO_TOKEN`) dari `crediblemark-official`, `rasyiqism`, dan `rasyiqi-code` saat build.
- **Arsip Klien**: 29 logo klien teroptimasi dengan warna asli dan tampilan lensa interaktif di desktop.
- **Kalkulator Estimasi & Layanan**: halaman terpisah untuk Website Marketing, E-Commerce, Custom Systems, dan Klinik Digital.
- **Konversi WhatsApp**: seluruh CTA diarahkan langsung ke WhatsApp tanpa backend atau database.

---

## Tech Stack

| Komponen | Teknologi |
| :--- | :--- |
| **Framework** | Astro 7.5 (Static Output) |
| **Styling** | Tailwind CSS 4.2 |
| **Font** | Inter Variable (`@fontsource-variable/inter`) |
| **Hosting** | GitHub Pages via GitHub Actions |
| **Runtime** | Bun |

---

## Panduan Cepat

```bash
bun install
bun run dev
```

Validasi & build produksi:

```bash
bun run check
bun run build
bun run preview
```

Lihat panduan deployment lengkap di [DEPLOY.md](DEPLOY.md).

---

## Lisensi
Proyek ini dilisensikan di bawah **Lisensi MIT**.

---

<div align="center">
  <a href="README.en.md">English Version</a> | <a href="DEPLOY.md">Deployment</a> | <a href="mailto:support@crediblemark.com">Support</a>
</div>
