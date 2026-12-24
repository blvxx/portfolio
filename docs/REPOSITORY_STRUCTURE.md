# Repository structure

This repository publishes the public blvxx engineering portfolio and maintains read-only governance tooling for the public project portfolio. Product source code stays in each product repository; this repository contains the presentation layer, evidence links, shared operating documentation and automation.

## Top-level map

```text
portfolio/
├── .github/
│   ├── ISSUE_TEMPLATE/          # issue intake templates
│   └── workflows/               # CI, Pages deployment, registry health checks
├── assets/                      # shared SVG/static resources used by current build consumers
├── docs/                        # architecture, policies, audits, runbooks, registries
├── public/
│   ├── 404.html                 # Pages fallback
│   ├── favicon.svg
│   ├── og-image.svg
│   └── images/                  # site-owned raster images, grouped by role
├── scripts/                     # build helpers, audits, sync and maintenance tools
├── src/
│   ├── assets/                  # imported source assets and image URL registry
│   ├── components/              # React sections and reusable UI
│   ├── App.tsx
│   ├── i18n.ts                  # Russian / English copy
│   └── index.css                # design tokens and component styles
├── tests/                       # Python and PowerShell tests for repository tooling
├── integration-qa*.html         # service landing pages
├── payment-integration-*.html   # pilot checklists
├── security-data-handling*.html # client data and security guidance
├── README.md
├── AGENTS.md
└── package.json / vite.config.ts / tsconfig*.json
```

## Ownership boundaries

| Area | Owns | Keep out |
|---|---|---|
| `src/components/` | Layout, interactions and content structure of the React site | Binary assets and long operational runbooks |
| `src/i18n.ts` | Localized UI copy | Project status claims without evidence |
| `src/assets/portfolio-images.ts` | Canonical URLs for `public/images/` | Duplicated hard-coded image URLs in components |
| `public/images/` | Images copied into the published site | Source code, docs and unreferenced binaries |
| root `assets/` | Existing shared SVG/static resources used by current pages and build helper | New unclassified raster images |
| `docs/` | Architecture, product registry, audits, runbooks, design and asset catalog | Secrets, customer data or generated build output |
| `scripts/` | Repeatable validation, reporting, sync and build support | Hidden side effects or private-repository discovery |
| `tests/` | Regression tests for scripts and automation | Production/client datasets |
| `.github/workflows/` | CI, static-site deployment and read-only health checks | Unreviewed destructive automation |

## Build and publish flow

1. Vite compiles `src/` and copies `public/` into `dist/`.
2. `scripts/copy-legacy-pages.mjs` adds explicitly maintained service pages and root-level shared resources required by those pages.
3. CI runs typecheck, lint, build and static-output checks, including required image-copy checks.
4. `deploy-pages.yml` publishes `dist/` to GitHub Pages.

The repository uses `/portfolio/` as its Vite base path. React-owned public image URLs must be produced through `src/assets/portfolio-images.ts`, not hard-coded as root-relative URLs.

## Required local checks

```bash
npm ci
npm run typecheck
npm run lint
npm run build
python scripts/validate_portfolio.py
python -m unittest discover -s tests -v
```

See [ASSET_CATALOG.md](ASSET_CATALOG.md) for all committed site images and [REPOSITORY_OPERATING_SYSTEM.md](REPOSITORY_OPERATING_SYSTEM.md) for governance and automation rules.
