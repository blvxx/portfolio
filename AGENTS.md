# AGENTS.md — Engineering Portfolio

## Purpose
This repository is the public engineering portfolio website and the governance control plane for the public blvxx project portfolio. It is a publishing surface and read-only observer of external repositories; it is not the source of truth for application code.

## First reads
Read README.md, docs/REPOSITORY_OPERATING_SYSTEM.md, docs/REMEDIATION_BACKLOG.md, docs/AUTOMATION_CATALOG.md, docs/project-registry.json, the relevant page, docs/PROJECT_AUDIT.md, docs/DEVELOPMENT_PLAN.md and .github/workflows/ before editing.

## Content rules
- Link to the exact repository, branch, file, CI run or release that supports a claim.
- Distinguish implemented, in-progress, planned, demo, alpha, beta and published functionality.
- Do not invent clients, revenue, adoption, testimonials, production deployments or performance metrics.
- Keep project status synchronized with each source repository's README and current default branch.
- docs/project-registry.json schema_version 2 is the machine-readable source for all public repository scope, maturity, known limitations, last human-reviewed SHA and next actions.
- Private repositories are out of scope. Never add private repository names, URLs, source details or identifiers to the registry, reports or public pages.
- scripts/check_project_registry.py performs a read-only public repository health audit. It checks public inventory, current default branch SHA, latest relevant workflows on that exact SHA, open/stale PRs, stale issues and GitHub metadata.
- `docs/project-registry.json` also owns curated `github_metadata` (description, homepage and topics) for the exact 13 public repositories. `scripts/sync_repository_metadata.py` previews changes by default; only run it with `--apply` after reviewing the diff. It must preflight every entry as public with default branch `main`, never enumerate private repositories, and verify every PATCH by reading metadata back.
- `scripts/dispatch_never_run_workflows.py` is preview-only by default. It may dispatch only the fixed first-run workflow allowlist after preflighting public visibility, `main`, active workflow path and `workflow_dispatch`; `--dispatch` is an explicit write operation.
- A green workflow on an old commit is not current-main evidence. A successful observed workflow only verifies its own scope; it does not prove every project component was tested.
- The weekly health workflow may fail on critical errors. API outages, stale PRs and metadata gaps are reported as warnings so that transient outages do not silently become repository defects.
- The portfolio repository is exempt from its own last_reviewed_sha drift warning because changes to the governance control plane change its own SHA.
- If a source PR is open but unmerged, label it in progress; never present it as shipped.
- Prefer one canonical case study per product and re-use links rather than copying long technical descriptions across pages.
- Keep project maturity and limitations honest. A synthetic dataset, local MVP or manual test-design document is not a production deployment.

## Client data boundary

## Static asset organization
- Production raster images belong in `public/images/` as WebP, grouped by role (`hero/`, `case-studies/`, `services/`). Do not leave PNG/JPG files in the published image tree.
- Original PNG masters belong in `source-assets/png-originals/`; this directory is not copied into `dist/` or GitHub Pages.
- `src/assets/portfolio-images.ts` is the canonical URL registry for React image usage. It must use `import.meta.env.BASE_URL` so paths work under the GitHub Pages `/portfolio/` base.
- Keep the hero image eager and high priority; keep supporting imagery lazy-loaded. Decorative images use empty alt text only when adjacent text already communicates the same purpose.
- Keep production WebP files at or below 600 KiB. Use `scripts/optimize_portfolio_images.py` and the dedicated image workflow to regenerate design assets; use `scripts/capture_project_evidence.py` and its pinned-source workflow for genuine project UI and report captures.
- Moving or adding images requires updates to `docs/ASSET_CATALOG.md`, the source archive, path registry, `scripts/validate_portfolio.py` and the CI production-output check.
- The root `assets/` directory contains existing shared SVG/static resources used by the build. Do not move them without updating every consumer and `scripts/copy-legacy-pages.mjs`.
- Project evidence screenshots must come from real application HTML, actual test reports or source-repository captures at pinned commits. Never design or generate mock interface screenshots and describe them as real product evidence.
- Label synthetic FinTech screens as synthetic. Label RXB's empty upload screen as a UI capture only; never imply that it proves an actual seller report was analysed.
- Keep client/customer data, credentials and production records out of public evidence. All four public capture sources are pinned and reviewed in `docs/EVIDENCE_CATALOG.md`.
- Public FinTech QA fixtures and examples must remain synthetic. Never commit client exports, evidence, credentials, tokens, cookies, production logs or customer records to public repositories, Pages, issues or Actions artifacts.
- Client material is not accepted until the Security Readiness Checklist is verified for the actual workstation and the engagement-specific transfer, storage, access, retention, deletion and incident controls are agreed in writing.
- Treat the Client Data Handling Runbook as an operational gate, not evidence that a control is configured. Do not mark controls verified without direct evidence.
- Do not claim GDPR compliance, security certification, encryption, a secure upload portal or approved subprocessors unless independently verified for the actual service setup.

## Automation safety
- The repository health audit is read-only and uses least-privilege GitHub Actions permissions.
- The only approved branch-cleanup helper is `scripts/cleanup_hookstorm_duplicate_branches.ps1` for the four exact duplicate HookStorm refs documented in `docs/BRANCH_CLEANUP.md`. It must remain dry-run by default, require `-Apply` and exact repository confirmation, and verify visibility, PR references, protection and expected SHAs before deleting. Never broaden its allowlist or mass-delete non-main branches.
- Do not add automatic merge, PR closure, branch deletion, permission changes, secret access, release publication or cross-repository writes without an explicit user request and a separate safety review.
- Public repository discovery must be anonymous and public-only. Do not query detailed endpoints for private repositories.
- Reports may contain public repository names, public PR/issue titles, branch SHAs, workflow summaries and aggregate metadata only.
- Do not commit generated health reports, credentials, tokens or private source data.

## Engineering Board taxonomy and sync
- `type:bug`, `type:feature`, `type:tech-debt`, `type:documentation`, `type:automation`, `type:research` and `type:qa` are the canonical source labels for Project #2 Work item kind.
- Priority is sourced only from one `priority:p0`–`priority:p3` label. Keep P0/P1 for evidenced urgency or impact; P2 is the normal default; P3 is for clearly optional backlog work.
- The classifier is deterministic and keyword-based. Keep it conservative, support English and Russian wording, and leave ambiguous type ties unclassified.
- Never overwrite manual labels or resolve conflicts automatically.
- If a Project single-select field needs new options, read every existing option and preserve each existing option ID in the `updateProjectV2Field` mutation. The mutation replaces the entire option list; never send only the new options.
- Keep `-DryRun` strictly read-only, including no repository label creation, GraphQL field migration or Project writes.
- Complete all public repository Issue/PR reads before any label, Project field-option or Project item writes. Stop on any read failure.
- When changing the local sync, update the version marker in both runtime files and `scripts/sync-manifest.json`, extend mapping/integration tests, and update `docs/ENGINEERING_BOARD_RUNBOOK.md`.

## Verification
- Run python -m unittest discover -s tests -v.
- Run python scripts/validate_portfolio.py.
- If the board bootstrapper changes, ensure the Windows PowerShell parse and public-only inventory check passes in `validate-board-bootstrap`.
- For the public repository health workflow, run python scripts/check_project_registry.py --fail-on errors with a GitHub token available through the environment; never put the token in a command, file or log.
- Manually inspect navigation, mobile layout, accessibility and changed internal links in a browser.
- Record exact tested SHA and workflow URL when updating project evidence.

## Change rules
- Avoid redesigning unrelated pages in a content-only update.
- Keep semantic headings, unique titles/descriptions, keyboard focus and alt text.
- Do not add remote scripts, analytics or trackers without explicit scope.
- Update sitemap/robots only when routes change.
- Update remediation backlog and registry next_actions after material findings or completion.
