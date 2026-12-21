export const LINKS = {
  telegram: "https://t.me/blvlxx",
  telegramHandle: "@blvlxx",
  github: "https://github.com/blvxx",
  email: "blvx8x@gmail.com",
  checklist: "https://blvxx.github.io/portfolio/payment-integration-checklist-ru.html",
  webServices: "https://blvxx.github.io/Web-Development-Services/",
};

export const NAV_MAIN = [
  { to: "/projects", label: "Проекты", id: "projects" },
  { to: "/case-studies", label: "Кейсы", id: "case-studies" },
  { to: "/services", label: "Услуги", id: "services" },
  { to: "/integration-qa", label: "Integration QA", id: "integration-qa" },
  { to: "/about", label: "Обо мне", id: "about" },
];

export const NAV_MORE = [
  { to: "/engineering-map", label: "Инженерная карта", id: "engineering-map" },
  { to: "/ci-evidence", label: "CI Evidence", id: "ci-evidence" },
  { to: "/journal", label: "Журнал", id: "journal" },
];

export const NAV_ALL = [{ to: "/", label: "Главная", id: "home" }, ...NAV_MAIN, ...NAV_MORE, { to: "/contact", label: "Контакты", id: "contact" }];

export const HERO_STATS = [
  { value: 182, label: "pytest-тестов", scope: "WB Operations · в каждом CI-job Python 3.11/3.12" },
  { value: 31, label: "тест Booking API", scope: "100% statement coverage только app.py и store.py" },
  { value: 24, label: "Playwright-сценария", scope: "Checkout Regression · синтетический магазин" },
  { value: 60, label: "успешных E2E-запусков", scope: "20 Todo-сценариев × 3 браузера" },
];

export const MARQUEE = [
  "Python", "FastAPI", "REST · OpenAPI", "Webhooks", "pytest", "Playwright", "PostgreSQL", "Redis",
  "GitHub Actions", "Linux · systemd", "Log triage", "RCA", "Idempotency", "Reconciliation", "Docker Compose",
];

export const MAP = [
  {
    n: "01", title: "Надёжность интеграций", tag: "Reliability",
    text: "Retries, дубликаты, порядок событий, подписи, fault injection и потерянные подтверждения webhook.",
    tools: ["Python", "HTTPX", "YAML", "SQLite", "pytest plugin", "MCP"], projects: ["hookstorm"],
  },
  {
    n: "02", title: "Python Backend & API", tag: "Backend",
    text: "FastAPI, REST, транзакционный outbox, идемпотентность, PostgreSQL/Redis и контрактные проверки API.",
    tools: ["FastAPI", "PostgreSQL", "Redis", "aiogram", "OpenAPI"], projects: ["booking-api"],
  },
  {
    n: "03", title: "QA Automation", tag: "Quality",
    text: "API, контрактные, интеграционные и UI-регрессии; risk-based дизайн тестов и CI quality gates.",
    tools: ["pytest", "Playwright", "requests", "JSON Schema", "GitHub Actions"], projects: ["booking-api", "checkout-regression"],
  },
  {
    n: "04", title: "Application Support L2", tag: "Support",
    text: "Триаж логов по correlation ID, read-only SQL-диагностика, RCA, runbooks и аккуратная эскалация.",
    tools: ["Linux", "systemd", "journalctl", "PostgreSQL", "PowerShell"], projects: ["support-l2", "linux-lab", "help-desk"],
  },
  {
    n: "05", title: "Data Engineering & ETL", tag: "Data",
    text: "CSV-контракты, data-quality gates, replay detection, сверка и аналитические витрины.",
    tools: ["pandas", "SQL", "SQLite", "PostgreSQL", "Streamlit"], projects: ["smartstock", "wb-ops"],
  },
  {
    n: "06", title: "Операционная прозрачность", tag: "Evidence",
    text: "Каждое утверждение — со ссылкой на исходники, CI-прогон и явные ограничения. Health audit репозиториев каждые 6 часов.",
    tools: ["CI evidence", "Project registry", "Runbooks", "Journal"], projects: [],
  },
];

export const CI_ROWS = [
  { project: "WB Operations Intelligence", what: "182 pytest-теста в каждом job Python 3.11/3.12 + 6 Windows backup-тестов", url: "https://github.com/blvxx/WB-Operations-Intelligence/actions/runs/50516560267", run: "50516560267", area: "Data" },
  { project: "HookStorm", what: "Полная CI-матрица: 8 из 8 jobs (Python 3.11–3.14 Ubuntu, 3.12 Windows и macOS)", url: "https://github.com/blvxx/HookStorm/actions/runs/50491708308", run: "50491708308", area: "Backend" },
  { project: "Python API Automation", what: "40 детерминированных тестов на Python 3.10 и 3.12; 27 live-проверок opt-in и пропущены", url: "https://github.com/blvxx/qa-engineering-labs/actions/runs/50627474166", run: "50627474166", area: "QA" },
  { project: "Booking API", what: "31 тест; 100% statement coverage для app.py и store.py", url: "https://github.com/blvxx/qa-engineering-labs/actions/runs/50627474045", run: "50627474045", area: "QA" },
  { project: "Checkout Regression", what: "24 Playwright-сценария", url: "https://github.com/blvxx/qa-engineering-labs/actions/runs/50627473985", run: "50627473985", area: "QA" },
  { project: "FinTech QA Platform", what: "39 pytest + 2 UI E2E, Compose smoke/recovery, артефакты сверки webhook и CSV", url: "https://github.com/blvxx/qa-engineering-labs/actions/runs/50758158559", run: "50758158559", area: "QA" },
  { project: "DWH Data Quality", what: "14 детерминированных + 1 интеграционный PostgreSQL-тест", url: "https://github.com/blvxx/qa-engineering-labs/actions/runs/50516137570", run: "50516137570", area: "Data" },
  { project: "Data Analytics & Dashboards", what: "35 pytest-тестов в текущем CI", url: "https://github.com/blvxx/Data-Analytics-Projects-Dashboards/actions/runs/50516437586", run: "50516437586", area: "Data" },
  { project: "E2E · Playwright Todo", what: "20 сценариев × Chromium, Firefox, WebKit", url: "https://github.com/blvxx/E2E-Automation/actions/workflows/playwright.yml", run: "workflow", area: "QA" },
  { project: "E2E · Workboard SPA", what: "21 Vitest-тест и 10 сценариев × 3 браузера", url: "https://github.com/blvxx/E2E-Automation/actions/workflows/taskboard-spa.yml", run: "workflow", area: "QA" },
  { project: "Production Incident Simulator", what: "Unit-тесты корреляции alert → logs → RCA", url: "https://github.com/blvxx/application-support-labs/actions/workflows/production-incident-simulator.yml", run: "workflow", area: "Support" },
];

export const JOURNAL = [
  { date: "2026-12-19", kind: "Проверка", project: "HookStorm", text: "Полная CI-матрица завершилась успешно: 8 из 8 jobs.", url: "https://github.com/blvxx/HookStorm/actions/runs/50491708308" },
  { date: "2026-12-19", kind: "Обслуживание", project: "E2E Automation · QA Labs", text: "Закрыты четыре устаревшие копии PR.", url: "https://github.com/blvxx/qa-engineering-labs/pull/4" },
  { date: "2026-12-19", kind: "Изменение", project: "GitHub Profile", text: "GitHub Actions обновлены до v7.", url: "https://github.com/blvxx/blvxx/actions/runs/50494898052" },
  { date: "2026-12-19", kind: "Инфраструктура", project: "Публичные репозитории", text: "CI реагирует на изменения инженерной документации.", url: "https://github.com/blvxx/application-support-labs/actions/runs/50490458294" },
  { date: "2026-12-18", kind: "Проверка", project: "HookStorm", text: "Текущий main прошёл CI и browser tests.", url: "https://github.com/blvxx/HookStorm/actions/runs/50268403162" },
  { date: "2026-12-18", kind: "Изменение", project: "Python Backend", text: "Ужесточена валидация webhook-конфигурации.", url: "https://github.com/blvxx/python-backend-projects/commit/abf8a59e" },
  { date: "2026-12-18", kind: "Изменение", project: "SmartStock", text: "Restore destination защищён от symlink traversal.", url: "https://github.com/blvxx/SmartStock-ERP-Analytics/commit/ce1e97b2" },
  { date: "2026-12-18", kind: "Изменение", project: "WB Operations", text: "Усилена идентичность raw API snapshots.", url: "https://github.com/blvxx/WB-Operations-Intelligence/commit/7d92a641" },
  { date: "2026-12-18", kind: "Изменение", project: "Data Analytics", text: "Исправлена зрелость cohort retention, добавлена MRR reconciliation.", url: "https://github.com/blvxx/Data-Analytics-Projects-Dashboards/commit/7c0c1733" },
  { date: "2026-12-18", kind: "Проверка", project: "E2E Automation", text: "Обновлённая cross-browser матрица прошла.", url: "https://github.com/blvxx/E2E-Automation/actions/runs/50289547339" },
  { date: "2026-12-18", kind: "Изменение", project: "Fluxus Lima", text: "Добавлена защита XLSX от потери формул.", url: "https://github.com/blvxx/Fluxus-Lima-Excel.CSV/commit/39127910" },
  { date: "2026-12-05", kind: "Изменение", project: "HookStorm", text: "Release PR #122 объединён в main.", url: "https://github.com/blvxx/HookStorm/pull/122" },
  { date: "2026-12-05", kind: "Изменение", project: "Portfolio", text: "Опубликованы первые инженерные разборы и единая карта инженерной системы.", url: "https://github.com/blvxx/portfolio/actions/runs/47566014105" },
];

export const SERVICE_TYPES = [
  { value: "integration_qa_pilot", label: "Integration QA пилот (€99)" },
  { value: "backend_api", label: "Backend & API на Python" },
  { value: "qa_automation", label: "QA Automation" },
  { value: "app_support", label: "Application Support / диагностика" },
  { value: "other", label: "Другое / вакансия" },
];
