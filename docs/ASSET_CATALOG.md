# Portfolio image catalog

All site-owned raster images live in `public/images/`. Vite copies this directory into the production root unchanged, so URLs are centralized in `src/assets/portfolio-images.ts` and include `import.meta.env.BASE_URL` for GitHub Pages.

## Directory map

```text
public/images/
├── hero/
│   ├── hero.png
│   └── pit.png
├── case-studies/
│   ├── bay-fluxus.png
│   ├── bay-hookstorm.png
│   ├── bay-qa.png
│   └── bay-rxb.png
└── services/
    ├── service-api.png
    ├── service-data.png
    ├── service-qa.png
    └── service-support.png
```

## Usage

| Asset group | Component | Purpose | Loading |
|---|---|---|---|
| `hero/hero.png` | `Hero` | Primary locally hosted JDM hero image | Eager, high priority |
| `hero/pit.png` | `Services` process panel | Subtle pit-lane backdrop behind delivery steps | Lazy |
| `case-studies/bay-*.png` | `CaseStudies` | Project artwork for Fluxus Lima, HookStorm, QA Engineering Labs and RXB | Lazy |
| `services/service-*.png` | `Services` | Visual identifier for Backend/API, Data, QA and Support offers | Lazy |

The four `bay-*.png` files are labelled as project visuals. Do not call them product screenshots unless a real application capture is supplied and verified. Existing QA demo screenshots remain separately identified as screenshots.

## Rules

- Do not add standalone image files to the repository root.
- Keep the path registry in `src/assets/portfolio-images.ts` as the only source of URLs used by React components.
- Keep the public base path out of component code; the registry applies Vite's `BASE_URL`.
- Use localized, meaningful alt text for informative images. Use `alt=""` only when nearby text already conveys the image's purpose and the image is decorative.
- Keep non-hero imagery lazy-loaded; the hero is eager because it is the first visual.
- Keep each committed raster file at or below 5 MiB. Prefer optimized WebP for future replacements, retaining PNG only when the original is needed.
- When adding, renaming or moving an image, update this catalog, `portfolio-images.ts`, `scripts/validate_portfolio.py` and the CI output check in `.github/workflows/ci.yml`.
- Existing root `assets/` contains shared SVGs and resources used by the current React/legacy-page build. Do not relocate those files without updating their consumers and `scripts/copy-legacy-pages.mjs`.
