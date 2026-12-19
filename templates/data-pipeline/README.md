# {{project_title}}

{{description}}

## Run (Windows PowerShell)

    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    python -m pip install -e ".[dev]"
    python -m pytest -q
    python -m {{package_name}}.pipeline path\to\input.csv

The first vertical slice reads a CSV file and reports row/column counts. Add transformations only with explicit schema and validation rules.
