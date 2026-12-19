# GitHub automation catalogue

This catalogue separates automation already in place from proposed follow-up work. It is intentionally conservative: automated observation is preferred over automatic repository mutation.

## Active automation on the public portfolio

| Automation | Trigger | Scope | Output |
|---|---|---|---|
| Static portfolio validation | Push/PR/manual | HTML pages, local links, anchors, metadata, assets and registry schema | Workflow result |
| Public repository health audit | Weekly Monday; push to registry/checker; manual dispatch | All public repos in the registry | Job summary + 30-day JSON artifact |
| Exact-SHA CI check | Inside repository health audit | Latest push/schedule/manual run per workflow on current default branch SHA | CI state per repository |
| PR hygiene check | Inside repository health audit | Open PRs not updated for 14 days | Count, titles, links and age |
| Repository inventory drift | Inside repository health audit | Public repos owned by blvxx compared with central registry | Missing/unregistered public repository finding |
| Metadata hygiene | Inside repository health audit | Description, topics, detected license and branch protection state | Findings in report |

The health workflow uses read-only permissions. It never writes to the other repositories.

## Current operational updates — 19 December 2026

- Four governance-aware path-filter updates are live in Python Backend Projects, QA Engineering Labs, Web Development Services and Application Support Labs. Their workflow scopes remain deliberately distinct: full child-project checks versus root inventory integrity are not conflated.
- The public health report on 19 Dec recorded 12 public repositories, zero inventory errors and no private repository exposure. The snapshot had 11 repositories with successful exact-SHA CI and the portfolio's own push workflows still running at scan time.
- Four superseded PRs were closed only after their contents were verified on main in a newer form: E2E Automation #3/#4/#5 and QA Engineering Labs #4. Two profile Dependabot action updates were merged after successful PR validation.
- HookStorm current main has 8/8 full CI jobs and Chromium UI regression green; seven feature/dependency PRs remain for deliberate dependency-aware review.
- A free, idempotent Windows Engineering Board bootstrapper is prepared in the portfolio repo. It requests GitHub CLI Projects permission through the user's own browser login and discovers only public repositories. It is not yet executed and does not create resources until the owner runs it.

## Unified CI evidence matrix — implemented 19 December 2026

- [x] Add an explicit workflow manifest to the central registry for all 12 public repositories. Each target records its workflow file, tested scope, trigger mode and purpose.
- [x] Match each declared target to its latest run on the default branch and separately identify a run on the exact current SHA. Older successful runs are labelled **stale**, never presented as current evidence.
- [x] Add aggregate target counts and a compact public-only JSON snapshot at `docs/ci-status.json`. Issue titles, PR titles, private repository names and source/customer data are excluded from this snapshot.
- [x] Publish the [CI Evidence dashboard](https://blvxx.github.io/portfolio/ci-status.html); it renders the central JSON snapshot and links back to each workflow/run.
- [x] Have the weekly/manual public health audit refresh the snapshot on `main`, then dispatch the static portfolio validator against the newly published file.
- [x] Keep child-lab coverage distinct from inventory integrity. In particular, QA Engineering Labs and Application Support Labs display inventory checks separately from the tests of each child suite.
- [ ] Add actual test-result counts from JUnit/Playwright/Vitest/pytest artifacts. The current matrix confirms workflow execution and conclusion, not the number of cases passed or skipped.

**State semantics:** `success` / `failure` / `in_progress` / `cancelled` apply to a run on the exact current SHA. `stale` means a previous main SHA has a recorded run; `never_run` means no main-branch run was observed for that workflow. Path-scoped and scheduled/manual workflows can legitimately be stale after an unrelated documentation-only commit.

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

## Recommended next automation phases

### Phase A — evidence generation
- Derive test counts from JUnit/Playwright/Vitest/pytest reports and publish one machine-readable summary per child application.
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
