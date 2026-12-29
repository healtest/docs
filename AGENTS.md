# AGENTS.md — HealTest Documentation (`docs.healtest.dev`)

`HealTest/docs` is the MIT-licensed static documentation site for **HealTest** (`https://docs.healtest.dev`), built with **Astro Starlight** and styled to match HealTest's dark-first **"The Surgical NOC"** monochrome design system (`core/DESIGN.md`).

*(Phase 2 scaffold & content roadmap: `US-P2-16`–`US-P2-20`.)*

## Architecture & Hosting Boundary (CRITICAL)
- **Zero-Cost Off-Pi Static Deployment:** This repository compiles strictly to static HTML/CSS/JS in `dist/` and deploys directly from GitHub to **Cloudflare Pages** or **GitHub Pages** (€0, zero runtime backend).
- **NEVER host, proxy, or clone `HealTest/docs` on the Raspberry Pi 5.**

## Directory Map (Target Phase 2 Layout)
- `LICENSE` — MIT License (preserve untouched).
- `astro.config.mjs` — Astro 7 + `@astrojs/starlight` config (`site: 'https://docs.healtest.dev'`, sidebar structure, offline Pagefind search, `starlight-links-validator`, `@fontsource-variable/geist` & `@fontsource-variable/geist-mono`).
- `src/content.config.ts` — Astro content collection config using `docsLoader()` and `docsSchema()`.
- `src/styles/surgical-noc.css` — Dark-first and light-inverted CSS custom properties matching `core/DESIGN.md`.
- `src/assets/icon.svg` — Orthogonal dual-pillar + central healing-cross brand mark (sourced from `core/dashboard/public/icon.svg`).
- `src/content/docs/` — Documentation pages:
  - `index.mdx` — Docs landing page.
  - `getting-started/{architecture,quickstart}.mdx` — Control Plane vs. Open-Edge Data Plane & 2-Minute Sandbox Quickstart.
  - `agent/{installation,wire-protocol}.mdx` — Docker/Compose/`systemd` installation, env var table, and `pkg/protocol` v1.0 wire reference.
  - `security/safety-model.mdx` — Flagship trust page (Linux capabilities, outbound-only `wss://`, 15s dead-man's switch, `127.0.0.0/8` & `::1/128` loopback denylists, maintenance windows, RBAC, FRR GPL-2.0 separation).
  - `reference/fault-catalog.mdx` — Network, Host Resource, and L7 Dependency fault catalog.
  - `guides/{scenarios-and-ci-gates,compliance-and-observability}.mdx` — Scenarios, steady-state assertions, CI Chaos Gate, DORA/NIS2/ISO 27001/SOC 2 evidence packs, audit hash chain, Prometheus/OTLP/SIEM/alerting.
- `public/{_headers,robots.txt,favicon.svg}` — Cloudflare Pages security headers (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, strict CSP) and crawler rules.
- `.github/workflows/ci-docs.yml` — Node 26 build + broken-link validation + static Pages deployment.

## Setup, Build & Verification Commands
- Install & dev server: `npm install && npm run dev`
- Production build (typecheck + Starlight bundle + Pagefind + broken-link check): `npm run build`
- Local static preview: `npm run preview`

## Design System & Copywriting Conventions
- **Surgical NOC Palette (`core/DESIGN.md`):** Matte monochrome dark-first surfaces (`#09090b` canvas, `#0f0f12` panel/sidebar, `#18181b` elevated, `#27272a` 1px hairlines/active pill, `#f4f4f5` Chalk Ink, full light-mode inversion `#f8fafc`/`#ffffff`). Reject glassmorphism on static cards, neon glows, and decorative color chrome.
- **Telemetry-Only Accents:** Use Emerald (`#34d399`), Amber (`#fbbf24`), and Rose (`#fb7185`) strictly for status/safety callouts and warnings.
- **Typography:** Self-hosted Geist Sans and Geist Mono only (zero external Google Fonts CDN calls); use monospace for CLI commands, env vars, IPs, JSON payloads, and `tc`/`iptables`/`vtysh` syntax.
- **SRE Terminology:** Use standard SRE fault titles (`Inject Latency`, `Packet Loss (20%)`, `Bandwidth Cap (tbf)`, `Packet Corruption (5%)`, `Packet Duplication`) paired with clear plain-English explanations.
- **Truthfulness (`core/PRODUCT.md`):** Never fabricate customer logos, user quotes, third-party case studies, production SLA benchmarks, or unlaunched commercial pricing tiers.

## Guardrails & Definition of Done
- **Skills & `ponytail`**: Check available skills before starting a task and load any relevant skill (including `impeccable` / `web-design-guidelines` for layout/styling changes, and `ponytail` to avoid bloat).
- **Zero Cookies & Zero Trackers**: Never add Google Analytics, third-party telemetry scripts, external search SaaS (use built-in offline Pagefind), or tracking cookies.
- **Strict Confidentiality**: NEVER link to the private `HealTest/core` repository. Never document Cloudflare WAF rules or edge rate-limit internals. Never include real personal emails, real public IPs, or real API keys (use `example.com`, RFC 5737 / `10.10.10.x` lab IPs, and `<YOUR_AGENT_API_KEY>` placeholders).
- **CLI Secret Hygiene**: Every `healtest-cli` and GitHub Actions example MUST pass secrets via the `HEALTEST_API_KEY` environment variable—NEVER via `--api-key` CLI flags.
- **FRRouting GPL-2.0 Separation**: Always describe FRRouting accurately as container-isolated in `HealTest/sandbox` and CLI-only (`vtysh`) in `HealTest/chaos-agent`.
- **Keep `AGENTS.md` Dynamic**: Update this file whenever sidebar sections, tooling, plugins, or CI workflows change.
- **Before Finishing Any Task**: Run `npm run build` (ensuring zero TypeScript errors and zero broken internal links) and verify zero links reference `HealTest/core`.

## Git Commit Output Rule
- Whenever you create, edit, or delete files in this repository, do not run `git commit` yourself unless I explicitly ask.
- Instead, always end your reply with one single copy-pasteable bash block containing very small, atomic, finely separated `git add <files> && git commit -m "..."` commands covering all current uncommitted changes.
- Keep each commit strictly focused on one single micro-concern (typically 1–5 closely related files max): separate framework scaffolding, styling tokens, individual documentation guides, assets/headers, and CI workflows into their own commits.
