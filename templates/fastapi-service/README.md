# {{project_title}}

{{description}}

## Setup (Windows PowerShell)

    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    python -m pip install -e ".[dev]"
    uvicorn {{package_name}}.main:app --reload

Health check: GET http://127.0.0.1:8000/health  
Tests: python -m pytest -q  
Lint: python -m ruff check .
