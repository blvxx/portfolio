# {{project_title}}

{{description}}

## Setup (Windows PowerShell)

    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    python -m pip install -e ".[dev]"
    python -m pytest -q

## Setup (Linux/macOS)

    python -m venv .venv
    source .venv/bin/activate
    python -m pip install -e ".[dev]"
    python -m pytest -q

Quality checks: python -m pytest -q and python -m ruff check .
