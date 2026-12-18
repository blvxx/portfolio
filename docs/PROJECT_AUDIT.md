# Engineering Portfolio — project audit

**Audit date:** 2026-12-18

## Current shape

A multi-page static engineering portfolio with a main landing page, six technical case studies, project map, Now page, engineering journal, GitHub profile README source and supporting service/engineering pages.

The portfolio is a publishing surface, not the source of truth for application code. Technical details remain in their owning repositories; the site links to those implementations and to dated verification runs.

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


## Public GitHub portfolio audit — 18 December 2026

The public profile contains 12 repositories. The private repositories accessible to the connected GitHub account were excluded from this review.

- A machine-readable snapshot is maintained in [project-registry.json](project-registry.json). It records project maturity, scope, known limitations, the observed default-branch SHA, verification SHA/run, and open PR/issue counts.
- The [read-only registry checker](../scripts/check_project_registry.py) compares current public visibility and default-branch SHA with GitHub Actions runs on that exact SHA. A successful older run is not treated as verification of current main.
- The [scheduled registry workflow](../.github/workflows/project-registry.yml) runs weekly and on manual dispatch. It uploads a JSON report and writes a GitHub Actions summary. API outages and rate limits are warnings, not portfolio-build failures.
- Static portfolio CI validates the registry schema and exact expected public repository set; unit tests exercise the external checker without network access.

### Portfolio-wide findings

1. **32 open public PRs** were present in the snapshot: HookStorm 20, Fluxus Lima 7, E2E Automation 3, portfolio 1 and QA Engineering Labs 1. The count is a triage queue, not a recommendation to merge or close every PR.
2. HookStorm's previous main CI was red due to a test referencing an undefined `urlopen` name and a missing `ui_server` fixture. Both issues were corrected on main. On exact current main SHA `66d37d1d`, the dedicated Chromium browser suite passed in [run 50330400456](https://github.com/blvxx/HookStorm/actions/runs/50330400456). The main CI matrix passed MCP, Windows/Python 3.12 and Linux/Python 3.11–3.14; macOS/Python 3.12 remained queued in [run 50330400415](https://github.com/blvxx/HookStorm/actions/runs/50330400415) at the time of this update. The separate Windows Desktop Build passed on the immediately preceding main revision `5bc0d630` in [run 50328868516](https://github.com/blvxx/HookStorm/actions/runs/50328868516).
3. Root inventory workflows in QA Engineering Labs and Application Support Labs do not run every child laboratory suite. Their evidence records explicitly identify this boundary.
4. Several repositories still lack a declared license file. No license or copyright text was changed as part of this audit.
5. The GitHub profile repository has a recent README update after its last recorded hero-image build; that older workflow does not verify the current main SHA.

### Immediate follow-up

- Finish the HookStorm cross-platform and Windows desktop CI verification.
- Resolve duplicate / stale PRs only after comparing their changes with current main. E2E Automation PR #5 is the more complete candidate for the duplicate test-summary task, but neither PR is merged at this snapshot.
- Review missing repository descriptions, topics and license declarations without changing legal terms automatically.
- Continue to distinguish code-level CI from inventory-only checks and manual acceptance.


## Pull-request backlog triage — 18 December 2026

The public repositories contained 32 open pull requests at the audit snapshot. The goal is to preserve useful work while preventing stale feature stacks from being mistaken for releasable changes.

| Repository | PRs | Finding | Recommended disposition |
|---|---:|---|---|
| HookStorm | 20 | Several feature and documentation branches are 39 commits behind current main. PR #274 is based on the #272 desktop lifecycle branch rather than main. PR #279, #277 and #276 are stale relative to current main; #276 still represents a distinct managed local receiver feature. | Rebase active product work one PR at a time. Compare #279 with the native-save work now covered by main browser tests. Retain #276 for focused review. Rebuild docs from current main instead of merging stale docs wholesale. |
| Fluxus Lima | 7 | PR #11 is the root of a stack: #12 is based on #11, #13 on #12, and #14 on #13. These historical branches are now 49 commits behind current main and contain overlapping revisions of the local assistant, profile builder, mapping and correction engine. PR #16 is based on a feature branch; #17 is based on PR #14. PR #23 is the newer consolidated Team API + desktop candidate against main, but remains 39 commits behind and changes 54 files. | Treat #23 as the primary current candidate, but review/rebase it as a new release-sized feature set. Compare #11–#17 for any unique changes before closing the old stack. Do not merge a 3,389-line Team/API/desktop change as one unreviewed unit. |
| E2E Automation | 3 | PR #4 and #5 have the same title and goal. PR #5 is newer and adds the more complete split summary, including Vitest and Playwright result reporting plus artifacts. Their branches have diverged. | Keep #5 as the preferred candidate. Verify its tests on current main before merging; close #4 as superseded only after the selected implementation lands. |
| Portfolio | 1 | PR #38 is a draft with a nine-commit branch based on an older main snapshot. The latest registry and audit updates have been added directly to main. | Compare the three changed files with current main and either port any unique content or close as superseded. |
| QA Engineering Labs | 1 | PR #4 is an older API/ETL expansion branch based on a previous main SHA and is not currently mergeable. | Review only for unique tests or documentation not already in main; otherwise close as superseded after confirmation. |

### PR handling rules

- An open PR is not evidence that a feature is shipped.
- A green PR run is not evidence that the current default branch contains that code.
- Before merging, compare the PR head with current main, run the exact project tests, and re-check the diff after rebasing.
- Do not close a PR only because it is old or behind. Close it only after confirming that its unique changes are either merged, deliberately rejected, or preserved elsewhere.
- Keep large feature sets split by independently reviewable boundaries when doing so does not break their dependency sequence.
