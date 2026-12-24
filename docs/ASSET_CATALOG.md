# Portfolio image catalog

All production raster images live in `public/images/` as optimized WebP. The original PNG sources are retained in `source-assets/png-originals/`, outside all directories copied into the production site. Vite copies `public/` into `dist/`; image URLs are centralized in `src/assets/portfolio-images.ts` and include `import.meta.env.BASE_URL` for GitHub Pages.

## Directory map

```text
public/images/
├── hero/
│   ├── hero.webp
│   └── pit.webp
├── case-studies/
│   ├── bay-fluxus.webp
│   ├── bay-hookstorm.webp
│   ├── bay-qa.webp
│   └── bay-rxb.webp
└── services/
    ├── service-api.webp
    ├── service-data.webp
    ├── service-qa.webp
    └── service-support.webp

source-assets/png-originals/
├── hero/
├── case-studies/
└── services/
```

## Usage

| Asset group | Component | Purpose | Loading |
|---|---|---|---|
| `hero/hero.webp` | `Hero` | Primary locally hosted JDM hero image | Eager, high priority |
| `hero/pit.webp` | `Services` process panel | Subtle pit-lane backdrop behind delivery steps | Lazy |
| `case-studies/bay-*.webp` | `CaseStudies` | Project artwork for Fluxus Lima, HookStorm, QA Engineering Labs and RXB | Lazy |
| `services/service-*.webp` | `Services` | Visual identifier for Backend/API, Data, QA and Support offers | Lazy |

The four `bay-*.webp` files are project covers. Do not call them product screenshots unless a real application capture is supplied and verified. Existing QA demo screenshots remain separately identified as screenshots.

## Optimization result

See [ASSET_OPTIMIZATION_REPORT.md](ASSET_OPTIMIZATION_REPORT.md) for per-file dimensions, byte sizes and savings. The ten production images decreased from 36.50 MiB to 3.90 MiB (89.3%). PNG masters remain in `source-assets/png-originals/` for future replacements and rollback.

## Rules

- Do not add standalone image files to the repository root.
- Keep production raster assets in WebP under `public/images/`; keep PNG masters only in `source-assets/png-originals/`.
- Keep the path registry in `src/assets/portfolio-images.ts` as the only source of URLs used by React components.
- Keep the public base path out of component code; the registry applies `BASE_URL`.
- Use localized, meaningful alt text for informative images. Use `alt=""` only when nearby text already conveys the image's purpose and the image is decorative.
- Keep non-hero imagery lazy-loaded; the hero is eager because it is the first visual.
- Keep each production WebP at or below 600 KiB. Resize large images to their display role before encoding.
- Run `python scripts/optimize_portfolio_images.py` after replacing an archived PNG. The dedicated workflow commits the WebP derivative and optimization report.
- When adding, renaming or moving an image, update this catalog, `portfolio-images.ts`, `scripts/validate_portfolio.py`, the optimization manifest and the CI production-output check in `.github/workflows/ci.yml`.
- Original PNGs are backed up in Git history as well as the non-published source archive; do not copy the archive into `public/`, `docs/` or `dist/`.
- Existing root `assets/` contains shared SVGs and resources used by the current React/legacy-page build. Do not relocate those files without updating their consumers and `scripts/copy-legacy-pages.mjs`.
