# React portfolio — validator and publishing compatibility

The React application is the primary homepage for `blvxx/portfolio`. It is built with Vite into static files and published at `https://blvxx.github.io/portfolio/`.

## Published pages

The public site contains:
- The React homepage and its Projects, Case Studies, Engineering Map, CI Evidence, Services, About and Contact sections.
- Focused Integration QA service pages in English and Russian.
- Payment-integration checklists in English and Russian.
- Security and data-handling pages in English and Russian.
- A branded `404.html` generated from `public/404.html`.

The former standalone Now, Journal, old Case Studies, Engineering Map, CI Status and website-development homepage pages are retired from the published output and removed from the repository. Their useful project content has been consolidated into React components or remains in repository documentation where relevant.

## Supporting resources

The build copies `assets/`, `partials/`, `docs/`, `engineering/`, `styles.css`, `robots.txt` and `sitemap.xml` when present. Only the six focused service/checklist/security HTML pages are copied; the old standalone portfolio pages are not.

## Validation model

`scripts/validate_portfolio.py` validates the React `index.html` metadata shell and the published service/checklist/security HTML pages for titles, descriptions, viewport, canonicals, required page anchors, image alt text, local links and sitemap coverage.

Because the React homepage content is rendered from TypeScript components, the validator additionally checks section IDs, project names, navigation destinations and contact details in the React source files. It does not rely on retired standalone HTML pages.

## Build and deployment

- Vite uses `base: '/portfolio/'`.
- `npm run build` runs the production build and then `scripts/copy-legacy-pages.mjs`, which copies only focused client pages and resources.
- `.github/workflows/ci.yml` runs npm install, TypeScript, ESLint and static build checks, including guards that retired pages do not reappear in `dist/`.
- `.github/workflows/deploy-pages.yml` publishes `dist/` through GitHub Pages Actions.

The public URL remains `https://blvxx.github.io/portfolio/`.

## Current limitations

- The Hero photo is currently loaded from its original Pexels URL. It should be moved to a local, reviewed asset before treating the external URL as a permanent dependency.
- Visual desktop/mobile acceptance should still be completed on the owner's own devices.
