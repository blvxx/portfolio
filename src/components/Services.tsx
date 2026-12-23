import { ArrowUpRight, Code2, Database, Network, ShieldCheck } from 'lucide-react';
import { Reveal } from './Projects';

interface ServicesProps {
  t: (key: string) => string;
}

const services = [
  { icon: Code2, title: 'services.backendTitle', text: 'services.backendText', tags: ['Python', 'FastAPI', 'REST API'] },
  { icon: ShieldCheck, title: 'services.qaTitle', text: 'services.qaText', tags: ['pytest', 'Playwright', 'Postman'] },
  { icon: Database, title: 'services.dataTitle', text: 'services.dataText', tags: ['SQL', 'CSV / XLSX', 'PostgreSQL'] },
  { icon: Network, title: 'services.supportTitle', text: 'services.supportText', tags: ['Linux', 'Windows', 'Diagnostics'] },
];

export default function Services({ t }: ServicesProps) {
  return (
    <section id="services" className="section-line">
      <div className="wrap py-20 lg:py-28">
        <Reveal>
          <p className="kicker">{t('services.kicker')}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tightest sm:text-5xl">{t('services.title')}</h2>
          <p className="mt-4 max-w-2xl text-[var(--fg-soft)]">{t('services.subtitle')}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map(({ icon: Icon, title, text, tags }) => (
            <Reveal key={title}>
              <article className="card card-hover flex h-full flex-col p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{t(title)}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--fg-soft)]">{t(text)}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {tags.map((tag) => <span key={tag} className="rounded-md border border-[var(--line)] px-2 py-1 font-mono text-[10px] text-[var(--fg-mute)]">{tag}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300">
            {t('services.contact')} <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
