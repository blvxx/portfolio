# blvxx visual system

## Brand

The public identity is **blvxx**. Do not publish a personal first name, surname, initials, portrait placeholder, or personal-name metadata in the visual brand. The site positions the work as Python development, Backend & API, and QA Automation.

## Direction

**BLVXX PERFORMANCE LAB — Midnight Circuit.** The visual language combines a professional engineering portfolio with restrained Japanese motorsport references: night-track atmosphere, telemetry markings, route-line graphics, racing-number hierarchy, and a compact technical mono layer. The car is an art direction device; engineering evidence remains the primary content.

The balance is approximately 70% engineering portfolio, 20% JDM motorsport, and 10% telemetry. Avoid turning the site into a game HUD, cyberpunk poster, or car fan page.

## Color system

Dark mode is the default. Light mode remains available as a readable Fuji Pitlane-inspired alternative. The values below match the active CSS tokens in `src/index.css`.

| Token | Midnight Circuit | Light / Pitlane | Usage |
|---|---|---|---|
| `--bg` | `#101116` | `#F5F4F0` | Page background |
| `--bg-alt` | `#171923` | `#ECE9E2` | Alternate sections |
| `--surface` | `#1C202B` | `#FFFFFF` | Cards and panels |
| `--surface-raised` | `#232837` | `#FBFAF7` | Elevated surfaces |
| `--fg` | `#F5F6F8` | `#181820` | Primary text |
| `--fg-soft` | `#ADB4C2` | `#565B68` | Supporting text |
| `--fg-mute` | `#939DAD` | `#626977` | Metadata and secondary labels |
| `--accent` | `#A78BFA` | `#7653E8` | Brand violet |
| `--accent-strong` | `#BEA8FF` | `#5E3BCD` | Text links and emphasis |
| `--on-accent` | `#101116` | `#FFFFFF` | Text on accent-filled controls |
| `--signal` | `#C6F05D` | `#BBD94D` | Small status/checkpoint accents |

Violet is the primary interaction color. Lime is reserved for small signals, active checkpoints, or verified status marks; do not use it for large text surfaces.

## Typography

- Display: Space Grotesk, with system fallbacks.
- Body: DM Sans, with system fallbacks.
- Technical labels: IBM Plex Mono, with system fallbacks.
- Remote Google Fonts are progressively enhanced; all text remains readable using local system fallbacks.
- Primary case-study and service descriptions use approximately 14–15 px text with generous line height.
- Technical metadata remains compact but uses higher-contrast colors and a minimum size around 10 px; avoid placing essential information in tiny labels.

Use large, condensed-feeling display hierarchy for headlines and compact uppercase mono labels for section indices, status hints, and technical metadata. Do not render important content as part of an image.

## Visual motifs

- Hero: locally hosted Japanese drift-car artwork with restrained violet shadow treatment, a route/checkpoint overlay, and a small engineering readout.
- Case Studies: one locally hosted project visual per flagship case; label artwork as a project visual unless it is a verified application screenshot.
- Services: consistent category imagery for Backend/API, QA, Data and Support offers; the process panel uses a low-contrast pit-lane backdrop.
- Navigation: compact brand lockup, translucent sticky surface, clear active/hover states, and a persistent language/theme control.
- Sections: numbered engineering sections, thin technical separators, subtle grid texture, and consistent card surfaces.
- Projects: racing-number-like sequence and status labels, but real names, scope, maturity, and repository evidence remain explicit.
- CI Evidence: real GitHub Actions links and accurate statuses only. Decorative treatment must not imply a live telemetry feed.
- Engineering Map: diagrams and dependency lines may borrow track-map language without obscuring relationships.
- Contact: clear action panel; no fabricated availability, customer logos, metrics, or testimonials.

## Components and tokens

Shared CSS tokens are defined in `src/index.css`; the Tailwind brand palette and font stacks live in `tailwind.config.js`.

- `.wrap`: centered 1280px page container.
- `.kicker`: section index and eyebrow label; uses `--accent-strong` in both themes for consistent contrast.
- `.card` / `.card-hover`: shared project, case study, and service surfaces.
- `.btn-primary` / `.btn-ghost`: consistent action hierarchy.
- `.brand-lockup`: BX mark and blvxx Performance Lab wordmark.
- `.hero-section` / `.hero-photo-frame`: responsive hero composition.
- `src/assets/portfolio-images.ts`: canonical GitHub Pages-safe image URLs for the hero, case studies and services.
- `.reveal`: low-amplitude scroll reveal.

## Motion, accessibility, and performance

- Respect `prefers-reduced-motion: reduce`; reveal and decorative route motion must not be required to understand content.
- Normal text and interactive text color pairs are checked against WCAG AA's 4.5:1 contrast threshold by `scripts/check_design_contrast.py`; the check runs in CI.
- Use `--fg-mute` for secondary text only; its value must remain readable on all four page/card surfaces.
- Active controls use `--on-accent` instead of assuming white text works on violet in both themes.
- Keep visible keyboard focus with a 2 px `--accent-strong` outline.
- Keep the hero image meaningful with localized alt text. Decorative SVG overlays are hidden from assistive technology.
- Keep interactive targets at least 44 px where practical, including language/theme controls and project filters. Provide a visible-on-focus “skip to content” link and keep the hero composition stacked on narrow screens.
- Avoid invented speed, horsepower, lap-time, uptime, or test-result counters. Use real project evidence only.
- Portfolio-owned raster assets live in `public/images/`; their canonical runtime paths are centralized in `src/assets/portfolio-images.ts`. See `docs/ASSET_CATALOG.md` for ownership, usage and size rules.

## Content rules

Project scope, maturity, test counts, and evidence links must stay tied to the source repositories. Synthetic data and CI results must remain labelled with their scope. Prototypes must not be presented as commercial deployments; live integrations are claimed only after they have actually been connected and verified.
