# Project Factory

The project factory generates small, consistent starter projects without requiring a paid service or a Python dependency beyond the standard library.

## Available templates

| ID | Use it for | Included |
|---|---|---|
| python-package | Python CLI/library | src layout, pytest, Ruff, reusable Python CI |
| fastapi-service | REST API | FastAPI health endpoint, TestClient smoke test, reusable Python CI |
| data-pipeline | CSV/ETL job | deterministic CSV summary, tests, reusable Python CI |
| playwright-e2e | browser automation | Playwright config/spec, reusable Playwright CI |
| static-web | static frontend | HTML/JS, Node test runner, reusable Node CI |
| support-lab | L1/L2 troubleshooting lab | environment diagnostics and reproducible tests |

## Windows PowerShell quick start

    git clone https://github.com/blvxx/portfolio.git
    cd portfolio
    python .\factory.py list
    python .\factory.py new --template fastapi-service --name inventory-api --description "Inventory service API"
    cd ..\inventory-api
    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    python -m pip install -e ".[dev]"
    python -m pytest -q

## Create a GitHub repository

Install Git and GitHub CLI, then authenticate once with gh auth login.

    python ..\portfolio\factory.py new --template python-package --name webhook-tool --description "Webhook diagnostic tool" --create-github --visibility public

The factory renders files, initializes a main branch, creates the first commit and asks gh repo create to create the remote and push. Use --visibility private when appropriate. Default visibility is public, so review generated files before running that command.

Without --create-github, generation is local and does not contact GitHub. --git initializes a local repository only.

## Safety behavior

- Existing non-empty output directories are never overwritten.
- Output paths inside the factory repository are rejected.
- The factory does not copy secrets or read local environment files.
- Repository creation is an explicit opt-in flag.
- New repositories are not added to the portfolio registry automatically; review visibility and metadata first.
