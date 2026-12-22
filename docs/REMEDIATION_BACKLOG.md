# Public repository remediation backlog

**Baseline:** 22 December 2026  
**Scope:** all 13 public repositories in docs/project-registry.json. Private repositories are deliberately excluded.

This is the durable work queue. The machine-readable registry keeps the next actions attached to each repository; this document explains why the work matters and what constitutes completion.

## Priority definitions

- **P0 — trust/control-plane:** incorrect public evidence or missing governance that can misrepresent several projects.
- **P1 — flagship/release risk:** unfinished work that materially affects the strongest projects, release safety or reliability.
- **P2 — portfolio depth:** improve reproducibility, technical evidence and maintainability.
- **P3 — presentation/curation:** reduce noise and improve discoverability after higher-priority engineering work.

## P0 — portfolio trust and automation

### Independent Engineering Portfolio — [repository](https://github.com/blvxx/portfolio)
- Replace manually copied current SHA and CI claims with live public repository checks.
- Keep project intent, maturity, limitations and next actions in a single registry.
- [x] Reconcile public test-count claims against JUnit evidence: WB Operations has 177 tests per Python 3.11/3.12 job plus a separate Windows backup/restore suite; QA API Automation has 40 deterministic tests plus 27 opt-in live checks; Data Analytics root CI has 35 tests. Update the portfolio claims and direct CI links against the latest successful WB Operations run (22 December 2026).
- Make the health workflow distinguish exact-SHA CI failure, no current run, an in-progress workflow and a changed SHA requiring human review.
- Do not treat API outage as proof a repository is broken; report it as an inspection warning.
- [x] Make stale-PR detection commit-aware when an aged PR is freshly touched: when `updated_at` is recent, the checker reads the head commit timestamp only from a head repository confirmed public. Label-only metadata updates no longer hide old branches; private/deleted/unavailable head repositories are reported as an incomplete activity check. Regression tests cover stale commits, recent commits and the private-head boundary. Review/comment events are not yet considered as activity.
- Acceptance: the six-hourly report covers every public repository, excludes private repositories, records exact SHA/run evidence and uploads JSON; registry schema and report generator have tests.

### Cross-repository operating model
- Every public repository has a declared purpose, maturity, boundaries, audit, development plan and a next actionable task.
- Every material claim links to source code or dated CI evidence.
- Acceptance: the central registry validates the exact expected public repository set and every entry has a last-reviewed SHA and concrete next actions.

## P1 — flagship reliability and product risks

### [HookStorm](https://github.com/blvxx/HookStorm)
- [x] Recheck all five open draft PRs against current main `b9d6e7a`: #111 is 29 ahead/218 behind; #113 is stacked on #111 (20 ahead/0 behind its base) and its latest PR CI failed; #270 is documentation-only (1 ahead/71 behind); #271 is the consolidated onboarding stream (23 ahead/71 behind); #274 is 8 ahead/1 behind its desktop-lifecycle base (the base is 5 ahead/71 behind main). No PR was merged, closed, retargeted or rebased. Exact review and next steps: [docs/PR_TRIAGE.md](https://github.com/blvxx/HookStorm/blob/main/docs/PR_TRIAGE.md).
- Split large MCP server, UI, history and test modules by responsibility without changing public interfaces.
- Complete keyboard-only, screen-reader, first-run, narrow viewport and real browser file-save acceptance.
- Finish clean-machine Windows desktop acceptance and licensing/notices/SBOM review.
- Decide whether PyPI publication is a release goal; otherwise remove any implication that it is already installable from PyPI.
- Acceptance: a tagged alpha release has reproducible install/run steps, exact CI evidence, release notes, checksums and documented platform limitations.

### [Fluxus Lima](https://github.com/blvxx/Fluxus-Lima-Excel.CSV)
- Split the 100 KB browser UI into maintainable modules and establish frontend tests around its public behavior.
- Close cached-formula-value and advanced workbook compatibility gaps; preserve fail-closed behavior when formulas may be damaged.
- Complete desktop clean-OS acceptance, signing/notarization decision and update/rollback path.
- Keep Team API self-managed alpha only until tenant isolation, rate limits, monitored cleanup and PostgreSQL backup/restore have independent acceptance.
- Acceptance: stable local CSV/XLSX workflow, documented supported workbook matrix, signed or explicitly pilot-only desktop artifacts and a security-reviewed Team API before real customer data.

### [WB Operations Intelligence](https://github.com/blvxx/WB-Operations-Intelligence)
- Add source-specific quality checks for duplicate order identities, identifier conflicts, invalid/negative quantities, suspicious stock changes and cross-source discrepancies.
- Complete fixture-backed mapping from typed source landing to canonical orders/sales/stock. Do not assume fields with similar names have identical semantics.
- Keep account scope, currency, warehouse/product crosswalks, timestamps, replay identity and quarantine behavior explicit.
- Update README and PROJECT_AUDIT after every completed collector/quality stage; the current test count and completed retry/freshness work must not regress to old numbers.
- Schedule synchronization only after cursor recovery, token pacing, idempotency, freshness and operational alerting have clear acceptance criteria.
- Acceptance: a source fixture can be imported, audited, normalized, replayed safely and reconciled with an explainable row-level result, without leaking identifiers in summaries.

### [E2E Automation](https://github.com/blvxx/E2E-Automation)
- Disposition the two duplicate CI summary PRs and the documentation PR after verifying current main already contains equivalent work.
- Add a manual acceptance record for keyboard-only interaction, reduced motion, screen reader and at least one real mobile browser/device.
- Keep Workboard labelled as frontend-only; do not imply authentication, backend or multi-device collaboration.
- Acceptance: no duplicate active PRs, exact-current-SHA E2E evidence and dated manual accessibility notes.

### [QA Engineering Labs](https://github.com/blvxx/qa-engineering-labs)
- Correct copied API test totals and establish one generated result summary per child lab.
- Distinguish root inventory validation from child test execution.
- Add an exact-SHA evidence table for API Automation, Booking, Checkout, FinTech and DWH.
- Review old PR #4 and either rebase its useful changes or close it as superseded.
- Keep physical-device/mobile coverage labelled as design-only until actually executed.
- Turn FinTech into a client-facing service demonstration: duplicate webhook delivery → transient sync error/retry → source-to-ledger discrepancy → written report, with synthetic-only boundaries explicit.
- Validate the €99 paid-pilot offer with individually tailored outreach to 15–20 integration agencies and SaaS products; record replies, objections and the outcome. A green CI run or a positive reply is not a paid-pilot conversion.
- Acceptance: each automated child lab has an owner workflow, supported runtime, deterministic test count, latest verified SHA and documented external dependency boundary; commercial validation requires at least one paid, client-authorised sandbox pilot or an explicit negative market-test result.

## P2 — technical depth and reproducibility

### [Python Backend Projects](https://github.com/blvxx/python-backend-projects)
- Create an independent test and runtime matrix for Telegram Assistant, AI Support Triage and SME Business Assistant.
- Preserve deterministic behavior as the default for the SME assistant; measure model accuracy, latency and cost before making model-performance claims.
- Add clear deployment/rollback and operational recovery evidence for Telegram.
- Acceptance: each project can be installed and verified independently using its own documented environment.

### [SmartStock ERP Analytics](https://github.com/blvxx/SmartStock-ERP-Analytics)
- Define a named 1C configuration/export contract and test fixtures against its actual field and lifecycle semantics.
- Split dashboard composition from storage and ETL orchestration; avoid a broad rewrite.
- Continue testing batch replay, transaction rollback, backup/restore and forecast maturity.
- Acceptance: reproducible ETL and reconciliation report for a named source contract; retain explicit synthetic-data and safe-replay disclosures.

### [Data Analytics Projects & Dashboards](https://github.com/blvxx/Data-Analytics-Projects-Dashboards)
- Store source version, retrieval date, checksum and transformation version with generated analysis.
- Add Python/SQL/dashboard parity tests for shared KPIs and cohort definitions.
- Preserve aggregate-only public report contracts.
- Acceptance: a fresh run from declared sources reproduces the same metric definitions and records dataset provenance.

### [RXB — разбор удержаний](https://github.com/blvxx/RXB)
- Validate report completeness and deduction rules against several genuinely anonymized Wildberries seller exports before making accuracy or savings claims.
- Run structured seller interviews and a manual paid-pilot test before investing in Ozon support or larger automation.
- Keep every flagged amount traceable to source rows and preserve manual review before any claim or financial conclusion.
- Acceptance: an anonymized real export can be processed reproducibly, the reviewer can trace every flagged row to its source, and a seller can understand the limits without being promised a refund.

### [Application Support Labs](https://github.com/blvxx/application-support-labs)
- Prioritise the L2 API/SQL incident lab and the end-to-end incident investigation lab.
- Standardise runbooks: symptom, impact, scope, safe read-only command, expected output, escalation, rollback and evidence.
- Verify PowerShell and diagnostic scripts remain read-only by default.
- Automate child-lab inventory and exact-SHA workflow evidence without forcing all environments into one dependency set.
- Acceptance: a reviewer can reproduce the diagnosis using synthetic evidence and distinguish verified facts from hypotheses.

## 22 December 2026 — focused follow-up audit

### HookStorm — branch and PR review
- [x] Recheck all 275 branches and five open draft PRs against current main `57bd5c1`; record branch tips, open-PR head/base set and dependencies in `docs/PR_TRIAGE.md`.
- [x] Identify four duplicate branch-ref pairs with identical tip SHAs. The exact local cleanup script is `scripts/cleanup_hookstorm_duplicate_branches.ps1`; it is dry-run by default, checks public visibility, open PR references, protection and expected SHAs, then verifies each deletion. No branch was deleted from this audit session.
- [x] Refresh `docs/MANUAL_WINDOWS_ACCEPTANCE.md` to the latest successful Windows review artifact (run 50630832867). Hosted Windows build, packaged app smoke, TLS and installer lifecycle checks passed; owner-led clean-machine UI, download, keyboard and screen-reader acceptance remains pending.
- [ ] Rebase/port #271, #111, #113 and #274 in dependency order; #270 remains a focused documentation review. Do not merge any draft PR merely because its previous CI was green.

### Fluxus Lima — workbook and desktop acceptance
- [x] Review `docs/xlsx-compatibility.md`, XLSX preflight tests, formula-correction guardrails and desktop distribution boundaries.
- [x] Verify latest main CI and browser E2E success (runs 51087078176 and 51087078117); earlier desktop bundle run 50654001573 remains applicable to runtime sources because subsequent six commits changed only CI, docs, README and a demo script.
- [ ] Validate an anonymized real seller workbook on a clean Windows/macOS machine. Current bundles are unsigned/not notarized and remain pilot artifacts, not production installers.

### WB Operations Intelligence — canonical mapping safety
- [x] Review typed source landings, identifier crosswalks, architecture and `WILDBERRIES_NORMALIZATION_V1.md`.
- [ ] Keep provider-to-canonical writes blocked until real anonymized source fixtures establish order lifecycle, sale/return direction, amount/currency semantics, warehouse identity and stock metric/effective-time rules. Never map WB stock `quantity` to physical `on_hand` without a verified contract.
- [ ] After fixtures are approved, implement mappings one source family at a time with provenance, quarantine and idempotent replay tests.

### Actions — classify gaps accurately
- [x] Review the previous seven `never_run` targets: all workflow files exist and have `workflow_dispatch`. Correct the stale Support Data Analytics registry path from nonexistent `data-analytics.yml` to `support-operations-analytics.yml`; a successful historical run is now recorded for that target, so six first-run workflows remain.
- [x] Classify most stale targets as path-scoped/scheduled historical successes rather than CI failures. Record exact SHA and mode; do not make a workflow run on unrelated docs changes purely to clear a badge.
- [x] Add `scripts/dispatch_never_run_workflows.py` and `docs/FIRST_RUN_ACTIONS.md`; the dispatcher targets only the six current `never_run` workflows, preview is read-only and `--dispatch` is explicit. No workflow was dispatched during this audit.
- [ ] Run each first-run workflow once after reviewing the preview. Keep `incident-lab.yml` (focused analyzer smoke/patterns) and `incident-ops.yml` (Python 3.11/3.12 suite plus CLI/report checks) separate until an intentional CI redesign preserves both evidence scopes.

### RXB — real-data validation
- [ ] Obtain genuinely anonymized Wildberries seller exports and independently confirmed control totals. No real seller export was available in this audit, so no accuracy, savings or refund claim is supported yet.
- [ ] Preserve the source file locally; record safe aggregate checks and row-level provenance in private working notes. Do not commit commercial source payloads to the public repository.

### Public GitHub metadata
- [x] Add a reviewed metadata plan for the exact 13 public repositories to `docs/project-registry.json`.
- [x] Add a dry-run-first GitHub CLI synchronizer. `--apply` is required for writes; every repo is preflighted as public with `main` default branch and every change is read-back verified.
- [ ] Apply the preview after reviewing it in the authenticated Windows GitHub CLI session; private repositories are not part of the allowlist.

## P3 — focus and presentation

### [Web Development Services](https://github.com/blvxx/Web-Development-Services)
- Keep the three to five strongest showcase sites; archive or de-emphasise weaker concepts rather than expanding the catalogue.
- Split the global stylesheet and large standalone HTML pages as part of bounded changes.
- Add keyboard/accessibility checks and dated Lighthouse evidence with environment details.
- Keep demo forms and concept work clearly distinct from real customer deliveries.
- Acceptance: a focused showcase with working routes, responsive evidence and no unsupported client claims.

### [GitHub Profile](https://github.com/blvxx/blvxx)
- Check which visual assets are referenced; remove only unused variants after repository-wide reference search.
- Keep one canonical project summary source and link to the main portfolio for detail.
- Add repository description/topics and document asset origins/licensing.
- Acceptance: fast profile orientation, valid local assets and no stale test counts.

## Cross-repository rules

- Do not open a new project while P0 work is unfinished.
- Do not merge a PR only because it is old or green; inspect its base, changes and dependencies.
- Do not copy test counts from memory; retrieve them from the exact workflow result.
- Do not claim a real deployment, customer, production metric or marketplace integration unless independently evidenced.
- After each material task, update the local project audit/plan and the central next-action field.
