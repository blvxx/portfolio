import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Projects';

interface SectionProps {
  t: (key: string) => string;
  lang: string;
}

const stackGroups = [
  {
    title: 'about.backend',
    items: ['Python', 'FastAPI', 'REST API', 'OpenAPI', 'SQL', 'PostgreSQL', 'SQLite', 'Redis', 'Postman'],
  },
  {
    title: 'about.quality',
    items: ['pytest', 'Playwright', 'JavaScript', 'Git', 'GitHub Actions'],
  },
  {
    title: 'about.operations',
    items: ['Linux', 'Windows', 'PowerShell', 'Bash', 'systemd', 'Nginx'],
  },
];

const approach = {
  ru: [
    ['Разбор контекста', 'Воспроизвожу проблему, собираю факты и отделяю симптомы от причины.'],
    ['Контракт и тесты', 'Фиксирую ожидаемое поведение и проверяю позитивные, негативные и граничные сценарии.'],
    ['Передача результата', 'Оставляю воспроизводимый отчёт, код, тесты и известные ограничения.'],
  ],
  en: [
    ['Understand the context', 'Reproduce the issue, gather evidence and separate symptoms from root causes.'],
    ['Contracts and tests', 'Define expected behaviour and verify positive, negative and edge-case scenarios.'],
    ['A usable handoff', 'Leave reproducible reports, code, tests and known limitations.'],
  ],
};

const proofLinks = [
  { label: 'about.proofHookstorm', href: '#hookstorm' },
  { label: 'about.proofQa', href: '#qa' },
  { label: 'about.proofCi', href: '#ci-evidence' },
];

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

        <div className="mt-9 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <div className="card h-full p-6 sm:p-8">
              <p className="font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                {t('about.positioning')}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--fg-soft)] sm:text-base">
                {t('about.foundation')}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {proofLinks.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] px-3 py-2 text-xs font-semibold text-[var(--fg-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
                  >
                    {t(label)}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[var(--fg-mute)]">
                {t('about.focusTitle')}
              </p>
              <ul className="mt-5 space-y-4">
                {['about.focusBackend', 'about.focusQuality', 'about.focusData'].map((key, index) => (
                  <li key={key} className="flex gap-3">
                    <span className="mt-0.5 font-mono text-xs font-bold text-[var(--accent-strong)]">
                      0{index + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-[var(--fg-soft)]">{t(key)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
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
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {stackGroups.map(({ title, items: skills }) => (
                <div key={title}>
                  <h4 className="mb-3 text-sm font-bold text-[var(--fg)]">{t(title)}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--line)] bg-white px-3 py-1.5 font-mono text-xs text-[var(--fg-soft)] transition-colors hover:border-brand-400 hover:text-brand-600 dark:bg-night dark:hover:text-brand-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
