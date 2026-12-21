# blvxx visual system

## Brand

The public identity of this portfolio is **blvxx**. Do not publish a personal first name, surname, initials, portrait placeholder, or personal-name metadata anywhere on the site. Keep the positioning visible: Python Developer · Backend & API · QA Automation.

## Direction

Light-first engineering editorial with a more expressive visual layer: warm-neutral whites, indigo/violet gradients, small warm details, original vector illustrations, subtle signal motion and generous spacing. Avoid generic stock photos, fake screenshots, invented counters and text baked into decorative imagery. The brand image is a local SVG illustration; factual project metrics stay in HTML text.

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

No third-party font request is made. The CSS prefers locally installed Manrope / Inter for display and body text and JetBrains Mono / IBM Plex Mono for technical details, then uses platform fallbacks (Segoe UI, system-ui, Cascadia Code, Consolas). No WOFF2 binaries are included yet; add only licensed local font files supplied by the owner to `assets/fonts/`. Do not add a remote Google Fonts import.

## Motion and illustration

- `assets/hero-workspace.svg` is the large, responsive hero illustration. It contains only decorative art, not fake metrics or a fake product screenshot.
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
