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
