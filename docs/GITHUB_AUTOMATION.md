# Reusable GitHub Actions

This repository hosts shared workflows for the public blvxx engineering projects. Reusable workflows live directly in .github/workflows.

## Available workflows

| Workflow | Purpose | Inputs |
|---|---|---|
| reusable-python-ci.yml | install, Ruff and pytest | Python version, install/lint/test commands |
| reusable-node-ci.yml | install, optional lint and Node tests | Node version, install/lint/test commands |
| reusable-playwright-ci.yml | install dependencies, install Chromium and run Playwright | Node version, install/browser/test commands |
| reusable-release.yml | create a release with generated notes from an existing tag | tag name |

## Call from another repository

Python example:

    name: CI
    on:
      push:
        branches: [main]
      pull_request:
      workflow_dispatch:

    permissions:
      contents: read

    jobs:
      quality:
        uses: blvxx/portfolio/.github/workflows/reusable-python-ci.yml@main
        with:
          python-version: "3.12"
          install-command: python -m pip install -e ".[dev]"
          lint-command: python -m ruff check .
          test-command: python -m pytest -q

Playwright example:

    jobs:
      e2e:
        uses: blvxx/portfolio/.github/workflows/reusable-playwright-ci.yml@main
        with:
          node-version: "24"
          install-command: npm ci
          browser-install-command: npx playwright install --with-deps chromium
          test-command: npx playwright test

Release example:

    permissions:
      contents: write

    jobs:
      release:
        uses: blvxx/portfolio/.github/workflows/reusable-release.yml@main
        with:
          tag-name: v1.2.0

## Rollout and security

- New projects created by the factory use the central workflow entry points.
- Existing projects should be migrated one at a time after comparing OS matrices, services, secrets, artifact publishing and deployment behavior. Do not replace project-specific CI blindly.
- @main tracks improvements immediately and is convenient for early rollout. For production/release-critical workflows, pin the called workflow to a reviewed commit SHA or controlled release tag.
- Each reusable workflow declares minimum permissions. Callers must explicitly grant any permission above read-only.
- Secrets are not inherited automatically. Add an explicitly named secret only when required.
- Do not run untrusted fork code in workflows with write permissions.
