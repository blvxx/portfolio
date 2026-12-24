import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

type Language = 'ru' | 'en';
type Localized = Record<Language, string>;

interface Project {
  name: string;
  category: string;
  desc: Localized;
  problem: Localized;
  outcome: Localized;
  stack: string[];
  status: Localized;
  url: string;
  evidenceUrl: string;
  caseStudyId: string;
  featured?: boolean;
  visual?: string;
  visualTitle?: Localized;
  visualAlt?: Localized;
  proof?: Localized;
}

const projects: Project[] = [
  {
    name: 'Fluxus Lima',
    category: 'data',
    featured: true,
    visual: 'assets/showcase-fluxus.svg',
    visualTitle: { ru: 'Качество товарного каталога', en: 'Product catalog quality' },
    visualAlt: {
      ru: 'Схема Fluxus Lima: импорт каталога, проверка правил, предпросмотр исправлений и отчёт.',
      en: 'Fluxus Lima workflow: catalog import, rule checks, correction preview and report.',
    },
    desc: {
      ru: 'Локальный инструмент качества товарных каталогов: аудит CSV/XLSX, сравнение снимков и проверка шаблонов маркетплейсов.',
      en: 'A local-first product-catalog quality tool for CSV/XLSX audits, snapshot comparison and marketplace-template preflight.',
    },
    problem: {
      ru: 'Ошибки в SKU, штрихкодах, ценах, остатках и структуре XLSX обнаруживаются уже после загрузки в рабочую систему.',
      en: 'SKU, barcode, price, stock and XLSX-structure issues are often found only after data reaches an operational system.',
    },
    outcome: {
      ru: 'Предпросмотр исправлений, повторный аудит результата и отдельный отчёт. Исходный файл не перезаписывается.',
      en: 'Preview corrections, re-audit the result and export a separate report. The source file is never overwritten.',
    },
    proof: {
      ru: 'CI matrix, Windows sales demo и Browser E2E прошли на одном main SHA · 22.12.2026',
      en: 'CI matrix, Windows sales demo and Browser E2E passed on the same main SHA · 22 Dec 2026',
    },
    stack: ['Python', 'CSV / XLSX', 'Local UI', 'TOML Rules'],
    status: { ru: 'Alpha · локальное приложение', en: 'Alpha · local app' },
    url: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV',
    evidenceUrl: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/51087078176',
    caseStudyId: 'fluxus',
  },
  {
    name: 'HookStorm',
    category: 'backend',
    featured: true,
    visual: 'assets/showcase-hookstorm.svg',
    visualTitle: { ru: 'Надёжность webhook-интеграций', en: 'Webhook integration reliability' },
    visualAlt: {
      ru: 'Схема HookStorm: событие, webhook-получатель, повторная доставка и отчёт.',
      en: 'HookStorm flow: event, webhook receiver, retry delivery and report.',
    },
    desc: {
      ru: 'Local-first CLI и браузерная консоль для проверки webhook-получателей в контролируемых условиях отказа.',
      en: 'A local-first CLI and browser console for testing webhook receivers under controlled failure conditions.',
    },
    problem: {
      ru: 'Повторы, потерянные подтверждения, дубликаты и события не по порядку могут незаметно нарушить бизнес-логику.',
      en: 'Retries, lost acknowledgements, duplicates and out-of-order events can silently break business logic.',
    },
    outcome: {
      ru: 'YAML-сценарии, fault injection, проверки подписей и self-contained HTML / JSON / JUnit-отчёты.',
      en: 'YAML scenarios, fault injection, signature checks and self-contained HTML / JSON / JUnit reports.',
    },
    proof: {
      ru: 'Main CI: 792 passed, 44 skipped; Browser UI: 9 passed · 22.12.2026.',
      en: 'Main CI: 792 passed, 44 skipped; Browser UI: 9 passed · 22 Dec 2026.',
    },
    stack: ['Python CLI', 'YAML Scenarios', 'Fault Injection', 'JUnit / HTML'],
    status: { ru: 'Alpha · исходники 0.1.0a5', en: 'Alpha · source 0.1.0a5' },
    url: 'https://github.com/blvxx/HookStorm',
    evidenceUrl: 'https://github.com/blvxx/HookStorm/actions/runs/51123932382',
    caseStudyId: 'hookstorm',
  },
  {
    name: 'RXB — разбор удержаний',
    category: 'data',
    featured: true,
    visual: 'assets/showcase-rxb.svg',
    visualTitle: { ru: 'Финансовая сверка отчётов', en: 'Financial report review' },
    visualAlt: {
      ru: 'Иллюстрация RXB: строки отчёта, правила проверки и кандидаты на ручную проверку.',
      en: 'RXB illustration: report rows, validation rules and candidates for manual review.',
    },
    desc: {
      ru: 'Прототип финансовой проверки отчётов Wildberries: ищет строки, которые стоит перепроверить, и объясняет сработавшие правила.',
      en: 'A financial-review prototype for Wildberries reports that flags rows for manual review and explains which rules matched.',
    },
    problem: {
      ru: 'В отчётах продавца трудно быстро заметить неполные пакеты, повторные идентификаторы и подозрительные удержания.',
      en: 'Incomplete report packages, repeated identifiers and questionable deductions can be difficult to spot in seller reports.',
    },
    outcome: {
      ru: 'Проверка полноты и контрольных сумм WB-пакета, локальная обработка и XLSX-отчёт со строками для ручной проверки.',
      en: 'WB package completeness and reconciliation checks, local processing and an XLSX report of rows for manual review.',
    },
    proof: {
      ru: '79 тестов прошли на Python 3.11 и 3.12 · 21.12.2026. Реальные обезличенные выгрузки ещё не проверены.',
      en: '79 tests passed on Python 3.11 and 3.12 · 21 Dec 2026. Real anonymised seller exports are not yet validated.',
    },
    stack: ['Python', 'FastAPI', 'CSV / XLSX / JSON', 'pytest'],
    status: { ru: 'Прототип · 0.1.0', en: 'Prototype · 0.1.0' },
    url: 'https://github.com/blvxx/RXB',
    evidenceUrl: 'https://github.com/blvxx/RXB/actions/runs/50864426140',
    caseStudyId: 'rxb',
  },
  {
    name: 'QA Engineering Labs',
    category: 'qa',
    featured: true,
    visual: 'assets/showcase-qa.svg',
    visualTitle: { ru: 'API, E2E и качество данных', en: 'API, E2E and data quality' },
    visualAlt: {
      ru: 'Схема QA Engineering Labs: API, браузерные тесты, база данных и CI.',
      en: 'QA Engineering Labs map: API, browser tests, database checks and CI.',
    },
    desc: {
      ru: 'Набор самостоятельных QA-лабораторий: API, контрактные проверки, checkout, FinTech-интеграции и качество данных.',
      en: 'A set of independent QA labs covering APIs, contract checks, checkout, FinTech integrations and data quality.',
    },
    problem: {
      ru: 'Одного happy path недостаточно: нужны негативные сценарии, проверки границ, целостности данных и восстановления.',
      en: 'A happy path is not enough: negative scenarios, boundary checks, data integrity and recovery all matter.',
    },
    outcome: {
      ru: 'Изолированные наборы тестов и отдельные CI-workflow. Инвентаризация репозитория не подменяет запуск каждой лаборатории.',
      en: 'Isolated test suites and dedicated CI workflows. Repository inventory checks do not replace each lab run.',
    },
    proof: {
      ru: 'FinTech workflow: 65 тестов pytest + 2 UI E2E (21.12); inventory integrity на текущем main прошла (22.12).',
      en: 'FinTech run: 65 pytest + 2 UI E2E (21 Dec); inventory integrity passed on current main (22 Dec).',
    },
    stack: ['pytest', 'Playwright', 'PostgreSQL', 'GitHub Actions'],
    status: { ru: 'Исполняемые QA-лабы', en: 'Runnable QA labs' },
    url: 'https://github.com/blvxx/qa-engineering-labs',
    evidenceUrl: 'https://github.com/blvxx/qa-engineering-labs/actions/runs/51086983490',
    caseStudyId: 'qa',
  },
  {
    name: 'WB Operations Intelligence',
    category: 'data',
    desc: {
      ru: 'Локальная аналитика операций Wildberries с импортом CSV, сигналами по остаткам и сверкой данных.',
      en: 'Local-first Wildberries operations analytics with CSV import, stock signals and data reconciliation.',
    },
    problem: {
      ru: 'Данные из разных отчётов и API сложно сопоставлять без единых правил качества.',
      en: 'Data from reports and APIs is difficult to reconcile without consistent quality rules.',
    },
    outcome: {
      ru: 'Рабочая MVP-основа; нормализация API-данных в канонические таблицы и плановая синхронизация ещё не завершены.',
      en: 'A working MVP foundation; canonical API-data mapping and scheduled synchronisation are not yet complete.',
    },
    stack: ['Python', 'SQLite', 'Streamlit', 'FastAPI'],
    status: { ru: 'Local-first MVP', en: 'Local-first MVP' },
    url: 'https://github.com/blvxx/WB-Operations-Intelligence',
    evidenceUrl: 'https://github.com/blvxx/WB-Operations-Intelligence/actions',
    caseStudyId: 'wbops',
  },
  {
    name: 'SmartStock ERP Analytics',
    category: 'data',
    desc: {
      ru: 'Синтетический ETL-конвейер для ERP-выгрузок, витрин запасов, ABC/XYZ и планирования закупок.',
      en: 'A synthetic ERP ETL pipeline for inventory marts, ABC/XYZ analysis and procurement planning.',
    },
    problem: {
      ru: 'Грязные исходники и повторная обработка партий могут искажать аналитические показатели.',
      en: 'Messy source exports and replayed batches can distort analytical results.',
    },
    outcome: {
      ru: 'Демонстрация data-quality gates и безопасного replay на синтетических данных, без заявления о live-интеграции с 1С.',
      en: 'A demonstration of data-quality gates and safe replay on synthetic data, without claiming a live 1C integration.',
    },
    stack: ['Python', 'pandas', 'SQLite / PostgreSQL', 'Streamlit'],
    status: { ru: 'Синтетическое демо', en: 'Synthetic demo' },
    url: 'https://github.com/blvxx/SmartStock-ERP-Analytics',
    evidenceUrl: 'https://github.com/blvxx/SmartStock-ERP-Analytics/actions',
    caseStudyId: 'smartstock',
  },
  {
    name: 'Python Backend Projects',
    category: 'backend',
    desc: {
      ru: 'Коллекция backend-проектов и прототипов: Telegram Business Assistant, AI Support Triage и SME Assistant.',
      en: 'A collection of backend projects and prototypes: Telegram Business Assistant, AI Support Triage and SME Assistant.',
    },
    problem: {
      ru: 'Надёжные фоновые задачи требуют идемпотентности, контролируемой доставки и понятной обработки ошибок.',
      en: 'Reliable background workflows need idempotency, controlled delivery and clear failure handling.',
    },
    outcome: {
      ru: 'PostgreSQL / Redis, transactional outbox и worker; AI-прототипы остаются ограниченными и не выдаются за hosted-сервисы.',
      en: 'PostgreSQL / Redis, transactional outbox and worker; AI prototypes remain bounded and are not presented as hosted services.',
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    status: { ru: 'В разработке', en: 'In development' },
    url: 'https://github.com/blvxx/python-backend-projects',
    evidenceUrl: 'https://github.com/blvxx/python-backend-projects/actions',
    caseStudyId: 'backend',
  },
  {
    name: 'Application Support Labs',
    category: 'support',
    desc: {
      ru: 'L2-лаборатории для расследования инцидентов: корреляция логов, метрики API, read-only SQL и RCA.',
      en: 'L2 labs for incident investigation: log correlation, API metrics, read-only SQL and RCA.',
    },
    problem: {
      ru: 'Поддержке нужны воспроизводимые процедуры, а не случайный набор команд и догадок.',
      en: 'Support needs reproducible procedures rather than a random set of commands and guesses.',
    },
    outcome: {
      ru: 'Сценарии диагностики и runbooks для Linux и Windows на синтетических учебных данных.',
      en: 'Diagnostic scenarios and runbooks for Linux and Windows using synthetic training data.',
    },
    stack: ['Linux', 'PowerShell', 'SQL', 'systemd / journalctl'],
    status: { ru: 'Исполняемые лаборатории', en: 'Runnable labs' },
    url: 'https://github.com/blvxx/application-support-labs',
    evidenceUrl: 'https://github.com/blvxx/application-support-labs/actions',
    caseStudyId: 'support',
  },
];

const filters = [
  { id: 'all', ru: 'Все направления', en: 'All areas' },
  { id: 'backend', ru: 'Backend', en: 'Backend' },
  { id: 'qa', ru: 'QA', en: 'QA' },
  { id: 'data', ru: 'Данные', en: 'Data' },
  { id: 'support', ru: 'Поддержка', en: 'Support' },
];

export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={'reveal ' + (visible ? 'is-visible ' : '') + className}>
      {children}
    </div>
  );
}

interface ProjectsProps {
  t: (key: string) => string;
  lang: string;
}

export default function Projects({ t, lang }: ProjectsProps) {
  const [filter, setFilter] = useState('all');
  const language: Language = lang === 'en' ? 'en' : 'ru';
  const featured = projects.filter((project) => project.featured);
  const supporting = projects.filter((project) => !project.featured);
  const visibleSupporting =
    filter === 'all' ? supporting : projects.filter((project) => project.category === filter);

  const renderLinks = (project: Project) => (
    <div className="project-card-actions">
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-action-primary">
        <Github className="h-4 w-4" />
        {t('projects.code')}
      </a>
      <a href={'#' + project.caseStudyId} className="project-action-secondary">
        {t('projects.readMore')}
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
      <a href={project.evidenceUrl} target="_blank" rel="noopener noreferrer" className="project-action-evidence">
        {t('projects.evidence')}
      </a>
    </div>
  );

  return (
    <section id="projects" className="wrap py-20 lg:py-28">
      <Reveal>
        <p className="kicker">{t('projects.kicker')}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-3xl font-bold tracking-tightest sm:text-5xl">
            {t('projects.title')}
          </h2>
          <a href="#case-studies" className="project-section-link">
            {t('projects.caseStudies')}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <p className="mt-4 max-w-3xl text-[var(--fg-soft)]">{t('projects.subtitle')}</p>
      </Reveal>

      <div className="featured-showcase-grid mt-10">
        {featured.map((project, index) => (
          <Reveal key={project.name} className="featured-showcase-item">
            <article className="featured-showcase-card card">
              <div className="featured-showcase-visual">
                <img
                  src={project.visual}
                  alt={project.visualAlt?.[language] ?? project.name}
                  loading="lazy"
                  decoding="async"
                />
                <div className="featured-showcase-overlay">
                  <span>{project.visualTitle?.[language] ?? project.name}</span>
                  <span>{String(index + 1).padStart(2, '0')} / 04</span>
                </div>
              </div>

              <div className="featured-showcase-body">
                <div className="project-card-topline">
                  <span className="project-card-index">
                    {project.category.toUpperCase()} / FEATURED
                  </span>
                  <span className="project-card-status">{project.status[language]}</span>
                </div>
                <h3 className="featured-showcase-title">{project.name}</h3>
                <p className="featured-showcase-description">{project.desc[language]}</p>

                <div className="featured-showcase-outcome">
                  <span>{t('projects.deliverableLabel')}</span>
                  <p>{project.outcome[language]}</p>
                </div>

                {project.proof && (
                  <p className="project-card-proof">
                    <span className="project-card-proof-dot" aria-hidden="true" />
                    {project.proof[language]}
                  </p>
                )}

                <div className="project-tech-list">
                  {project.stack.map((technology) => (
                    <span key={technology} className="project-tech">{technology}</span>
                  ))}
                </div>
                {renderLinks(project)}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="project-catalog">
        <Reveal>
          <div className="project-catalog-heading">
            <div>
              <p className="kicker">{t('projects.catalogKicker')}</p>
              <h3>{t('projects.catalogTitle')}</h3>
            </div>
            <div className="project-filter-group" role="group" aria-label={language === 'ru' ? 'Фильтр проектов' : 'Project filters'}>
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  className={'project-filter ' + (filter === item.id ? 'is-active' : '')}
                >
                  {language === 'ru' ? item.ru : item.en}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="project-catalog-grid mt-6">
          {visibleSupporting.map((project) => (
            <Reveal key={project.name}>
              <article className="project-catalog-card card card-hover">
                <div className="project-card-topline">
                  <span className="project-card-index">{project.category.toUpperCase()}</span>
                  <span className="project-card-status">{project.status[language]}</span>
                </div>
                <h4>{project.name}</h4>
                <p className="project-catalog-description">{project.desc[language]}</p>
                <p className="project-catalog-outcome">{project.outcome[language]}</p>
                <div className="project-tech-list">
                  {project.stack.map((technology) => (
                    <span key={technology} className="project-tech">{technology}</span>
                  ))}
                </div>
                {renderLinks(project)}
              </article>
            </Reveal>
          ))}
          {visibleSupporting.length === 0 && (
            <p className="project-catalog-empty">{t('projects.empty')}</p>
          )}
        </div>
      </div>
    </section>
  );
}
