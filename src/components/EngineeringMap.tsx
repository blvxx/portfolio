import { Reveal } from './Projects';

interface EngineeringMapProps {
  t: (key: string) => string;
  lang: string;
}

const domains = [
  { id: 'backend', title: { ru: 'Backend & API', en: 'Backend & API' }, items: ['Python', 'FastAPI', 'REST API', 'OpenAPI', 'Webhooks'] },
  { id: 'qa', title: { ru: 'QA & Integrations', en: 'QA & Integrations' }, items: ['pytest', 'Playwright', 'Postman', 'Contract Testing', 'E2E'] },
  { id: 'data', title: { ru: 'Data & Storage', en: 'Data & Storage' }, items: ['SQL', 'PostgreSQL', 'SQLite', 'Redis', 'CSV / XLSX'] },
  { id: 'infra', title: { ru: 'Systems & Infrastructure', en: 'Systems & Infrastructure' }, items: ['Linux', 'Windows', 'systemd', 'Nginx', 'DNS / TLS'] },
  { id: 'automation', title: { ru: 'Automation & Delivery', en: 'Automation & Delivery' }, items: ['Git', 'GitHub Actions', 'PowerShell', 'Bash', 'CI/CD'] },
];

export default function EngineeringMap({ t, lang }: EngineeringMapProps) {
  const language = lang === 'ru' ? 'ru' : 'en';

  return (
    <section id="engineering-map" className="section-line">
      <div className="wrap py-20 lg:py-28">
        <Reveal>
          <p className="kicker">{t('map.kicker')}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tightest sm:text-5xl">{t('map.title')}</h2>
          <p className="mt-4 max-w-2xl text-[var(--fg-soft)]">{t('map.subtitle')}</p>
        </Reveal>

        <div className="relative mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {domains.map((domain, index) => (
            <Reveal key={domain.id}>
              <article className="card card-hover h-full p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-brand-600 dark:text-brand-300">0{index + 1} / DOMAIN</span>
                  <span className="h-2 w-2 rounded-full bg-brand-500 shadow-[0_0_0_4px_rgba(107,63,200,0.12)]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{domain.title[language]}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {domain.items.map((item, itemIndex) => (
                    <span
                      key={item}
                      className={itemIndex === 0
                        ? 'rounded-lg bg-brand-600 px-3 py-2 font-mono text-xs font-semibold text-white'
                        : 'rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--fg-soft)]'}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <article className="flex h-full min-h-[190px] flex-col justify-between rounded-2xl border border-brand-200 bg-brand-50 p-6 dark:border-brand-900 dark:bg-brand-950/50">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">{t('map.principleLabel')}</p>
              <p className="font-display text-xl font-bold leading-snug text-brand-950 dark:text-brand-100">{t('map.principle')}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
