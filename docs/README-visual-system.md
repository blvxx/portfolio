# README Visual System

This document defines the shared visual treatment for the public engineering repositories. The goal is consistency without turning product READMEs into decorative landing pages.

## 1. Shared brand visual

The approved source is a 400 × 400 px retro automotive brand visual supplied by the maintainer. It is not a portrait and must not be described as a photograph of the maintainer.

A local lossless WebP export has been prepared and verified pixel-identical to the source. It is **not yet committed to GitHub**. Keep the rollout pending until the exact binary has been uploaded and verified in the canonical repository.

Preservation rules:
- Preserve the original 400 × 400 px composition, grain, lighting, softness and vintage character.
- Do not crop, upscale, sharpen, recolor, retouch or add text.
- Use one shared description: `Original retro car visual for blvxx — Independent Engineering`.
- Do not leave a broken image URL or an empty placeholder block in a published README.

Intended compact Markdown once the asset is committed:

~~~md
<p align="center">
  <img src="assets/profile-card.webp" alt="Original retro car visual for blvxx — Independent Engineering" width="300">
</p>
~~~

The same path is suitable for root-level READMEs only after `assets/profile-card.webp` exists in that repository. Do not insert this block in a product README if it pushes essential product setup or safety information too far down.

## 2. README hierarchy

Use this order where it fits the project:

1. Project name and one-sentence value proposition.
2. Shared brand visual only where it does not push the product title too far down.
3. Project status, license and CI badges.
4. Demo / quickstart links.
5. What the project does and does not do.
6. Architecture or workflow.
7. Test evidence and validation commands.
8. Limitations, security and data provenance.
9. Roadmap and contribution instructions.

Do not force identical sections into every repository. Product README files should remain product-first.

## 3. Portfolio identity and navigation

The canonical public entry points are:
- [Main engineering lab](https://blvxx.github.io/portfolio/)
- [Now / current work](https://blvxx.github.io/portfolio/now.html)
- [Engineering Journal](https://blvxx.github.io/portfolio/journal.html)
- [Engineering Case Studies](https://blvxx.github.io/portfolio/case-studies.html)
- [Engineering System Map](https://blvxx.github.io/portfolio/engineering-map.html)

The profile README and portfolio README link to the same entry points. Project-specific technical documentation stays in its own repository.

## 4. Current engineering map

- `docs/engineering-system-map.svg` — an accessible overview connecting the five engineering domains through the Observe → Model → Build/probe → Verify → Document loop.
- `engineering-map.html` — the human-readable index of project domains, source entry points, current CI evidence and explicit limitations.
- `case-studies.html` — five project-level explanations that connect the architecture to source code, checks and scope boundaries.

## 5. Visual elements to evaluate

Candidate elements for the profile README, subject to reference and accessibility review:
- A restrained animated typing headline (one line, no flashing).
- A contribution activity animation generated and hosted in the repository's own GitHub Pages or workflow artifact path.
- A compact project navigation grid using native Markdown tables or linked thumbnails.
- Small architecture/workflow diagrams for selected engineering cases.
- A concise status panel based on real release and CI state.

Avoid unverified third-party widgets, remote scripts, excessive counters, autoplay media, flashing GIFs, and decorative badges that imply skills or certifications not evidenced in repositories.

## 6. Accessibility and performance

- Add meaningful alt text to every informative image.
- Keep text contrast high and avoid embedding critical documentation only in an image.
- Prefer SVG for simple diagrams and optimized PNG/WebP for raster images.
- Keep animated assets small, subtle and optional; provide a static fallback.
- Ensure the README remains understandable when images fail to load.
- Test narrow layouts and both light/dark GitHub themes.

## 7. Rollout checklist

- [x] Review the supplied original image and verify a lossless WebP export decodes to identical pixels.
- [ ] Upload the exact WebP binary to the canonical profile repository and verify its Git blob hash against the approved local file.
- [ ] Add the verified binary to the portfolio repository.
- [ ] Propagate the asset only to public repositories whose README actually benefits from it.
- [ ] Replace the profile-card insertion comments with an image block only after the referenced asset exists.
- [ ] Verify image paths and visual rendering in GitHub light/dark modes and at mobile width.
- [x] Add the Engineering System Map SVG and include it in the local portfolio validator.

## 8. Current diagram additions

The following repository-specific SVG diagrams are maintained alongside their README explanations:

- `application-support-labs/docs/incident-investigation-flow.svg` — intake, diagnosis, correlation, recovery and RCA.
- `qa-engineering-labs/docs/qa-quality-gates.svg` — risk-led QA and release decision flow.
- `SmartStock-ERP-Analytics/docs/analytics-pipeline.svg` — source export through validation, ETL, SQL marts and dashboard.
- `HookStorm/docs/webhook-test-lifecycle.svg` — scenario setup, deterministic faults, receiver assertions and reports.
- `portfolio/docs/engineering-system-map.svg` — shared engineering method and five-domain overview.

These diagrams are static, self-hosted SVGs. They contain accessible titles and descriptions and do not depend on third-party rendering services.
