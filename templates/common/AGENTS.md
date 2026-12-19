# Project instructions

## Before changing code
- Read this file, README.md, docs/DEVELOPMENT_PLAN.md and the relevant tests.
- Identify the user-visible outcome and acceptance criteria before implementation.
- Prefer a small vertical slice. Keep business logic separate from rendering, UI and infrastructure.
- Keep configuration and repeatable domain rules in data where practical.

## Quality
- Add deterministic tests for new behavior and regression tests for bug fixes.
- Test invalid inputs and important failure paths, not only the happy path.
- Keep logs useful but never include credentials, tokens or personal data.
- Run the checks documented in README.md and report what was run and what remains unverified.

## Safety
- Do not overwrite unrelated files or introduce a new framework without a clear need.
- Never commit .env files, private keys, local databases or production data.
- Keep GitHub Actions permissions minimal.
- Never claim production readiness, live integration or deployment without evidence.
