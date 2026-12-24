# blvxx visual system

## Brand

The public identity is **blvxx**. Do not publish a personal first name, surname, initials, portrait placeholder, or personal-name metadata in the visual brand. The site positions the work as Python development, Backend & API, and QA Automation.

## Direction

**BLVXX PERFORMANCE LAB — Midnight Circuit.** The visual language combines a professional engineering portfolio with restrained Japanese motorsport references: night-track atmosphere, telemetry markings, route-line graphics, racing-number hierarchy, and a compact technical mono layer. The car is an art direction device; engineering evidence remains the primary content.

The balance is approximately 70% engineering portfolio, 20% JDM motorsport, and 10% telemetry. Avoid turning the site into a game HUD, cyberpunk poster, or car fan page.

## Color system

Dark mode is the default. Light mode remains available as a readable Fuji Pitlane-inspired alternative.

| Token | Midnight Circuit | Light / Pitlane | Usage |
|---|---|---|---|
| `--bg` | `#090B12` | `#F3F1EB` | Page background |
| `--bg-alt` | `#101521` | `#E9E6DE` | Alternate sections |
| `--surface` | `#151A26` | `#FFFFFF` | Cards and panels |
| `--surface-raised` | `#1A2130` | `#FBFAF7` | Elevated surfaces |
| `--fg` | `#F3F4F8` | `#171B24` | Primary text |
| `--fg-soft` | `#A7B0C2` | `#59616F` | Supporting text |
| `--fg-mute` | `#748096` | `#7D8794` | Metadata |
| `--line` | `#283143` | `#DEDBD3` | Borders and grid |
| `--accent` | `#9B7BFF` | `#7256DC` | Brand violet |
| `--signal` | `#B8F05B` | `#7D982D` | Small status/checkpoint accents |

Violet is the primary interaction color. Lime is reserved for small signals, active checkpoints, or verified status marks; do not use it for large text surfaces.

## Typography

- Display: Space Grotesk, with system fallbacks.
- Body: DM Sans, with system fallbacks.
- Technical labels: IBM Plex Mono, with system fallbacks.
- Remote Google Fonts are progressively enhanced; all text remains readable using local system fallbacks.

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
- `.kicker`: section index and eyebrow label.
- `.card` / `.card-hover`: shared project, case study, and service surfaces.
- `.btn-primary` / `.btn-ghost`: consistent action hierarchy.
- `.brand-lockup`: BX mark and blvxx Performance Lab wordmark.
- `.hero-section` / `.hero-photo-frame`: responsive hero composition.
- `src/assets/portfolio-images.ts`: canonical GitHub Pages-safe image URLs for the hero, case studies and services.
- `.reveal`: low-amplitude scroll reveal.

## Motion, accessibility, and performance

- Respect `prefers-reduced-motion: reduce`; reveal and decorative route motion must not be required to understand content.
- Keep visible keyboard focus and sufficient contrast.
- Keep the hero image meaningful with localized alt text. Decorative SVG overlays are hidden from assistive technology.
- Keep mobile navigation controls touch-friendly and the hero composition stacked on narrow screens.
- Avoid invented speed, horsepower, lap-time, uptime, or test-result counters. Use real project evidence only.
- Portfolio-owned raster assets live in `public/images/`; their canonical runtime paths are centralized in `src/assets/portfolio-images.ts`. See `docs/ASSET_CATALOG.md` for ownership, usage and size rules.

## Content rules

Project scope, maturity, test counts, and evidence links must stay tied to the source repositories. Synthetic data and CI results must remain labelled with their scope. Prototypes must not be presented as commercial deployments; live integrations are claimed only after they have actually been connected and verified.
