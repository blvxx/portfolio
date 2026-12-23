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
  detailUrl: string;
  evidenceUrl: string;
  featured?: boolean;
  proof?: Localized;
}

const projects: Project[] = [
  {
    name: 'Fluxus Lima',
    category: 'data',
    featured: true,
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
      ru: 'CI и Browser E2E прошли на одном SHA · 22.12.2026',
      en: 'CI and Browser E2E passed on the same SHA · 22 Dec 2026',
    },
    stack: ['Python', 'CSV / XLSX', 'Local UI', 'TOML Rules'],
    status: { ru: 'Alpha · локальное приложение', en: 'Alpha · local app' },
    url: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV',
    detailUrl: 'https://blvxx.github.io/portfolio/case-studies.html#fluxus',
    evidenceUrl: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions',
  },
  {
    name: 'HookStorm',
    category: 'backend',
    featured: true,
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
      ru: 'Browser UI tests проходят; основной CI на последнем проверенном SHA требует исправления.',
      en: 'Browser UI tests pass; the primary CI on the latest reviewed SHA still needs a fix.',
    },
    stack: ['Python CLI', 'YAML Scenarios', 'Fault Injection', 'JUnit / HTML'],
    status: { ru: 'Alpha · исходники 0.1.0a5', en: 'Alpha · source 0.1.0a5' },
    url: 'https://github.com/blvxx/HookStorm',
    detailUrl: 'https://blvxx.github.io/portfolio/case-studies.html#hookstorm',
    evidenceUrl: 'https://github.com/blvxx/HookStorm/actions',
  },
  {
    name: 'RXB — разбор удержаний',
    category: 'data',
    featured: true,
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
      ru: 'CI прошёл · 21.12.2026. Реальные обезличенные выгрузки ещё не проверены.',
      en: 'CI passed · 21 Dec 2026. Real anonymised seller exports are not yet validated.',
    },
    stack: ['Python', 'FastAPI', 'CSV / XLSX / JSON', 'pytest'],
    status: { ru: 'Прототип · 0.1.0', en: 'Prototype · 0.1.0' },
    url: 'https://github.com/blvxx/RXB',
    detailUrl: 'https://github.com/blvxx/RXB#readme',
    evidenceUrl: 'https://github.com/blvxx/RXB/actions',
  },
  {
    name: 'QA Engineering Labs',
    category: 'qa',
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
      ru: 'Последняя проверка inventory integrity прошла · 22.12.2026',
      en: 'Latest inventory-integrity check passed · 22 Dec 2026',
    },
    stack: ['pytest', 'Playwright', 'PostgreSQL', 'GitHub Actions'],
    status: { ru: 'Исполняемые QA-лабы', en: 'Runnable QA labs' },
    url: 'https://github.com/blvxx/qa-engineering-labs',
    detailUrl: 'https://blvxx.github.io/portfolio/case-studies.html#qa',
    evidenceUrl: 'https://github.com/blvxx/qa-engineering-labs/actions',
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
    detailUrl: 'https://blvxx.github.io/portfolio/case-studies.html#wbops',
    evidenceUrl: 'https://github.com/blvxx/WB-Operations-Intelligence/actions',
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
    detailUrl: 'https://blvxx.github.io/portfolio/case-studies.html#smartstock',
    evidenceUrl: 'https://github.com/blvxx/SmartStock-ERP-Analytics/actions',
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
    detailUrl: 'https://blvxx.github.io/portfolio/case-studies.html#backend',
    evidenceUrl: 'https://github.com/blvxx/python-backend-projects/actions',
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
    detailUrl: 'https://blvxx.github.io/portfolio/case-studies.html#support',
    evidenceUrl: 'https://github.com/blvxx/application-support-labs/actions',
  },
];

const caseStudyLinks: Record<string, string> = {
  'Fluxus Lima': 'https://blvxx.github.io/portfolio/case-studies.html#fluxus',
  HookStorm: 'https://blvxx.github.io/portfolio/case-studies.html#hookstorm',
  'QA Engineering Labs': 'https://blvxx.github.io/portfolio/case-studies.html#qa',
  'WB Operations Intelligence': 'https://blvxx.github.io/portfolio/case-studies.html#wbops',
  'SmartStock ERP Analytics': 'https://blvxx.github.io/portfolio/case-studies.html#smartstock',
  'Python Backend Projects': 'https://blvxx.github.io/portfolio/case-studies.html#backend',
  'Application Support Labs': 'https://blvxx.github.io/portfolio/case-studies.html#support',
};

const filters = [
  { id: 'all', ru: 'Все', en: 'All' },
  { id: 'backend', ru: 'Backend', en: 'Backend' },
  { id: 'qa', ru: 'QA', en: 'QA' },
  { id: 'data', ru: 'Данные', en: 'Data' },
  { id: 'support', ru: 'Поддержка', en: 'Support' },
];

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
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
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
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
  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="wrap py-20 lg:py-28">
      <Reveal>
        <p className="kicker">{t('projects.kicker')}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-3xl font-bold tracking-tightest sm:text-5xl">
            {t('projects.title')}
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label={language === 'ru' ? 'Фильтр проектов' : 'Project filters'}>
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                  filter === item.id
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-[var(--line)] text-[var(--fg-soft)] hover:border-brand-400 hover:text-brand-600'
                }`}
              >
                {language === 'ru' ? item.ru : item.en}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-[var(--fg-soft)]">{t('projects.subtitle')}</p>
      </Reveal>

      <div className="project-grid mt-12">
        {visible.map((project, index) => {
          const isLead = filter === 'all' && index === 0;
          const isFeatured = Boolean(project.featured);
          return (
            <Reveal
              key={project.name}
              className={`project-grid-item ${isLead ? 'project-grid-lead' : ''}`}
            >
              <article className={`project-card card card-hover flex h-full flex-col p-6 ${isFeatured ? 'project-card-featured' : ''} ${isLead ? 'project-card-lead xl:p-8' : ''}`}>
                <div className="project-card-topline">
                  <span className="project-card-index">
                    {String(projects.findIndex((item) => item.name === project.name) + 1).padStart(2, '0')} / {project.category.toUpperCase()}
                  </span>
                  <span className="project-card-status">{project.status[language]}</span>
                </div>

                <div className="project-card-heading">
                  <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-soft)]">
                    {project.desc[language]}
                  </p>
                </div>

                <div className="project-card-block">
                  <p className="project-card-label">{t('projects.problem')}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg)]">
                    {project.problem[language]}
                  </p>
                </div>

                <div className="project-card-outcome">
                  <span className="project-card-outcome-mark" aria-hidden="true">↗</span>
                  <p className="text-sm leading-relaxed">{project.outcome[language]}</p>
                </div>

                {project.proof && (
                  <p className="project-card-proof">
                    <span className="project-card-proof-dot" aria-hidden="true" />
                    {project.proof[language]}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((technology) => (
                    <span key={technology} className="project-tech">
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-card-actions mt-auto">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-primary"
                  >
                    <Github className="h-4 w-4" />
                    {t('projects.code')}
                  </a>
                  <a
                    href={caseStudyLinks[project.name] ?? project.detailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-secondary"
                  >
                    {t('projects.readMore')}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.evidenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-evidence"
                  >
                    {t('projects.evidence')}
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export { Reveal };
