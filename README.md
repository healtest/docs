# HealTest Documentation (`docs.healtest.dev`)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Static documentation site for **HealTest**, built with **Astro Starlight** and styled to match **"The Surgical NOC"** matte monochrome design system. Compiled output is pure static HTML, CSS, JavaScript, and an offline Pagefind search index in `dist/`—zero runtime backend, zero tracking cookies, and zero external font or search CDNs.

## Architecture & Hosting Boundary

- **Static-Only Off-Pi Hosting:** `docs.healtest.dev` builds directly from GitHub to **Cloudflare Pages** (recommended, €0) or **GitHub Pages** (€0). Do not host, proxy, or clone this repository on a Raspberry Pi 5 control-plane host.
- **Zero-Tracking Defaults:** Self-hosted Geist Sans and Geist Mono (`@fontsource-variable/geist` and `@fontsource-variable/geist-mono`), offline Pagefind search, and strict security headers in [`public/_headers`](./public/_headers).

## Local Development

### Prerequisites

- **Node.js 26 LTS** (or `>=22.23.4`) and **npm**

### Commands

```bash
# Install dependencies cleanly from package-lock.json
npm ci

# Start local dev server with live reload (http://localhost:4321)
npm run dev

# Run strict TypeScript check, Astro/Starlight build, Pagefind indexing, and link validation
npm run build

# Preview the compiled static dist/ output locally
npm run preview
```

## Zero-Cost Deployment

### Option A: Cloudflare Pages (Recommended — Applies `public/_headers`)

1. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select the **`HealTest/docs`** repository and configure the build:
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION=26`
3. Deploy the project—Cloudflare Pages automatically serves [`public/_headers`](./public/_headers) (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and strict `'self'` CSP) and [`public/robots.txt`](./public/robots.txt).
4. Attach the custom domain **`docs.healtest.dev`**:
   - Go to **Custom domains → Set up a custom domain → `docs.healtest.dev`**.
   - Cloudflare creates the proxied `CNAME` record (`docs` → `<project>.pages.dev`) and provisions TLS automatically.

### Option B: GitHub Pages (Fallback)

The CI workflow [`.github/workflows/ci-docs.yml`](./.github/workflows/ci-docs.yml) includes an opt-in `actions/deploy-pages@v4` job:

1. In GitHub repository settings, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Under **Settings → Secrets and variables → Actions → Variables**, create repository variable `ENABLE_GITHUB_PAGES` = `true`.
3. Configure custom domain `docs.healtest.dev` with a DNS `CNAME` record pointing to `healtest.github.io` and enforce HTTPS.

> **Note:** GitHub Pages ignores Cloudflare's `public/_headers` file. Prefer **Cloudflare Pages** when deploying `docs.healtest.dev` so strict CSP and frame-ancestors headers are enforced at the edge.

## CI Verification

Every pull request and push to `main` or `dev` runs [`.github/workflows/ci-docs.yml`](./.github/workflows/ci-docs.yml):

- `npm ci` on Node.js 26 LTS
- `astro check` strict TypeScript validation
- `astro build` with Starlight, Pagefind offline indexing, and `starlight-links-validator`
- `lychee --offline` validation over compiled HTML in `dist/`
- Automated checks blocking external font CDN links and private repository references

## License

Licensed under the [MIT License](./LICENSE).
