# Engineering Portfolio — development plan

**Plan date:** 2026-12-17

## P0 — trust and content freshness

- [ ] Review every flagship project status against current source repository main and open PRs.
- [ ] Ensure “implemented / in progress / planned / design-only” is explicit.
- [ ] Remove stale test counts or link each number to a dated CI run.
- [ ] Sync the GitHub profile README source with the published portfolio without copying outdated claims.
- [ ] Check all internal links, anchors, repo links and CI links.

## P1 — content maintainability

- [ ] Define a compact project metadata source (name, status, stack, CI, limitations, last verified commit).
- [ ] Reduce duplicate facts between landing page, case studies, Now and engineering map.
- [ ] Add a “last verified” field to evidence-heavy case studies.
- [ ] Keep project-specific technical detail in source READMEs and use the portfolio for concise summaries.

## P2 — site quality

- [ ] Automate HTML validation, broken internal links and missing asset checks in CI.
- [ ] Add repeatable accessibility checks for landmarks, headings, keyboard focus, contrast and image alternatives.
- [ ] Run Lighthouse manually or in CI and publish scores only with date/device/environment.
- [ ] Check mobile layout at narrow, medium and desktop widths.

## P3 — publishing workflow

- [ ] Add a preview/review checklist before GitHub Pages publication.
- [ ] Keep sitemap and robots consistent with published routes.
- [ ] Add lightweight visual regression only for stable layout components.

**Definition of done:** every material claim has verifiable evidence, all navigation works, and the published site reflects actual repository state.
