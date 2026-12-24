import { Reveal } from './Projects';

interface SectionProps {
  t: (key: string) => string;
  lang: string;
}

const stack = [
  'Python', 'SQL', 'Bash', 'JavaScript', 'FastAPI', 'REST API', 'OpenAPI',
  'pytest', 'Playwright', 'PostgreSQL', 'SQLite', 'Redis', 'Linux', 'Windows',
  'systemd', 'Nginx', 'Git', 'GitHub Actions', 'PowerShell', 'Postman',
];

const approach = {
  ru: [
    ['Диагностика', 'Сначала факты и влияние, потом гипотезы.'],
    ['Проверка', 'Тесты и CI подтверждают поведение системы.'],
    ['Рабочее состояние', 'Решение доводится до воспроизводимого результата.'],
  ],
  en: [
    ['Diagnostics', 'Facts and impact first, then hypotheses.'],
    ['Verification', 'Tests and CI prove system behaviour.'],
    ['Working state', 'Solutions are driven to a reproducible result.'],
  ],
};

export default function About({ t, lang }: SectionProps) {
  const items = lang === 'ru' ? approach.ru : approach.en;

  return (
    <section id="about" className="border-t border-[var(--line)] bg-paper-alt dark:bg-night-soft">
      <div className="wrap py-20 lg:py-28">
        <Reveal>
          <p className="kicker">{t('about.kicker')}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tightest sm:text-5xl">
            {t('about.title')}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map(([title, text], i) => (
            <Reveal key={title}>
              <div className="card h-full p-6">
                <span className="font-display text-4xl font-bold text-[var(--accent-strong)]">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-soft)]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10">
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--fg-mute)]">
              {t('about.stackTitle')}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {stack.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-[var(--line)] bg-white px-3.5 py-1.5 font-mono text-xs text-[var(--fg-soft)] transition-colors hover:border-brand-400 hover:text-brand-600 dark:bg-night dark:hover:text-brand-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
