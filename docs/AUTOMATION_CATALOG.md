# GitHub automation catalogue

This catalogue separates automation already in place from proposed follow-up work. It is intentionally conservative: automated observation is preferred over automatic repository mutation.

## Active automation on the public portfolio

| Automation | Trigger | Scope | Output |
|---|---|---|---|
| Static portfolio validation | Push/PR/manual | HTML pages, local links, anchors, metadata, assets and registry schema | Workflow result |
| Public repository health audit | Every 6 hours; push to registry/checker; manual dispatch | All public repos in the registry | Job summary + 30-day JSON artifact |
| Exact-SHA CI check | Inside repository health audit | Latest push/schedule/manual run per workflow on current default branch SHA | CI state per target and repository |
| Test report metrics | Inside repository health audit | Public JUnit XML, Playwright JSON, Vitest JSON and Allure result artifacts attached to declared quality workflow runs | Aggregate counts in `docs/ci-test-metrics.json` and CI Evidence dashboard |
| PR hygiene check | Inside repository health audit | Open PRs not updated for 14 days | Count, titles, links and age |
| Repository inventory drift | Inside repository health audit | Public repos owned by blvxx compared with central registry | Missing/unregistered public repository finding |
| Metadata hygiene | Inside repository health audit | Description, topics, detected license and branch protection state | Findings in report |

The health workflow inspects other repositories with read-only requests. It publishes the compact CI/test-metrics snapshots and maintains one aggregated CI-failure issue in this portfolio repository; it never writes to, merges, closes PRs in, or changes settings on the other repositories. The metrics collector reads only repositories confirmed public by the source snapshot, matches artifacts by exact workflow run ID, uses bounded ZIP sizes/file counts, and publishes aggregate counters only. Missing artifacts and unsupported reports remain explicit unavailable states, never zero-test claims.

**Cross-repository artifact download permission:** GitHub's built-in `GITHUB_TOKEN` is scoped to the portfolio repository, so it cannot download Actions artifacts from the other public repositories. Automatic refresh uses the portfolio Actions secret `PUBLIC_REPO_ACTIONS_READ_TOKEN`, containing a fine-grained PAT with **Actions: read-only** access to all 12 registered public repositories.

**Credential verification — 19 December 2026:** `PUBLIC_REPO_ACTIONS_READ_TOKEN` is confirmed by the workflow preflight as an active credential for `blvxx`. Artifact metadata requests and ZIP downloads are authenticated. The collector handles GitHub's signed-storage redirect without forwarding the GitHub bearer token to the external storage host. The end-to-end public health audit now succeeds; the token is never logged and remains outside the repository.

The collector fails closed if metadata listing or every eligible ZIP download fails, preserving the last validated snapshot. It does not publish empty counters when access is denied.

## Current operational updates — 19 December 2026

- Four governance-aware path-filter updates are live in Python Backend Projects, QA Engineering Labs, Web Development Services and Application Support Labs. Their workflow scopes remain deliberately distinct: full child-project checks versus root inventory integrity are not conflated.
- The current public health audit confirmed exactly 12 public repositories and no private repository exposure. Its snapshot tracks 38 workflow targets. The 19 December 2026 report-ingestion rollout reached 31 targets with machine-readable report data (7,811 executions; 7,544 passed; 267 skipped; no failures/errors/flaky). One portfolio-validation target was still in progress at snapshot time; its workflow subsequently passed. Six targets are intentionally non-test inventory, deployment, asset-generation or data-refresh workflows.
- Four superseded PRs were closed only after their contents were verified on main in a newer form: E2E Automation #3/#4/#5 and QA Engineering Labs #4. Two profile Dependabot action updates were merged after successful PR validation.
- HookStorm current main has 8/8 full CI jobs and Chromium UI regression green; five open draft PRs remain for deliberate dependency-aware review.
- The Blvxx Engineering Board (Project #2) has been created and linked to all 12 public repositories. The local Windows sync is installed hourly and at user logon, uses the stable self-updating runner, and has completed a real sync. GitHub built-in Auto-add is not used because the local sync covers 12 repositories while the GitHub Free Auto-add allowance is one repository.

## Unified CI evidence matrix — implemented 19 December 2026

- [x] Add an explicit workflow manifest to the central registry for all 12 public repositories. Each target records its workflow file, tested scope, trigger mode and purpose.
- [x] Match each declared target to its latest run on the default branch and separately identify a run on the exact current SHA. Older successful runs are labelled **stale**, never presented as current evidence.
- [x] Add aggregate target counts and a compact public-only JSON snapshot at `docs/ci-status.json`. Issue titles, PR titles, private repository names and source/customer data are excluded from this snapshot.
- [x] Publish the [CI Evidence dashboard](https://blvxx.github.io/portfolio/ci-status.html); it renders the central JSON snapshot and links back to each workflow/run.
- [x] Have the six-hourly/manual public health audit refresh the snapshot on `main`; run the static portfolio validator in the same job against the freshly generated file before publishing.
- [x] Keep child-lab coverage distinct from inventory integrity. In particular, QA Engineering Labs and Application Support Labs display inventory checks separately from the tests of each child suite.
- [x] Add actual test-result counts from JUnit XML, Playwright JSON, Vitest JSON and Allure result artifacts, with explicit missing/unsupported/unavailable states.
- [x] Validate the public-only test metrics snapshot against the CI source timestamp, exact repository/target set, report formats and reconciled counters before publishing.
- [x] Display total test executions and per-target unique-case counts alongside CI workflow state. A multi-OS/Python matrix is shown as total executions plus deduplicated unique cases.
- [x] Instrument every registered quality target with a machine-readable JUnit, Playwright, Vitest or Allure report, and verify that the owning workflow uploads the report artifact. Non-test inventory, deployment, asset-generation and data-refresh targets remain explicitly separate.
- [x] Add JUnit reporting for aggregate real-data and SQL quality gates where the pipeline does not use a unit-test framework; each such report intentionally represents one gate case, not an invented count of SQL assertions.

**State semantics:** `success` / `failure` / `in_progress` / `cancelled` / `skipped` / `unknown` apply to a run on the exact current SHA. `stale` means a previous main SHA has a recorded run; `never_run` means no main-branch run was observed for that workflow. Path-scoped and scheduled/manual workflows can legitimately be stale after an unrelated documentation-only commit. Snapshot generation fails closed unless the public inventory is complete and every registered repository has a confirmed public visibility and main SHA; a failed/limited API response never replaces the last valid snapshot.

## Automated CI failure issue — implemented 20 December 2026

The public repository health audit runs every six hours. After a successful public-only inventory and snapshot publication, `scripts/report_ci_failures.py` checks verification targets in `docs/ci-status.json` and creates or refreshes one issue in `blvxx/portfolio` when a workflow has failed on the exact current default-branch SHA.

- The report ignores pull-request runs, stale runs and failures from older SHAs.
- One open issue with label `automation:ci-failure` is reused; the automation replaces only its marked report block and preserves human notes.
- If no exact-current-main failures are present, no issue is created or changed.
- The automation never closes issues, merges PRs, changes source code or writes to other repositories.
- The workflow's built-in `GITHUB_TOKEN` has `issues: write` only for the portfolio repository. The separate `PUBLIC_REPO_ACTIONS_READ_TOKEN` remains read-only for cross-repository Actions evidence.
- The hourly local Engineering Board sync can import this aggregate issue into Project #2.

Tests in `tests/test_report_ci_failures.py` cover exact-SHA filtering, public-only enforcement, issue creation, de-duplication/update behavior and preservation of manual notes.

## Existing project-level automation to preserve

- HookStorm: cross-platform Python CI, UI tests, scenario tests, MCP checks and Windows desktop build.
- Fluxus Lima: Python/OS matrix, package checks, desktop bundles and Team container verification.
- SmartStock: unit/integration tests, PostgreSQL, migrations, ETL smoke and database backup/restore.
- WB Operations: Python 3.11/3.12 tests, Ruff and Windows SQLite backup/restore.
- E2E Automation: Chromium/Firefox/WebKit regression, Vitest domain tests, typecheck, build and verified Pages publication.
- QA Engineering Labs and Application Support Labs: separate child-lab workflows and inventory integrity checks.
- Data Analytics: root CI, individual analysis/refresh pipelines and dashboard build.
- Web Development Services: content validation and Chromium browser regression.
- GitHub Profile: local README/asset validation.

A passing child workflow verifies only the code paths and acceptance scope exercised by that workflow.

## Ready-to-install local automation — 20 December 2026

**Blvxx Engineering Board hourly public-item sync** is implemented in:
- `scripts/sync_public_project_items.ps1` and `scripts/project_priority_mapping.ps1` — public-only issue/PR discovery, duplicate skipping, dry-run mode, canonical priority/type labels, explicit Priority and Work item kind field synchronization, conflict handling and separate local state/log files.
- `scripts/install_project_sync.ps1` and `scripts/INSTALL-PROJECT-SYNC.cmd` — one-time bootstrap/upgrade plus hourly/logon Windows Task Scheduler registration using the current interactive Windows account.
- `scripts/run_project_sync.ps1` and `scripts/sync-manifest.json` — stable self-updating runner. Each scheduled run checks the public `main` branch, downloads the manifest-declared scripts through the GitHub CLI Contents API (Base64), verifies version markers and caches immutable versioned releases. If GitHub is unavailable, the last known-good cached release is used.
- `scripts/enable_project_sync_autoupdates.ps1` — one-command bootstrap that downloads and validates the runtime, then retargets the existing scheduled task to the stable runner; it does not require a ZIP.
- `scripts/RUN-PROJECT-SYNC.cmd` — one-click manual update check and sync without downloading a new ZIP.
- `scripts/REMOVE-PROJECT-SYNC.cmd` — removes only the scheduled task; leaves the updater cache and log for review.
- `tests/test_public_project_sync.ps1`, `tests/test_project_priority_mapping.ps1` and `tests/test_sync_updater.ps1` — mocked/static tests for public-only discovery, duplicate skipping, issue/PR addition, field mappings, conflicts, repeat-run idempotency, dry-run safety, fail-closed reads, manifest safety, cache fallback and Windows PowerShell compatibility.

The sync scans only repositories returned by `gh repo list blvxx --visibility public`, adds currently open issues and pull requests to Project #2, creates four canonical priority labels and seven canonical type labels in those public repositories, and updates Project Priority or Work item kind only when exactly one matching canonical label is present. Generic labels do not trigger inference. Conflicting labels are logged and skipped. It never closes, archives or deletes items. Existing Project URLs are read before any writes. GitHub credentials stay in the local GitHub CLI/Windows credential store; the updater reads only public script files through the existing GitHub CLI login and never exports or embeds a token. The scheduled task uses the current interactive Windows user and runs hourly plus at user logon. The owner confirmed the Windows installation and real sync on 20 December 2026: 12 public repositories scanned, 11 existing items linked, 48 priority labels created during initial setup, and the hourly/logon scheduled task registered. The task now invokes the stable self-updating runner; release 2026.12.20.6 was fetched and completed successfully. No recurring ZIP downloads or final bootstrap step are required.

This is the recommended GitHub Free alternative to built-in Auto-add when more than one repository must feed the same Project. GitHub Free allows one built-in Auto-add workflow, which targets one repository. The local sync requires the user's Windows computer to be awake and the same user to be signed in.

## Recommended next automation phases

### Phase A — evidence generation
- [x] Extend structured JUnit/Playwright/Vitest/Allure report coverage to every registered quality workflow; preserve explicit non-test target states rather than inferring counts from job logs.
- Generate project status cards from the central registry rather than manually repeating project names and statuses in several HTML pages.
- Add a manifest of project-owned workflows and what each one does or does not verify.

### Phase B — change-aware validation
- Run only affected child suites in monorepos, but keep a manual full-suite workflow.
- Detect source changes that affect README commands, dependencies or published artifacts.
- Validate links to public repositories, exact workflow runs and release tags with bounded retries.
- Check dependency freshness and known vulnerable packages through dedicated ecosystem tooling; keep results advisory until triage policy is agreed.

### Phase C — controlled maintenance
- Prepare draft issue recommendations for recurring failures only after deduplication against open issues.
- Offer labels for stale PRs rather than closing them.
- Use Dependabot/Renovate for dependency update PRs after reviewing action/runtime compatibility.
- Consider CODEOWNERS and required status checks once the preferred main-branch workflow is agreed.

## Explicit non-goals

Do not automate merging, force-pushing, deleting branches, deleting repositories, changing permissions, rotating secrets, publishing releases, closing PRs or changing customer data. Those operations require an explicit, scoped human decision.


## Engineering Board classification — expanded 20 December 2026

The local Windows Engineering Board sync now has seven explicit work item kinds: Bug, Feature, Tech Debt, Documentation, Automation, Research and QA. It adds `type:research` and `type:qa` labels to all 12 public repositories and migrates Project #2's existing Work item kind field without replacing the IDs of existing options.

The title/body classifier supports common English and Russian signals. It is deterministic, keyword-based and conservative: clear title signals are stronger than body signals; ambiguous ties are left unclassified; manual labels and conflicts are preserved. Priority uses P2 as the ordinary default, with P0/P1 reserved for explicit impact and urgency, and P3 for clearly optional backlog work.

The classifier is part of the existing hourly local sync, not a GitHub Actions workflow. `-DryRun` previews label and field changes without creating repository labels, mutating Project field options, adding Project items or changing fields. A full read-only inventory of every public repository is completed before write operations begin. Private repositories are out of scope.
