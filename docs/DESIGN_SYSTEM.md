# blvxx visual system

## Brand

The public identity of this portfolio is **blvxx**. Do not publish a personal first name, surname, initials, portrait placeholder, or personal-name metadata anywhere on the site. Keep the positioning visible: Python Developer · Backend & API · QA Automation.

## Direction

Light-first engineering editorial with a more expressive visual layer: warm-neutral whites, indigo/violet gradients, small warm details, original vector illustrations, subtle signal motion and generous spacing. Avoid generic stock photos, fake screenshots, invented counters and text baked into decorative imagery. The React homepage uses a Japanese drift-car photograph as the brand image; the original local SVG artwork remains available to legacy pages. Factual project metrics stay in HTML text.

## Palette

| Token | Light | Purpose |
|---|---|---|
| `--bg` | `#F7F8FC` | Page background |
| `--surface` | `#FFFFFF` | Cards and surfaces |
| `--surface-2` | `#F0F2F9` | Soft section background |
| `--text` | `#182230` | Main text |
| `--muted` | `#526073` | Supporting text |
| `--accent` | `#4F5FC7` | Primary action / links |
| `--accent-warm` | `#B7793F` | Small emphasis only |
| `--line` | `#E0E5EF` | Borders |

## Typography

No third-party font request is made. The React build uses system font stacks (Segoe UI / Inter / system-ui and Cascadia Code / Consolas), then falls back to platform defaults. No WOFF2 binaries are included; do not add a remote Google Fonts import.

## Motion and illustration

- Legacy static pages may still use `assets/hero-workspace.svg`. The React homepage Hero uses the approved Japanese drift-car photo with a restrained violet treatment; the current source references the Pexels image directly and should be moved to a local, reviewed asset before treating the dependency as permanent.
- `assets/project-*.svg` are individual project motifs; keep their alt text empty when used as decoration.
- The hero signal points, orbit, terminal caret and card hover/reveal effects use short, low-amplitude CSS/SVG animation.
- All non-essential animation must stop under `prefers-reduced-motion: reduce`.
- Do not use rasterised mockups containing generated or unreadable text; keep the interface and all facts as real HTML.

## Components

- Shared page shell: `.site-header`, `.site-nav`, `.site-footer`.
- Primary actions: `.button--primary`; secondary actions: `.button--secondary` / `.button--quiet`.
- Project evidence: `.project-card`, `.mini-project`, `.project-proof`.
- Architecture previews: `.diagram-card` with `.diagram-visual` dark backing for existing dark SVG assets.
- Theme selector: `assets/site.js` + `html[data-theme]` tokens.
- Scroll reveal: `.reveal`; disabled under `prefers-reduced-motion`.

## Content rules

Keep project scope, maturity, test counts and evidence links tied to their source repositories. Synthetic data and CI results must remain labelled with their scope. Replace `[ЗАПОЛНИТЬ: ...]` placeholders only after the owner confirms the missing detail.


## Lavender product edition

The portfolio's shared visual language follows a light lavender / violet direction inspired by the approved reference. The same shell must be used on every public page, including English service pages, technical case studies, CI evidence, the engineering map, journal, checklists and the 404 page.

- Backgrounds use pale lilac atmospheric gradients; panels use white or translucent glass surfaces with purple-tinted borders and shadows.
- The header is a floating glass navigation bar. The brand mark is a terminal glyph paired with the wordmark `blvxx`.
- Primary actions use violet gradients; secondary actions use softly outlined glass surfaces.
- Large editorial headings, generous rounded cards, subtle hover lift and low-amplitude reveal motion create hierarchy without obscuring technical content.
- Dark mode uses deep plum / indigo surfaces and accessible lavender accents; it is not a separate design system.
- Motion is decorative only. Every effect must respect `prefers-reduced-motion`; all page content remains readable without animation.
- Page-specific HTML remains the source of truth for facts, test counts, scope, maturity, status and pricing. Decorative artwork never carries project metrics or claims.
- Do not introduce invented counters, fake résumé downloads, fabricated testimonials, or placeholder claims of availability.
