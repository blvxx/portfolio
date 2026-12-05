# README Visual System

This document defines the shared visual treatment for the public repositories. It is intentionally conservative: visual assets should support project comprehension, not compete with technical evidence.

## 1. Shared personal card

- Canonical planned filename in each repository: `assets/profile-card.webp`.
- Keep the supplied source at 400 × 400 px. A lossless WebP export is acceptable only when decoded pixels are identical; do not crop, upscale, sharpen, recolor or add text.
- Keep the subject, name and short role line readable at GitHub's narrow mobile width.
- Use one consistent visual identity across repositories; do not make a different personal banner for every project.
- Keep the card separate from project-specific product screenshots.
- Add the image only after the final supplied asset is reviewed and committed. Do not leave a broken image URL or a placeholder image in a published README.

Insertion point is marked by `PROFILE_CARD_START` / `PROFILE_CARD_END` comments in all 12 public root README files, including both profile and portfolio READMEs. The image rollout is intentionally pending the final approved asset. The eventual Markdown can be (centered and deliberately compact):

```md
<p align="center">
  <img src="assets/profile-card.webp" alt="Artem Kalinin — Application Support, QA and Backend Engineering" width="300">
</p>
```

For repositories whose README is in the root, use the same relative path and filename. If the README lives in a subdirectory, use the correct relative path or a raw.githubusercontent.com URL pinned to the default branch.

## 2. README hierarchy

Use this order where it fits the project:

1. Project name and one-sentence value proposition.
2. Personal card (shared identity) only where it does not push the product title too far down.
3. Project status, license and CI badges.
4. Demo / quickstart links.
5. What the project does and does not do.
6. Architecture or workflow.
7. Test evidence and validation commands.
8. Limitations, security and data provenance.
9. Roadmap and contribution instructions.

Do not force identical sections into every repository. Product README files should remain product-first.

## 3. Visual elements to evaluate

Candidate elements for the profile README, subject to reference review:

- A restrained animated typing headline (one line, no flashing).
- A contribution activity animation generated and hosted in the repository's own GitHub Pages or workflow artifact path.
- A compact project navigation grid using native Markdown tables or linked thumbnails.
- A small architecture/workflow diagram for selected flagship projects.
- A concise status panel based on real release and CI state.

Avoid unverified third-party widgets, remote scripts, excessive counters, autoplay media, flashing GIFs, and decorative badges that imply skills or certifications not evidenced in repositories.

## 4. Asset placement

For each repository that adopts the shared card:

```text
assets/
└── profile-card.webp
```

Project-specific images belong under `docs/images/` or the project's existing static asset directory. Never overwrite an existing project screenshot with the personal card.

## 5. Accessibility and performance

- Add meaningful alt text to every informative image.
- Keep text contrast high and avoid embedding critical documentation only in an image.
- Prefer SVG for simple diagrams and optimized PNG/WebP for raster images.
- Keep animated assets small, subtle and optional; provide a static fallback.
- Ensure the README remains understandable when images fail to load.

## 6. Rollout checklist

- [x] Review the supplied original image and verify a lossless WebP export decodes to identical pixels.
- [ ] Commit the lossless WebP binary to the profile repository and portfolio repository first.
- [ ] Propagate the same asset and alt text to the remaining public project repositories.
- [ ] Select profile animation references and implement only elements supported by GitHub Markdown.
- [ ] Check each README in light/dark mode and at mobile width.
- [ ] Verify all image paths, links, badges and demo URLs.


## Current diagram additions

The following repository-specific SVG diagrams are now maintained alongside their README explanations:

- `application-support-labs/docs/incident-investigation-flow.svg` — intake, diagnosis, correlation, recovery and RCA.
- `qa-engineering-labs/docs/qa-quality-gates.svg` — risk-led QA and release decision flow.
- `SmartStock-ERP-Analytics/docs/analytics-pipeline.svg` — source export through validation, ETL, SQL marts and dashboard.
- `HookStorm/docs/webhook-test-lifecycle.svg` — scenario setup, deterministic faults, receiver assertions and reports.

These diagrams are static, self-hosted SVGs with accessible titles and descriptions; they do not depend on third-party rendering services.
