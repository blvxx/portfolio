# Portfolio design system

## Direction

The portfolio uses a light-first engineering editorial style: warm-neutral whites, restrained indigo, a small warm bronze detail, clear evidence hierarchy and generous spacing. Dark mode is optional and follows `prefers-color-scheme` until a visitor chooses a theme manually.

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

No third-party font request is made. The CSS prefers locally installed Manrope / Inter for display and body text and JetBrains Mono / IBM Plex Mono for technical details, then uses platform fallbacks (Segoe UI, system-ui, Cascadia Code, Consolas). No WOFF2 binaries are included: add only licensed local font files supplied by the owner to `assets/fonts/`, then define `@font-face` in `styles.css`. Do not add a remote Google Fonts import.

## Components

- Shared page shell: `.site-header`, `.site-nav`, `.site-footer`.
- Primary actions: `.button--primary`; secondary actions: `.button--secondary` / `.button--quiet`.
- Project evidence: `.project-card`, `.mini-project`, `.project-proof`.
- Architecture previews: `.diagram-card` with `.diagram-visual` dark backing for existing dark SVG assets.
- Theme selector: `assets/site.js` + `html[data-theme]` tokens.
- Scroll reveal: `.reveal`; disabled under `prefers-reduced-motion`.

## Content rules

Keep project scope, maturity, test counts and evidence links tied to their source repositories. Synthetic data and CI results must remain labelled with their scope. Replace `[ЗАПОЛНИТЬ: ...]` placeholders only after the owner confirms the missing detail.
