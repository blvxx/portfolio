# React redesign — validator and publishing compatibility

The React application is the new homepage shell for `blvxx/portfolio`. It is built with Vite into static files and published at `https://blvxx.github.io/portfolio/`.

## Legacy page preservation

The following remain standalone HTML pages and continue to be copied into `dist/` unchanged after `vite build`:

- `now.html`, `journal.html`, `case-studies.html`, `engineering-map.html`, `ci-status.html`
- English and Russian Integration QA, payment checklist and security-data pages
- `website-development.html` and `404.html`
- `styles.css`, `assets/`, `partials/`, `docs/`, `engineering/`, `robots.txt` and `sitemap.xml`

The old `index.html` is intentionally replaced by the Vite shell. It is not copied over the React homepage.

## Validation model

`scripts/validate_portfolio.py` continues to validate the React `index.html` metadata shell and every legacy HTML page for titles, descriptions, viewport, canonicals, required page anchors, image alt text, local links and sitemap coverage.

Because the React homepage content is rendered from TypeScript components, the validator additionally checks the required section IDs, project names, navigation destinations and contact details in:

- `src/App.tsx`
- `src/components/Hero.tsx`
- `src/components/Projects.tsx`
- `src/components/CaseStudies.tsx`
- `src/components/EngineeringMap.tsx`
- `src/components/CiEvidence.tsx`
- `src/components/Services.tsx`
- `src/components/About.tsx`
- `src/components/Contact.tsx`
- `src/components/Header.tsx` and `Footer.tsx`

The legacy HTML checks are not skipped or weakened.

## Build and deployment

- Vite uses `base: '/portfolio/'`.
- `npm run build` runs the production build and then `scripts/copy-legacy-pages.mjs`.
- `.github/workflows/ci.yml` runs npm install, TypeScript, ESLint and static build checks.
- `.github/workflows/deploy-pages.yml` publishes `dist/` through GitHub Pages Actions.

After the integration PR is reviewed and accepted, set repository Settings → Pages → Build and deployment → Source to **GitHub Actions**. The public URL remains unchanged.

## Current limitations

- The Hero photo is currently loaded from its original Pexels URL. It should be moved to a local, reviewed asset before treating the external URL as a permanent dependency.
- Visual desktop/mobile acceptance and a real post-merge Pages deployment remain pending.
