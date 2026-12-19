# Engineering instructions

- Treat docs/project-registry.json and docs/REMEDIATION_BACKLOG.md as the source of truth for public project scope and next actions.
- Do not inspect, reference or modify private repositories. Start public repository discovery before any multi-repository scan.
- Keep changes small, auditable and directly related to the current task. Preserve unrelated work and never force-push.
- The preferred delivery path is a direct fast-forward commit to main when the user explicitly asks for it. Never rewrite history.
- Run the narrowest relevant tests, then the full affected validation suite.
- A successful docs check is not evidence that application code works.
- Never invent test counts, release dates, deployment state, integrations or production claims.
- Record exact commit SHAs when describing CI evidence. Distinguish current-main evidence from historical successful runs.
- Prefer a vertical slice, keep domain logic independent from rendering and transport, and use data-driven rules where appropriate.
- Add deterministic tests for both expected behavior and important failure cases.
- Do not commit credentials, tokens, cookies, personal customer data or unredacted production logs.
- Prefer least-privilege GitHub Actions permissions and pin action/workflow SHAs for release-critical jobs.
