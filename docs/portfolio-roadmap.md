# GitHub Engineering Portfolio Roadmap

Last reviewed: 2026-12-19

This roadmap treats the public GitHub presence as one coherent engineering project and personal identity. The goal is to make the work, thinking, products, experiments and engineering standards visible as a living body of work.


## Public repository evidence registry

- [x] Add a machine-readable registry for all 12 public repositories with maturity, known limitations, current main SHA and the exact revision/run used as verification evidence.
- [x] Add a read-only weekly/manual GitHub API check for public visibility, default-branch freshness and successful CI on the exact current SHA.
- [x] Keep API outages and rate limits as warnings; the scheduled report must not mutate repositories or publish unverified claims.
- [ ] Use the registry to generate or validate repeated summaries across the landing page, case studies, Now page and engineering map.
- [ ] Verify remaining PR backlogs, releases, repository descriptions, topics and declared licenses.

## Portfolio scope

- **12 public repositories** are included in the public-facing portfolio.
- **4 private repositories** are intentionally excluded from public README rollout and public portfolio navigation.
- The canonical public entry point is [blvxx.github.io/portfolio](https://blvxx.github.io/portfolio/).
- The canonical GitHub profile README is [blvxx/blvxx](https://github.com/blvxx/blvxx); its maintained source copy is `github-profile-readme.md` in this repository.
- Product documentation stays in each product repository. The main page connects the projects into one story without duplicating technical documentation.

## P0 — Finish the public entry points and release integrity

- [x] Refresh the GitHub profile README and synchronize its maintained copy.
- [x] Refresh portfolio repository navigation and add a single visual-system guide.
- [x] Add a shared personal-card insertion point to all 12 public root README files and three additional Russian-language README variants.
- [x] Expand the main engineering page with SmartStock, Fluxus Lima, Data Analytics and Python Backend case studies.
- [x] Add four self-hosted SVG architecture / workflow diagrams to HookStorm, SmartStock, Application Support Labs and QA Engineering Labs; link them from their READMEs, GitHub profile and portfolio site.
- [x] Add a responsive architecture gallery to the portfolio site, with accessible descriptions and direct SVG links.
- [ ] Commit the supplied original image as a lossless `assets/profile-card.webp` in each public repository and replace the insertion comments with compact rendered image blocks. The pixel-preserving local WebP export is ready; GitHub binary upload remains pending.
- [x] Complete HookStorm 0.1.0a5 release preparation and merge PR #122 after the release-branch CI matrix passed.
- [x] Reconcile the profile, portfolio page and repository README with the actual release state: 0.1.0a5 is prepared in `main`; 0.1.0a4 remains the latest published GitHub release.
- [x] Publish a Now page and evidence-based Engineering Journal, linked from the main page and repository README.
- [x] Publish Engineering Case Studies for HookStorm, SmartStock, QA Engineering Labs, Application Support L2 and Python Backend Systems, with architecture, verified capabilities, CI evidence and explicit limitations.
- [x] Publish an Engineering System Map that connects the five domains, supporting projects, source modules, CI evidence and explicit boundaries.
- [x] Expand portfolio CI to validate all public HTML pages, local links and images, required anchors, metadata, accessible SVG structure and XML sitemap entries; run the same checks on pushes and pull requests.
- [x] Align the 404 page, social preview metadata, global footer navigation and public README language with Independent Engineering.
- [x] Add Now, Engineering Journal, Engineering Case Studies and Engineering System Map to `sitemap.xml`.
- [x] Verify post-merge `main` CI and the HookStorm webhook scenario checks.
- [ ] Create the GitHub pre-release only after the remaining release checklist and artifact state are re-verified.
- [ ] Publish to PyPI only after Trusted Publisher configuration and the `PUBLISH_TO_PYPI` gate are verified.

HookStorm release PR [#122](https://github.com/blvxx/HookStorm/pull/122) was merged to `main` on 2026-12-05 as commit `258d46f42e86d6d83fbbae33261a410cb893c2a1`. The release-branch CI matrix passed, including Windows/Linux package smoke tests and MCP checks. Post-merge `main` CI and webhook scenario checks passed (runs [47507996663](https://github.com/blvxx/HookStorm/actions/runs/47507996663), [47507992554](https://github.com/blvxx/HookStorm/actions/runs/47507992554) and [47507924932](https://github.com/blvxx/HookStorm/actions/runs/47507924932)); the GitHub pre-release and PyPI publication have not been created. PyPI remains separately gated by `PUBLISH_TO_PYPI` and Trusted Publisher configuration.

## P1 — Strengthen flagship engineering evidence

- [x] Add a focused Application Support L2 case study with local-only log triage, nine unit tests, read-only SQL investigation and synthetic incident boundaries.
- [x] Add a Python Backend Systems case study covering Telegram consent/idempotency/outbox architecture and the separate human-reviewed AI support triage prototype.

### Application Support Labs

- Keep the L2 log-triage lab, Help Desk casebook, Linux troubleshooting lab and incident RCA case easy to find.
- Verify every command and sample output against the current implementation.
- Make the evidence boundary explicit: simulated incidents and synthetic records are not customer production incidents.
- Add a concise architecture / investigation-flow diagram where it improves comprehension.

### QA Engineering Labs

- Keep API, browser, integration and DWH/data-quality evidence discoverable from the root README.
- Align test counts, test commands, CI links and sample reports with current repository state.
- Make test-design rationale visible, not only the number of test cases.

### SmartStock ERP Analytics

- Present the full 1C-inspired flow: source export → validation → ETL → SQL marts → inventory analysis → dashboard.
- Keep synthetic data and BSL adaptation assumptions explicit.
- Surface reproducible commands, reconciliation evidence, forecast backtesting and data-quality rules.

### Python Backend Projects

- Identify the strongest 2–3 projects and link directly to their READMEs.
- Standardize local run instructions, environment examples, API contracts, tests and Docker/CI evidence.
- Keep experimental and incomplete services clearly labeled.

## P2 — Polish supporting repositories

- **E2E-Automation:** maintain Playwright/Vitest test evidence, accessible demo links and execution reports.
- **Data Analytics:** keep data provenance, licenses, methodology, reproducibility and dashboard links current.
- **Input Assistant:** document supported fields, browser limitations, accessibility intent and installation safety.
- Review screenshots and diagrams for freshness; do not use decorative visuals as substitutes for runnable evidence.

## P3 — Keep lower-priority work deliberately scoped

- **Fluxus Lima:** development remains paused while the higher-priority portfolio and HookStorm work is completed. Preserve the existing stacked PR history; do not merge stacked changes out of order. Resume only after a focused review of the PR chain, current CI and product priorities.
- **Web Development & SMM Services:** keep the client-facing showcase separate from the engineering engineering identity. Clearly label concept work and demo-only interactions.

## Visual rollout

1. Preserve the supplied 400 × 400 px original; the lossless WebP export is `assets/profile-card.webp` and has been pixel-compared with the PNG source.
2. Commit the same binary asset to the profile repository and portfolio repository first, then propagate it to the remaining public repositories.
3. Replace the insertion comments with a compact centered image block only after the binary path exists.
4. Review the references for the main profile README before selecting animation style.
5. Prefer a subtle, self-hosted animation with a static fallback; avoid flashing, excessive counters and unverified third-party widgets.
6. Verify all images, links and layouts in GitHub light/dark themes and narrow mobile widths.

## Next project — only after the current portfolio is stable

**Ops Reliability Lab** is the recommended next flagship: a reproducible service-reliability case that connects API health checks, synthetic incidents, structured logs, metrics, SQL evidence, root-cause analysis and recovery verification. It should demonstrate an end-to-end operational workflow rather than become another disconnected collection of scripts.

## Definition of done

- The public presence feels like one recognizable engineering identity, not a collection of job-targeted pages.
- The strongest projects have a clear purpose, distinctive point of view, honest status, reproducible start instructions and meaningful validation evidence.
- The main page communicates what is being built now, what has been learned and where the work is heading.
- Architecture, source code, tests, release history and limitations reinforce one another.
- All public README links, image paths, badges and demo URLs are verified.
- Release claims match actual tags and completed CI.
- Private repositories remain private and are not linked accidentally.

## Verified maintenance update — 19 December 2026

- [x] Expand workflow path filters in Python Backend Projects, QA Engineering Labs, Web Development Services and Application Support Labs so root-level governance changes trigger the intended validation. The three Python Backend workflows passed on the updated main SHA; Web Development Services browser/content validation passed; QA and Application Support inventory workflows passed their catalogue checks. The latter two do not claim to execute every child lab suite.
- [x] Complete HookStorm's current-main CI matrix: all 8 jobs passed, including macOS/Python 3.12, Windows/Python 3.12, Linux/Python 3.11–3.14, MCP and artifact round-trip. Chromium UI regression also passed. Manual owner-led Windows acceptance remains open.
- [x] Close four redundant PRs after confirming their changes already exist on main in a newer or more complete form: E2E Automation #3/#4/#5 and QA Engineering Labs #4. Explanatory comments were added; branches were not deleted and no code was re-merged.
- [x] Merge GitHub Profile Dependabot updates for actions/setup-python v7 and actions/checkout v7; final profile README validation passed on the resulting main commit.
- [x] Add an idempotent Windows bootstrap launcher for Engineering Board setup, with direct GitHub CLI browser authentication and explicit public-only repository discovery. The local execution and board creation are deliberately deferred; no board resource has been created.
- [ ] Review remaining open PRs by dependency order and rebase distance; do not merge stacked HookStorm UI/debug branches independently.
- [ ] Generate a reliable per-child CI evidence index for QA Engineering Labs, Application Support Labs and Python Backend Projects. Keep root inventory checks distinct from execution of child suites.
- [ ] Generate repeated portfolio summaries from the canonical project registry, starting with the Now page and project cards; retain hand-authored case-study detail where it adds technical context.
- [x] Complete focused follow-up reviews for the documentation-only main changes in Data Analytics, WB Operations, Fluxus Lima and SmartStock; update each registry SHA/scope without claiming a full code audit.
- [ ] Complete clean-machine Windows acceptance for HookStorm and manual keyboard/screen-reader review across the strongest browser demos.


### Unified CI evidence matrix — 19 December 2026

- [x] Add per-workflow verification targets to the central registry for all 12 public repositories (38 declared workflow targets).
- [x] Match each target to the exact current default-branch SHA and separately retain the latest prior-main run; distinguish success, failure, in-progress, skipped, unknown, stale and never-run states.
- [x] Publish a compact public-only `docs/ci-status.json` snapshot and a responsive [CI Evidence dashboard](https://blvxx.github.io/portfolio/ci-status.html).
- [x] Include explicit coverage gaps so inventory checks are not mistaken for child-suite execution; identify areas without dedicated workflow coverage.
- [x] Make snapshot generation fail closed when the public-only inventory is incomplete, a registered repository cannot be confirmed public, or a main SHA / verification matrix is unavailable.
- [x] Run the portfolio HTML/registry/snapshot validator against the freshly generated file in the same health workflow before publication.
- [x] Use authenticated GitHub API requests constrained to `type=public` to avoid anonymous rate-limit failures without listing private repositories.
- [x] Add actual passed/failed/flaky/skipped test counts from JUnit XML, Playwright JSON, Vitest JSON and Allure artifacts. Reports are matched to the workflow run ID and current/stale SHA evidence.
- [x] Publish `docs/ci-test-metrics.json` as a separate public-only snapshot validated against the CI snapshot generation, repository/target set and counter reconciliation.
- [x] Extend the CI Evidence dashboard with suite totals, passed/failed/errors/skipped/flaky counts and per-target unique test cases.
- [x] Treat missing, expired, unreadable and unsupported artifacts as explicit states; never report missing data as zero tests.
- [x] Keep the last validated metrics snapshot when cross-repository artifact permissions are unavailable; do not overwrite it with an empty scan.
- [x] Repair and verify `PUBLIC_REPO_ACTIONS_READ_TOKEN`: authenticated metadata listing and artifact downloads now succeed. GitHub's signed-storage redirects are handled without forwarding the bearer token; the public-only collector passes end-to-end and preserves the prior validated snapshot on all-failure conditions.
- [ ] Expand child workflow report generation where a quality workflow still does not upload machine-readable test results.

**Snapshot at 2026-12-19 14:24 UTC:** 12 public repositories, 38 verification targets, 14 successful exact-SHA runs, 22 older-main runs and 2 in-progress runs. These are point-in-time results and will change on the next scheduled or manual audit. The control-plane's own portfolio workflows were active during that scan.

**Resume rule:** use the latest public repository health report and open-PR inventory as the starting point. Keep all changes on public repositories only. Close PRs only after proving their changes are already present or intentionally abandoned; never delete branches as part of routine cleanup. Engineering Board remains pending until the local launcher is run.
