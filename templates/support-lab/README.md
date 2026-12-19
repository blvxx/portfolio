# {{project_title}}

{{description}}

This template is intended for L1/L2 troubleshooting exercises, diagnostics scripts and reproducible incident labs.

## Run (Windows PowerShell)

    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    python -m pip install -e ".[dev]"
    python -m {{package_name}}.diagnostics
    python -m pytest -q

Keep each lab safe to run on a developer machine: read-only by default, bounded output and no credentials.
