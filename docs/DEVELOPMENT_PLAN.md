# Engineering Portfolio — development plan

**Plan date:** 2026-12-18

## P0 — trust and content freshness

- [ ] Complete a full review of every flagship repository, including open PRs and release state; record the exact revision checked.
- [x] Make implemented, in-progress, planned, alpha and design-only states explicit in the portfolio language.
- [x] Refresh the E2E metrics in the portfolio overview, project map and GitHub profile source: 20 Todo scenarios, 21 Workboard Vitest tests and 10 Workboard browser scenarios.
- [x] Synchronize the profile README source with the public GitHub profile README.
- [x] Refresh stale CI evidence links where a current successful run was verified; use workflow-history links when an exact current-main run is unavailable.
- [x] Extend the portfolio validator to validate the 12-entry public project registry and add unit tests for exact-SHA CI checking. Full post-merge workflow result is tracked separately.

## P1 — content maintainability

- [x] Define `docs/project-registry.json` as the compact metadata source for all 12 public repositories: category, maturity, purpose, limitations, current main SHA, open PR/issues and verification evidence.
- [ ] Generate or validate repeated project summaries across the landing page, case studies, Now, engineering map and profile README; the registry is currently a canonical audit source, not yet a full HTML content generator.
- [ ] Add a “last verified” field to evidence-heavy case studies.
- [x] Keep project-specific technical detail in source READMEs and use the portfolio for concise summaries.

## P2 — site quality

- [x] Keep automated checks for required HTML pages, duplicate/missing anchors, local navigation, local images, title/description/viewport metadata, SVG accessibility structure and sitemap coverage.
- [x] Add a scheduled read-only check for public repository visibility, default-branch SHA and workflow evidence on the exact current SHA. Release verification remains a separate manual gate.
- [ ] Add repeatable accessibility checks for landmarks, headings, keyboard focus, contrast and image alternatives.
- [ ] Run Lighthouse manually or in CI and publish scores only with date/device/environment and raw reports.
- [ ] Check mobile layout at narrow, medium and desktop widths using browser evidence and at least one real device.

## P3 — publishing workflow

- [ ] Add a preview/review checklist before GitHub Pages publication.
- [x] Keep sitemap and robots consistent with the currently published routes.
- [ ] Add lightweight visual regression only for stable layout components.

**Audit status (18 December 2026):** The public profile was reviewed across 12 repositories; private repositories were excluded. The initial snapshot records main SHAs and verification boundaries. The live checker is scheduled weekly and can also be started manually; it reports stale source revisions and exact-SHA CI status without mutating repositories.\n\n**Definition of done:** every material claim has verifiable evidence, all navigation works, and the published site reflects actual repository state without implying unverified deployment, client or performance results.
