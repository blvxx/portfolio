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


## Public GitHub portfolio audit — 19 December 2026

The public profile contains 12 repositories. The private repositories accessible to the connected GitHub account were excluded from this review.

- A machine-readable snapshot is maintained in [project-registry.json](project-registry.json). It records project maturity, scope, known limitations, the observed default-branch SHA, verification SHA/run, and open PR/issue counts.
- The [read-only registry checker](../scripts/check_project_registry.py) compares current public visibility and default-branch SHA with GitHub Actions runs on that exact SHA. A successful older run is not treated as verification of current main.
- The [scheduled registry workflow](../.github/workflows/project-registry.yml) runs weekly and on manual dispatch. It uploads a JSON report and writes a GitHub Actions summary. API outages and rate limits are warnings, not portfolio-build failures.
- Static portfolio CI validates the registry schema and exact expected public repository set; unit tests exercise the external checker without network access.

### Portfolio-wide findings

1. **32 open public PRs** were present in the snapshot: HookStorm 20, Fluxus Lima 7, E2E Automation 3, portfolio 1 and QA Engineering Labs 1. The count is a triage queue, not a recommendation to merge or close every PR.
2. HookStorm's previous main CI was red due to a test referencing an undefined `urlopen` name and a missing `ui_server` fixture. Both issues were corrected on main. On exact current main SHA `66d37d1d`, the dedicated Chromium browser suite passed in [run 50330400456](https://github.com/blvxx/HookStorm/actions/runs/50330400456). The main CI workflow later completed with an overall failure because its macOS/Python 3.12 job was cancelled; the other six matrix jobs passed in [run 50330400415](https://github.com/blvxx/HookStorm/actions/runs/50330400415). The dedicated Chromium browser suite passed in run 50330400456. The cancellation is not evidence that the macOS tests failed, but the workflow is not green and needs a clean rerun. The separate Windows Desktop Build passed on the immediately preceding main revision `5bc0d630` in [run 50328868516](https://github.com/blvxx/HookStorm/actions/runs/50328868516).
3. Root inventory workflows in QA Engineering Labs and Application Support Labs do not run every child laboratory suite. Their evidence records explicitly identify this boundary.
4. Several repositories still lack a declared license file. No license or copyright text was changed as part of this audit.
5. The GitHub profile repository has a recent README update after its last recorded hero-image build; that older workflow does not verify the current main SHA.
6. Fluxus Lima has advanced on main: an optional native desktop shell and privacy-preserving local history were added, with cross-platform CI evidence. The Team API candidate remains separate and has not been merged.

### Immediate follow-up

- Finish the HookStorm cross-platform and Windows desktop CI verification.
- Keep Fluxus Lima PR #23 isolated until its workspace-delete response and tests are corrected and its Team-specific security/deployment gates are independently reviewed.
- Resolve duplicate / stale PRs only after comparing their changes with current main. E2E Automation PR #5 is the more complete candidate for the duplicate test-summary task, but neither PR is merged at this snapshot.
- Review missing repository descriptions, topics and license declarations without changing legal terms automatically.
- Continue to distinguish code-level CI from inventory-only checks and manual acceptance.


## Pull-request backlog triage — 18 December 2026

The public repositories contained 32 open pull requests at the audit snapshot. The goal is to preserve useful work while preventing stale feature stacks from being mistaken for releasable changes.

| Repository | PRs | Finding | Recommended disposition |
|---|---:|---|---|
| HookStorm | 20 | Several feature and documentation branches are 39 commits behind current main. PR #274 is based on the #272 desktop lifecycle branch rather than main. PR #279, #277 and #276 are stale relative to current main; #276 still represents a distinct managed local receiver feature. | Rebase active product work one PR at a time. Compare #279 with the native-save work now covered by main browser tests. Retain #276 for focused review. Rebuild docs from current main instead of merging stale docs wholesale. |
| Fluxus Lima | 7 | The code from #11–#14 is already present in main; PR #16's desktop wrapper is now superseded by a smaller main implementation; PR #17's optional local SQLite history has been ported with privacy and HTTP integration tests. PR #23 is now 43 commits behind and 19 ahead with 54 changed files; its desktop portion overlaps with main, leaving the Team API as the main unique feature. Review found its workspace DELETE endpoint promises 204 but returns JSON content=None, and there is no workspace-delete regression test. Compose DB password interpolation also requires URL-safe credential guidance. | Keep #23 open but do not merge. Fix the 204 response and add owner/forbidden/empty-body tests, document safe PostgreSQL password generation or URL encoding, then rebase and run the complete Team API/migration/Docker matrix plus independent tenant-isolation review. Do not close old PRs until their unique code is confirmed preserved. |
| E2E Automation | 3 | PR #4 and #5 duplicate the split test-summary task. The full capability is now independently implemented on main in `8eb652a8`: runtime Playwright JSON results for Todo, separate Workboard Playwright + Vitest JSON totals, five helper unit tests, always-uploaded HTML/JSON/traces and successful Pages publication. PR #3 remains a separate documentation/agent-instructions candidate and needs its own diff review. | Do not merge #4 or #5 over the implementation now on main. Keep both drafts open until their diffs are rechecked and deliberately dispositioned; inspect PR #3 for any unique docs that should be ported. |
| Portfolio | 1 | PR #38 is a draft with a nine-commit branch based on an older main snapshot. The latest registry and audit updates have been added directly to main. | Compare the three changed files with current main and either port any unique content or close as superseded. |
| QA Engineering Labs | 1 | PR #4 is an older API/ETL expansion branch based on a previous main SHA and is not currently mergeable. | Review only for unique tests or documentation not already in main; otherwise close as superseded after confirmation. |

### PR handling rules

- An open PR is not evidence that a feature is shipped.
- A green PR run is not evidence that the current default branch contains that code.
- Before merging, compare the PR head with current main, run the exact project tests, and re-check the diff after rebasing.
- Do not close a PR only because it is old or behind. Close it only after confirming that its unique changes are either merged, deliberately rejected, or preserved elsewhere.
- Keep large feature sets split by independently reviewable boundaries when doing so does not break their dependency sequence.


## Fluxus Lima delivery update — 19 December 2026

The public [Fluxus Lima main branch](https://github.com/blvxx/Fluxus-Lima-Excel.CSV) now includes two independent local-first additions:

- The optional native desktop shell wraps the existing authenticated loopback server without adding file sync, cloud upload or marketplace connectivity. The Windows and macOS PyInstaller artifacts were built successfully in [Desktop bundles run 50454338334](https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/50454338334) at code revision `e5efdfec`. They are unsigned pilot artifacts, not public installers.
- Optional local run history is disabled by default and creates its SQLite database only after an explicit user choice. It stores a bounded set of timestamps, file extensions and numeric summary metadata, never uploaded files, filenames, SKUs or cell values. Disabling storage stops new writes; clearing records requires a separate explicit action.
- Full main CI passed in [run 50454338271](https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/50454338271): all six Python matrix jobs succeeded across Python 3.11–3.14 on Linux plus Windows and macOS on Python 3.12; the Python 3.11 job ran 235 tests and package/wheel smoke checks. The exact current main documentation revision also passed all six jobs in [run 50454478396](https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/50454478396).
- The old local assistant feature stack (#11–#14) is already covered by main. The unique desktop and local history features from #16/#17 have been ported to main; the PRs remain open pending deliberate stale-PR disposition.
- PR #23 remains unmerged. Its 3,389-line Team API work is not required for local desktop/history; it must stay a separate release decision. A review identified a broken `204 No Content` contract and missing workspace-deletion tests. Hosted deployment, rate limiting, invitation email, backups, independent security review and signed desktop binaries remain release gates.

The registry snapshot above points to Fluxus Lima's exact current main SHA and verified CI run. The issue count was refreshed from GitHub at the same time: seven open PRs and one open issue.


## E2E Automation delivery update — 19 December 2026

The public [E2E Automation main branch](https://github.com/blvxx/E2E-Automation) now reports test results from generated JSON, not hard-coded workflow totals. The shared formatter is dependency-free and covered by five Node built-in unit tests.

- Todo Playwright on exact main SHA `8eb652a8`: **60/60** browser executions passed across Chromium, Firefox and WebKit. [Workflow run 50455283149](https://github.com/blvxx/E2E-Automation/actions/runs/50455283149). The HTML/JSON report and traces artifact uploaded successfully.
- Workboard on the same SHA: **21/21** Vitest domain tests and **30/30** Playwright executions passed. [Workflow run 50455283104](https://github.com/blvxx/E2E-Automation/actions/runs/50455283104). The report artifacts and verified static bundle uploaded; the publish job succeeded.
- GitHub Pages build/deployment passed in [run 50455281470](https://github.com/blvxx/E2E-Automation/actions/runs/50455281470).
- PRs #4 and #5 remain open drafts, but their feature is now implemented directly on main. PR #3 remains to be reviewed for unique agent/docs content. No PR was merged or closed.

The current registry reflects the exact main SHA and verified test runs. GitHub currently reports three open PRs and no open issues for this repository.
