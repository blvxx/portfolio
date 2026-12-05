# GitHub Engineering Portfolio Roadmap

Last reviewed: 2026-12-05

This roadmap prioritizes making the existing public work coherent, verifiable and easy to navigate before starting another large project.

## Portfolio scope

- **12 public repositories** are included in the public-facing portfolio.
- **4 private repositories** are intentionally excluded from public README rollout and employer-facing navigation.
- The canonical career entry point is [blvxx.github.io/portfolio](https://blvxx.github.io/portfolio/).
- The canonical GitHub profile README is [blvxx/blvxx](https://github.com/blvxx/blvxx); its maintained source copy is `github-profile-readme.md` in this repository.
- Product documentation stays in each product repository. The career page links to evidence rather than copying all technical detail.

## P0 — Finish the public entry points and release integrity

- [x] Refresh the GitHub profile README and synchronize its maintained copy.
- [x] Refresh portfolio repository navigation and add a single visual-system guide.
- [x] Add a shared personal-card insertion point to all 12 public root README files and three additional Russian-language README variants.
- [x] Expand the career page with SmartStock, Fluxus Lima, Data Analytics and Python Backend case studies.
- [x] Add four self-hosted SVG architecture / workflow diagrams to HookStorm, SmartStock, Application Support Labs and QA Engineering Labs; link them from their READMEs, GitHub profile and portfolio site.
- [x] Add a responsive architecture gallery to the portfolio site, with accessible descriptions and direct SVG links.
- [ ] Commit the supplied original image as a lossless `assets/profile-card.webp` in each public repository and replace the insertion comments with compact rendered image blocks. The pixel-preserving local WebP export is ready; GitHub binary upload remains pending.
- [ ] Complete HookStorm 0.1.0a5 release preparation only after its full CI matrix is green.
- [ ] Reconcile the profile, portfolio page, README and release notes with the actual published HookStorm version.

Current HookStorm release PR: [#122](https://github.com/blvxx/HookStorm/pull/122). A CI failure was traced to a missing changelog entry for wheel/source-distribution smoke validation; the changelog has been corrected on the PR branch and a fresh CI run is pending. Do not merge or publish while required checks are pending or failing. PyPI publication remains separately gated by repository configuration.

## P1 — Strengthen flagship engineering evidence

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
- **Web Development & SMM Services:** keep the client-facing showcase separate from the engineering career portfolio. Clearly label concept work and demo-only interactions.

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

- A recruiter can understand the profile and reach the strongest evidence in under two minutes.
- Every featured project has a clear purpose, honest status, reproducible start instructions and meaningful validation evidence.
- All public README links, image paths, badges and demo URLs are verified.
- Release claims match actual tags and completed CI.
- Private repositories remain private and are not linked accidentally.
