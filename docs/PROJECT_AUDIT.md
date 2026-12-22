# Engineering Portfolio — project audit

**Audit date:** 2026-12-18

## Current shape

A multi-page static engineering portfolio with a main landing page, six technical case studies, project map, Now page, engineering journal and supporting service/engineering pages. The GitHub profile README has a single source of truth in blvxx/blvxx/README.md.

The portfolio is a publishing surface, not the source of truth for application code. Technical details remain in their owning repositories; the site links to those implementations and to dated verification runs.

## Cleanup follow-up — 22 December 2026

The public working tree was cleaned without rewriting Git history or touching private repositories:

- Removed the retired NovaSkill dashboard, its validator and workflow, and its sitemap entry.
- Removed the incomplete Emergent source snapshot and the stale mirrored GitHub profile README.
- Removed internal CIS prospect registers and the retired sales / go-to-market research documents from the current public tree.
- Kept the client-facing integration service pages and reusable delivery/security templates.
- The removed files may still be reachable through historical commits; this cleanup only changes the current default branch.

The deployed Apps Script endpoint and local Windows environment file are outside GitHub and were not changed by this repository cleanup.

## Verified public-repository review

The following current public-main states and successful runs were checked before refreshing portfolio evidence:

| Project | Main revision | Verified workflow |
|---|---|---|
| HookStorm | `3274d08b` | [CI](https://github.com/blvxx/HookStorm/actions/runs/50268403162) and [local UI browser tests](https://github.com/blvxx/HookStorm/actions/runs/50268403409) |
| Python Backend Projects | `abf8a59e` | [Telegram Business Assistant CI](https://github.com/blvxx/python-backend-projects/actions/runs/50280982892) |
| SmartStock ERP Analytics | `ce1e97b2` | [Python CI](https://github.com/blvxx/SmartStock-ERP-Analytics/actions/runs/50278011004) |
| WB Operations Intelligence | `7d92a641` | [CI](https://github.com/blvxx/WB-Operations-Intelligence/actions/runs/50269223867) |
| Data Analytics & Dashboards | `7c0c1733` | [Portfolio CI](https://github.com/blvxx/Data-Analytics-Projects-Dashboards/actions/runs/50280092826), [Subscription Revenue CI](https://github.com/blvxx/Data-Analytics-Projects-Dashboards/actions/runs/50280074870), [real-data pipelines](https://github.com/blvxx/Data-Analytics-Projects-Dashboards/actions/runs/50280074971) |
| E2E Automation | `b0830f76` | [Playwright](https://github.com/blvxx/E2E-Automation/actions/runs/50269714123) and [Workboard](https://github.com/blvxx/E2E-Automation/actions/runs/50269714102) |
| Fluxus Lima | `39127910` | [CI](https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/50270224844) |
| Web Development Services | `0bb082df` | [Validation](https://github.com/blvxx/Web-Development-Services/actions/runs/50107482931) and [Pages deployment](https://github.com/blvxx/Web-Development-Services/actions/runs/50107479010) |

QA Engineering Labs and Application Support Labs were also reviewed through their public READMEs, workflow definitions and most recent relevant runs. Their latest main commits are not all identical to the head revisions of the referenced test runs, so the portfolio uses workflow-history links where a dated run on the exact current main revision was not available.

## Strengths

- Clear flagship ordering and direct links to owning repositories.
- Six case studies connect architecture, implementation, CI evidence and known limitations.
- Synthetic demos, prototypes, alpha releases and real deployments are explicitly distinguished.
- Now and Journal separate current focus, completed work and future plans.
- The static validator checks required pages, duplicate/missing anchors, local links, image paths, metadata, accessible SVG structure and sitemap routes.

## Findings and gaps

1. **Content freshness drift:** the Now page and Journal still described work as of 5 December before this refresh, despite substantial verified changes through 18 December.
2. **Duplicated test counts:** E2E figures differed across the portfolio, project map and profile README. The source repository now records 20 Todo scenarios, 21 Workboard Vitest tests and 10 Workboard Playwright scenarios.
3. **Stale CI evidence:** several case-study and map links still pointed to early-December or November runs. Current successful run links have been refreshed where the exact run was verified.
4. **No cross-repository status validation:** the static validator checks local site structure, but it does not verify external repository links, latest main SHAs, workflow conclusions, releases or project status claims.
5. **Repeated project metadata:** names, statuses, metrics and evidence are still maintained in several HTML/Markdown pages. Manual synchronization can drift again.
6. **Manual quality review remains:** automated structural tests do not replace real mobile-device, keyboard, screen-reader, contrast or reproducible Lighthouse review.

## Priority

1. Introduce a compact metadata source for each featured project: status, canonical repository, main SHA last checked, evidence workflow/run, limitations and verification date.
2. Generate or validate repeated project summaries from that source rather than editing each page independently.
3. Add a controlled external-evidence check in CI for repository URLs, selected workflow runs and release state. Keep the workflow read-only and avoid failing on transient third-party outages without a clear retry policy.
4. Continue manual responsive and accessibility review. Publish performance scores only with dated raw reports and a recorded environment.


## Public GitHub portfolio audit — 19 December 2026

The public profile contains 12 repositories. The private repositories accessible to the connected GitHub account were excluded from this review.

- A machine-readable snapshot is maintained in [project-registry.json](project-registry.json). It records project maturity, scope, known limitations, the observed default-branch SHA, verification SHA/run, and open PR/issue counts.
- The [read-only registry checker](../scripts/check_project_registry.py) compares current public visibility and default-branch SHA with GitHub Actions runs on that exact SHA. A successful older run is not treated as verification of current main.
- The [scheduled registry workflow](../.github/workflows/project-registry.yml) runs weekly and on manual dispatch. It uploads a JSON report and writes a GitHub Actions summary. API outages and rate limits are warnings, not portfolio-build failures.
- Static portfolio CI validates the registry schema and exact expected public repository set; unit tests exercise the external checker without network access.

### Portfolio-wide findings

1. **29 open public PRs** were present in the refreshed snapshot: HookStorm 20, Fluxus Lima 4, E2E Automation 3, portfolio 1 and QA Engineering Labs 1. Fluxus PRs #16, #17 and #23 were closed as superseded after the relevant features were verified on main; the remaining #11–#14 feature stack is still open for focused diff review. The count is a triage queue, not a recommendation to merge every PR.
2. HookStorm's earlier main CI failures caused by an undefined `urlopen` name and a missing `ui_server` fixture were corrected on main. The Chromium browser suite passed 9/9 in [run 50330400456](https://github.com/blvxx/HookStorm/actions/runs/50330400456). The first full run had its macOS/Python 3.12 job cancelled; that job was rerun and the full current-main CI now passes all seven jobs in [run 50330400415](https://github.com/blvxx/HookStorm/actions/runs/50330400415). The separate Windows Desktop Build passed on the immediately preceding code revision `5bc0d630` in [run 50328868516](https://github.com/blvxx/HookStorm/actions/runs/50328868516).
3. Root inventory workflows in QA Engineering Labs and Application Support Labs do not run every child laboratory suite. Their evidence records explicitly identify this boundary.
4. Several repositories still lack a declared license file. No license or copyright text was changed as part of this audit.
5. The GitHub profile repository has a recent README update after its last recorded hero-image build; that older workflow does not verify the current main SHA.
6. Fluxus Lima now has a separately deployed Team API alpha as well as local desktop/history features. Its API and Docker image pass CI, but it is not hosted or security-reviewed and must not be presented as production-ready. A tag-triggered desktop release workflow now publishes platform archives and SHA-256 checksums; unsigned/notarized binaries remain pilot artifacts.

### Immediate follow-up

- Keep HookStorm's remaining active feature PRs individually reviewed; its current CI and browser suite are green.
- Continue the focused diff review of Fluxus Lima PRs #11–#14; they remain a stacked legacy feature chain, so do not merge them blindly. PRs #16, #17 and #23 are closed as superseded after desktop, history and Team API functionality were verified on main. Keep the Team API security/operations gate open.
- Resolve duplicate / stale PRs only after comparing their changes with current main. E2E Automation PR #5 is the more complete candidate for the duplicate test-summary task, but neither PR is merged at this snapshot.
- Review missing repository descriptions, topics and license declarations without changing legal terms automatically.
- Continue to distinguish code-level CI from inventory-only checks and manual acceptance.


## Pull-request backlog triage — 18 December 2026

The public repositories contained 32 open pull requests at the audit snapshot. The goal is to preserve useful work while preventing stale feature stacks from being mistaken for releasable changes.

| Repository | PRs | Finding | Recommended disposition |
|---|---:|---|---|
| HookStorm | 20 | Several feature and documentation branches are 39 commits behind current main. PR #274 is based on the #272 desktop lifecycle branch rather than main. PR #279, #277 and #276 are stale relative to current main; #276 still represents a distinct managed local receiver feature. | Rebase active product work one PR at a time. Compare #279 with the native-save work now covered by main browser tests. Retain #276 for focused review. Rebuild docs from current main instead of merging stale docs wholesale. |
| Fluxus Lima | 4 | PRs #16, #17 and #23 have been closed as superseded: desktop shell/builds and local history are on main, and PR #23's Team API is now on main with role/204 fixes and passing CI. PRs #11–#14 remain a stacked legacy chain with overlapping paths; code is not merged from those branches, and each requires a targeted feature-delta review before disposition. | Keep #11–#14 open for a careful one-at-a-time comparison against the current local assistant, profile builder, paired mapping and correction engine. Do not merge the stacked branches wholesale. Team API is a separate alpha: independent tenant-isolation review, invitation delivery, rate limits, monitored cleanup and tested backups remain pre-production gates. |
| E2E Automation | 3 | PR #4 and #5 duplicate the split test-summary task. The full capability is independently implemented on main in `c1ad937a`: runtime Playwright JSON results for Todo, separate Workboard Playwright + Vitest JSON totals, five helper unit tests, always-uploaded HTML/JSON/traces and successful Pages publication. PR #3's audit and plan content has been replaced with updated docs on main; the existing AGENTS.md is already more complete than the PR version. | Do not merge #4 or #5 over the implementation on main. Keep all three old PRs open until deliberately dispositioned; no unique code remains to port from #3. |
| Portfolio | 1 | PR #38 is a draft with a nine-commit branch based on an older main snapshot. The latest registry and audit updates have been added directly to main. | Compare the three changed files with current main and either port any unique content or close as superseded. |
| QA Engineering Labs | 1 | PR #4 is an older API/ETL expansion branch based on a previous main SHA and is not currently mergeable. | Review only for unique tests or documentation not already in main; otherwise close as superseded after confirmation. |

### PR handling rules

- An open PR is not evidence that a feature is shipped.
- A green PR run is not evidence that the current default branch contains that code.
- Before merging, compare the PR head with current main, run the exact project tests, and re-check the diff after rebasing.
- Do not close a PR only because it is old or behind. Close it only after confirming that its unique changes are either merged, deliberately rejected, or preserved elsewhere.
- Keep large feature sets split by independently reviewable boundaries when doing so does not break their dependency sequence.


## Fluxus Lima delivery update — 19 December 2026

The public [Fluxus Lima main branch](https://github.com/blvxx/Fluxus-Lima-Excel.CSV) now includes the local-first product and a separate, optional Team backend:

- The native desktop shell wraps the authenticated loopback server. Both Windows and macOS bundles passed in [Desktop bundles run 50462200705](https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/50462200705) on code revision `7595b46a`. They remain unsigned pilot artifacts, not public installers.
- A new [tagged desktop release workflow](https://github.com/blvxx/Fluxus-Lima-Excel.CSV/blob/main/.github/workflows/desktop-release.yml) publishes Windows/macOS ZIP archives and a SHA-256 checksum file for supported `desktop-vX.Y.Z` tags. No release tag has been pushed yet; no release was published.
- Optional local run history remains disabled by default and creates its SQLite database only after an explicit user choice. It stores a bounded set of timestamps, file extensions and numeric summary metadata, never uploaded files, filenames, SKUs or cell values.
- The separate Team API alpha adds OIDC authentication, PostgreSQL workspaces, roles/invitations, bounded temporary CSV/XLSX uploads, privacy-reduced run history, packaged Alembic migrations and a self-managed Docker Compose image. The API and container are in `main`, but the service is not hosted, has no browser frontend or invitation mailer, and has not received an independent multi-tenant security review. It is not approved for real customer data.
- Team API authorization and HTTP behavior were hardened: viewers cannot delete runs, and workspace deletion returns an empty-body `204`. The example PostgreSQL password generation is URL-safe, secrets are excluded from Git, and CI covers both regression tests.
- Full main CI passed in [run 50462437320](https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/50462437320) at exact SHA `4d5f95a6`: all six Python/OS matrix jobs passed, including wheel build/metadata validation, Team-extra and migration smoke checks, Docker Compose validation and Team image build. The Windows/macOS bundle run above passed on the immediately preceding code SHA; the later commit added only the tagged release workflow and distribution documentation.
- PRs #16, #17 and #23 were closed as superseded, with explanatory comments. No old branch was merged. The remaining PRs #11–#14 are a stacked, overlapping local-assistant/profile/mapping chain; they remain open for targeted review rather than wholesale merging.

The registry row now points to Fluxus Lima's exact current main SHA and successful CI run. GitHub reports four open PRs (#11–#14) and one open issue for this repository.

## E2E Automation delivery update — 19 December 2026

The public [E2E Automation main branch](https://github.com/blvxx/E2E-Automation) now reports test results from generated JSON, not hard-coded workflow totals. The shared formatter is dependency-free and covered by five Node built-in unit tests.

- Todo Playwright on exact current main SHA `c1ad937a`: **60/60** browser executions passed across Chromium, Firefox and WebKit. [Workflow run 50455651759](https://github.com/blvxx/E2E-Automation/actions/runs/50455651759). The HTML/JSON report and traces artifact uploaded successfully.
- Workboard on the same SHA: **21/21** Vitest domain tests and **30/30** Playwright executions passed. [Workflow run 50455651725](https://github.com/blvxx/E2E-Automation/actions/runs/50455651725). The report artifacts and verified static bundle uploaded; the publish job succeeded.
- GitHub Pages build/deployment passed in [run 50455650506](https://github.com/blvxx/E2E-Automation/actions/runs/50455650506).
- PRs #4 and #5 remain open drafts, but their feature is now implemented directly on main. PR #3's documentation has been reviewed and updated replacements are on main. No PR was merged or closed.

The current registry reflects the exact main SHA and verified test runs. GitHub currently reports three open PRs and no open issues for this repository.



## Repository governance foundation — 19 December 2026

The public GitHub portfolio now has a versioned repository operating system.

- docs/project-registry.json schema v2 is the canonical public-only registry. It stores each project's maturity, scope, limitations, last human-reviewed SHA, automation profile, remediation priority and next actions. Current branch/CI/PR state is resolved live; copied workflow counters and old current-main SHA claims were removed from the registry.
- docs/REPOSITORY_OPERATING_SYSTEM.md defines the source-of-truth hierarchy, lifecycle vocabulary, Definition of Done, CI/evidence policy, PR hygiene, privacy rules, release gates and maintenance cadence.
- docs/REMEDIATION_BACKLOG.md captures durable P0–P3 actions for all 12 public repositories. docs/AUTOMATION_CATALOG.md separates live automation from proposed future automation.
- scripts/check_project_registry.py now audits public inventory, current default branch SHA, latest relevant workflow per workflow on that exact SHA, open/stale PRs, stale issues, descriptions, topics, detected license and branch protection state.
- The weekly workflow is scheduled for Mondays and supports manual dispatch. It uploads a machine-readable JSON report and writes a Markdown job summary. It has read-only permissions and does not mutate any source repository.
- The inventory discovery is anonymous and public-only. Private repositories are excluded from detailed API inspection and generated artifacts.
- The scanner exits non-zero for critical inventory or current-main CI failures; warnings remain visible without failing the audit by default. Transient API failures are reported as unknown/warnings.
- Registry schema validation now requires a concrete next action, last-reviewed SHA, review date and automation profile for each public project.

**Known limitation:** the health scanner is a governance and hygiene check, not a full source-code review, a security penetration test, a dependency vulnerability scanner, or proof that all child projects ran. Each child suite still needs its own exact-SHA workflow evidence and manual acceptance where applicable.

The weekly report is the reminder mechanism; the remediation backlog remains the human decision queue. No PRs were merged or closed, no branches were deleted, and no private repository was touched during this foundation change.
