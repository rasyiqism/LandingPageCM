# Crediblemark Deployment Guide

Crediblemark is a static **Astro 7** bilingual site (EN at `/`, ID at `/id`) built with Bun and deployed to **GitHub Pages** via GitHub Actions.

## GitHub Pages Setup

1. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
2. Push to `master` to trigger `.github/workflows/deploy.yml`.
3. `actions/configure-pages@v5` automatically supplies `SITE_URL` and `BASE_PATH`:
   - Project URL (`https://rasyiqism.github.io/LandingPageCM/`): uses `BASE_PATH=/LandingPageCM`.
   - Custom domain (`https://crediblemark.com/`): uses `BASE_PATH=/`.

## Optional Environment Variables & Secrets

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `SITE_URL` | Variable | Auto (`origin`) / `https://crediblemark.com` | Override public site origin |
| `BASE_PATH` | Variable | Auto (`base_path`) / `/` | Override base path (e.g. `/LandingPageCM`) |
| `GH_APP_CLIENT_ID` | Variable / Secret | — | GitHub App Client ID (recommended — auto-mints 1h tokens per install via `actions/create-github-app-token@v3`) |
| `GH_APP_PRIVATE_KEY` | Secret | — | GitHub App private key (PEM) |
| `GH_TOKEN_CREDIBLEMARK` | Secret | — | Optional manual fine-grained PAT fallback for `crediblemark-official` |
| `GH_TOKEN_RASYIQISM` | Secret | — | Optional manual fine-grained PAT fallback for `rasyiqism` |
| `GH_TOKEN_RASYIQI` | Secret | — | Optional manual fine-grained PAT fallback for `rasyiqi-code` |
| `GH_PORTFOLIO_TOKEN` | Secret | — | Optional single classic PAT fallback covering all 3 accounts |
| `GH_HIDDEN_REPOS` | Variable | — | Comma-separated repository names to hide from `/portfolio` |

## Local Verification

```bash
bun install
bun run check
bun run build
bun run preview
```

To test a subpath build locally:

```bash
SITE_URL=https://rasyiqism.github.io BASE_PATH=/LandingPageCM bun run build
```
