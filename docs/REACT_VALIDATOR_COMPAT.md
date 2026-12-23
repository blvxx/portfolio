# React redesign — validator compatibility

This directory will be merged into `blvxx/portfolio`, where
`scripts/validate_portfolio.py` and `.github/workflows/portfolio-validation.yml`
remain the source of truth for page validation.

## What changes with the React index

The new `index.html` is a Vite build shell: it contains metadata, Open Graph
tags and `<div id="root">`, but the visible content lives in React components
under `src/components/`. The validator must therefore:

1. Keep validating legacy pages (`case-studies.html`, `journal.html`,
   `engineering-map.html`, `ci-status.html`, `now.html`, service and checklist
   pages) exactly as before — they are copied into `dist/` unchanged.
2. For the React `index.html`, validate the metadata shell (title, description,
   canonical, og/twitter tags) and derive content checks from the component
   sources instead of static HTML.

## Required sections in React components

| Legacy index.html section | React source | Key markers |
|---|---|---|
| Hero / identity | `src/components/Hero.tsx` | `blvxx`, `hero.role`, `hero.lead` |
| Projects grid | `src/components/Projects.tsx` | `id="projects"`, `HookStorm`, `Fluxus Lima`, `QA Engineering Labs` |
| About / stack | `src/components/About.tsx` | `id="about"`, `stack` |
| Contact | `src/components/Contact.tsx` | `id="contact"`, `blvx8x@gmail.com`, `t.me/blvlxx` |
| Navigation | `src/components/Header.tsx` | `case-studies.html`, `engineering-map.html`, `ci-status.html` |
| Footer | `src/components/Footer.tsx` | `github.com/blvxx/portfolio` |

Suggested validator rule: for `index.html`, read `src/components/*.tsx` and
assert the markers above exist; skip HTML-structure checks that only apply to
static pages. All legacy checks stay untouched.

## Deployment

Pages now publishes via GitHub Actions (`deploy-pages.yml`, artifact from
`dist/`) instead of "Deploy from branch". The repository setting must be
switched once: Settings → Pages → Source → GitHub Actions. The URL stays
`https://blvxx.github.io/portfolio/` because Vite uses `base: '/portfolio/'`.
