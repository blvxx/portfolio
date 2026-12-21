import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/site/Marquee";
import { SectionHead } from "@/components/site/SectionHead";
import { ProjectWide, ProjectTile } from "@/components/site/ProjectCards";
import { ContactBand } from "@/components/site/ContactBand";
import { Reveal } from "@/components/site/Motion";
import { PROJECTS } from "@/data/projects";
import { MAP, CI_ROWS, JOURNAL } from "@/data/site";

const featured = PROJECTS.slice(0, 3);
const rest = PROJECTS.slice(3);
const SPANS = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

const MapPreview = () => (
  <section className="container-x mt-32" data-testid="home-map-preview">
    <SectionHead eyebrow="Инженерная карта" lines={["Шесть направлений,", "один цикл работы."]} link="/engineering-map" linkLabel="Вся карта" testid="home-map-head" />
    <div className="mt-14 border-t border-border">
      {MAP.map((m, i) => (
        <Reveal key={m.n} delay={i * 0.04}>
          <Link to="/engineering-map" className="group grid grid-cols-12 items-baseline gap-4 border-b border-border py-6 transition-colors hover:bg-primary/[0.04]" data-testid={`home-map-row-${m.n}`}>
            <span className="col-span-2 font-mono text-sm text-primary sm:col-span-1">{m.n}</span>
            <span className="col-span-10 font-display text-xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:col-span-5 sm:text-3xl">{m.title}</span>
            <span className="col-span-12 text-sm text-muted-foreground sm:col-span-6">{m.text}</span>
          </Link>
        </Reveal>
      ))}
    </div>
  </section>
);

const PilotTeaser = () => (
  <section className="container-x mt-32" data-testid="home-pilot-teaser">
    <Reveal>
      <div className="relative grid overflow-hidden rounded-[2.25rem] border border-border bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-700 text-white lg:grid-cols-12">
        <div className="relative p-8 sm:p-14 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-100">Fixed-scope пилот</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">Integration QA<br />за €99</h2>
          <p className="mt-5 max-w-lg text-base text-violet-50/95 md:text-lg">Независимая проверка одного критического платёжного или API-потока между двумя системами перед релизом или сдачей проекта.</p>
          <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
            {["До 3 рабочих дней после согласования", "Только разрешённые sandbox/staging", "Письменный отчёт с доказательствами", "Встреча по результатам до 30 минут"].map((t) => (
              <li key={t} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-violet-200" /> {t}</li>
            ))}
          </ul>
          <Link to="/integration-qa" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-violet-800 transition-transform hover:-translate-y-0.5" data-testid="home-pilot-link">Подробнее о пилоте <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="relative min-h-[260px] lg:col-span-5">
          <img src="/img/proj_hookstorm.webp" alt="Иллюстрация: webhook-конверты летят сквозь лиловые облака к серверу" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-violet-700 to-transparent lg:from-violet-700/90" />
        </div>
      </div>
    </Reveal>
  </section>
);

const CISnapshot = () => (
  <section className="container-x mt-32" data-testid="home-ci-snapshot">
    <SectionHead eyebrow="CI Evidence" lines={["Цифры, которые", "можно перепроверить."]} lead="Ссылки ведут на конкретные прогоны GitHub Actions. Успешный workflow подтверждает только проверки внутри него." link="/ci-evidence" linkLabel="Все прогоны" testid="home-ci-head" />
    <div className="mt-12 grid gap-4 md:grid-cols-2">
      {CI_ROWS.slice(0, 4).map((r, i) => (
        <Reveal key={r.project} delay={i * 0.06}>
          <a href={r.url} target="_blank" rel="noreferrer" className="group flex h-full items-start justify-between gap-6 rounded-[1.5rem] border border-border bg-card/70 p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/40" data-testid={`home-ci-row-${i}`}>
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-700 dark:text-emerald-400"><span className="h-2 w-2 rounded-full bg-emerald-500" /> passed · run {r.run}</div>
              <h3 className="mt-3 font-display text-lg font-semibold">{r.project}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{r.what}</p>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
          </a>
        </Reveal>
      ))}
    </div>
  </section>
);

const JournalTeaser = () => (
  <section className="container-x mt-32" data-testid="home-journal-teaser">
    <SectionHead eyebrow="Журнал" lines={["Последние изменения"]} link="/journal" linkLabel="Весь журнал" testid="home-journal-head" />
    <div className="mt-12 grid gap-4 md:grid-cols-3">
      {JOURNAL.slice(0, 3).map((j, i) => (
        <Reveal key={j.text} delay={i * 0.06}>
          <a href={j.url} target="_blank" rel="noreferrer" className="block h-full rounded-[1.5rem] glass p-6 transition-transform duration-300 hover:-translate-y-1" data-testid={`home-journal-item-${i}`}>
            <p className="font-mono text-xs text-muted-foreground">{j.date} · {j.kind}</p>
            <h3 className="mt-3 font-display text-lg font-semibold">{j.project}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{j.text}</p>
          </a>
        </Reveal>
      ))}
    </div>
  </section>
);

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <div className="mt-10"><Marquee /></div>
      <section className="container-x mt-28" data-testid="start-here-section">
        <SectionHead eyebrow="Start here" lines={["Начните отсюда"]} lead="Три самых глубоких и проверяемых проекта. Концепты, учебные стенды и синтетические данные отмечены прямо на карточках." link="/projects" linkLabel="Все проекты" testid="start-here-head" />
        <div className="mt-14 grid gap-8">
          {featured.map((p, i) => <ProjectWide key={p.slug} p={p} flip={i % 2 === 1} />)}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {rest.map((p, i) => <ProjectTile key={p.slug} p={p} delay={i * 0.05} className={SPANS[i]} />)}
        </div>
      </section>
      <MapPreview />
      <PilotTeaser />
      <CISnapshot />
      <JournalTeaser />
      <ContactBand />
    </div>
  );
}
