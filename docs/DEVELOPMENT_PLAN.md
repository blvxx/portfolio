# Engineering Portfolio — development plan

**Plan date:** 2026-12-18

## P0 — trust and content freshness

- [ ] Complete a full review of every flagship repository, including open PRs and release state; record the exact revision checked.
- [x] Make implemented, in-progress, planned, alpha and design-only states explicit in the portfolio language.
- [x] Refresh the E2E metrics in the portfolio overview, project map and GitHub profile source: 20 Todo scenarios, 21 Workboard Vitest tests and 10 Workboard browser scenarios.
- [x] Synchronize the profile README source with the public GitHub profile README.
- [x] Refresh stale CI evidence links where a current successful run was verified; use workflow-history links when an exact current-main run is unavailable.
- [ ] Run the updated portfolio validator and review every reported issue before publishing.

## P1 — content maintainability

- [ ] Define a compact project metadata source (name, status, stack, limitations, last verified main SHA and CI evidence).
- [ ] Generate or validate repeated project summaries across the landing page, case studies, Now, engineering map and profile README.
- [ ] Add a “last verified” field to evidence-heavy case studies.
- [x] Keep project-specific technical detail in source READMEs and use the portfolio for concise summaries.

## P2 — site quality

- [x] Keep automated checks for required HTML pages, duplicate/missing anchors, local navigation, local images, title/description/viewport metadata, SVG accessibility structure and sitemap coverage.
- [ ] Add a controlled check for external repository, workflow and release links.
- [ ] Add repeatable accessibility checks for landmarks, headings, keyboard focus, contrast and image alternatives.
- [ ] Run Lighthouse manually or in CI and publish scores only with date/device/environment and raw reports.
- [ ] Check mobile layout at narrow, medium and desktop widths using browser evidence and at least one real device.

## P3 — publishing workflow

- [ ] Add a preview/review checklist before GitHub Pages publication.
- [x] Keep sitemap and robots consistent with the currently published routes.
- [ ] Add lightweight visual regression only for stable layout components.

**Definition of done:** every material claim has verifiable evidence, all navigation works, and the published site reflects actual repository state without implying unverified deployment, client or performance results.
