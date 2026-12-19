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

**Audit status (18 December 2026):** The public profile was reviewed across 12 repositories; private repositories were excluded. The initial snapshot records main SHAs and verification boundaries. The live checker is scheduled weekly and can also be started manually; it reports stale source revisions and exact-SHA CI status without mutating repositories.

**Definition of done:** every material claim has verifiable evidence, all navigation works, and the published site reflects actual repository state without implying unverified deployment, client or performance results.


## Repository governance foundation — 19 December 2026

- [x] Move the public repository registry to schema v2 with last-reviewed SHA, maturity, limitations, automation profile and actionable next tasks.
- [x] Add one operating manual for Definition of Done, CI evidence, project lifecycle, PR hygiene, privacy and release gates.
- [x] Add a P0–P3 remediation backlog covering every public repository.
- [x] Add an automation catalogue that separates active checks from proposals.
- [x] Expand the read-only health checker to inspect public inventory, current default branch SHA, exact-SHA workflow state, stale PRs/issues, metadata and branch protection.
- [x] Ensure anonymous public-only discovery happens before detailed repository inspection; if discovery is unavailable, skip detail checks rather than risk inspecting private repositories.
- [x] Add automated tests for exact-SHA workflow selection, stale PR detection, inventory drift, private-repository exclusion and API outage behavior.
- [x] Add a weekly Monday schedule and manual dispatch with downloadable JSON report and Markdown summary.
- [x] Update portfolio README project counts and remove a link to a private repository from the public site.
- [ ] Run the first post-merge health audit and inspect all findings; warnings are expected until project metadata, old PRs and current-main evidence have been reviewed.
- [ ] Add generated per-child CI/test evidence for QA Engineering Labs, Application Support Labs and Python Backend Projects.
- [ ] Generate repeated project summaries in landing page, case studies, project map and profile README from the canonical registry.
- [ ] Decide whether to enable branch protection and required status checks on public repositories; this is deliberately not changed automatically.

**Resume rule:** begin at the latest Public repository health workflow report, then work P0 before P1 in docs/REMEDIATION_BACKLOG.md. After each material fix, update the owning repository audit/plan and its next_actions entry in docs/project-registry.json. Do not mark a task complete based only on a successful documentation commit.


## Developer Hub foundation — 19 December 2026

- [x] Add a local-first project generator with six runnable starter profiles: Python package, FastAPI, ETL, Playwright, static web and Support Lab.
- [x] Add shared project conventions: AGENTS.md, Copilot instructions, issue forms, pull-request template, contribution and security guidance, development plan and MIT license.
- [x] Add reusable Python, Node, Playwright and release GitHub Actions with least-privilege permissions.
- [x] Add a generator validation workflow with Ruff, pytest and CLI smoke coverage.
- [x] Add AI prompt files and role agents for architecture, implementation, QA and review.
- [x] Add a PowerShell bootstrapper for the cross-repository Engineering Board; it filters private repositories before linking.
- [ ] Verify the new factory workflow on the final main SHA and fix any failures before using the templates for flagship projects.
- [ ] Run the local board bootstrap once, configure repository issue auto-add rules and verify the resulting Project URL.
- [ ] Create separate public repositories for project-factory and github-automation after browser wallet access is restored; until then the working implementations live under blvxx/portfolio.
- [ ] Migrate existing public repositories to reusable workflows one at a time after preserving each repository's specific CI matrix and delivery requirements.
- [ ] Pin release-critical reusable workflow references to a reviewed commit SHA or controlled tag after the initial rollout.

**Resume rule:** validate the generator first, then bootstrap the Project board, then migrate one repository at a time. Never mass-replace existing CI configuration.
