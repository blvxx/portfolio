import { Link } from "react-router-dom";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { Reveal } from "@/components/site/Motion";
import { MAP } from "@/data/site";
import { getProject } from "@/data/projects";

const CYCLE = [["Build", "Строю минимальную рабочую систему"], ["Investigate", "Ищу, где она ломается"], ["Test", "Фиксирую поведение тестами"], ["Automate", "Встраиваю проверки в CI"]];

export default function EngineeringMap() {
  return (
    <div data-testid="engineering-map-page">
      <PageHeader testid="map-header" eyebrow="Engineering System Map" lines={["Шесть направлений", "инженерной системы."]}
        lead="Как связаны проекты, инструменты и доказательства. Каждое направление ведёт к исходникам."
        image="/img/proj_smartstock.webp" alt="Иллюстрация: аналитик со стеклянными панелями графиков" />
      <section className="container-x mt-16 grid grid-cols-2 gap-3 md:grid-cols-4" data-testid="map-cycle">
        {CYCLE.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.06} className="rounded-[1.5rem] glass p-5">
            <p className="font-mono text-xs text-primary">0{i + 1} →</p>
            <p className="mt-2 font-display text-xl font-bold">{t}</p>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </Reveal>
        ))}
      </section>
      <section className="container-x mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MAP.map((m, i) => (
          <Reveal key={m.n} delay={(i % 3) * 0.06} className="h-full">
            <div className="flex h-full flex-col rounded-[1.75rem] border border-border bg-card/70 p-7" data-testid={`map-direction-${m.n}`}>
              <div className="flex items-center justify-between"><span className="font-display text-4xl font-black text-primary/30">{m.n}</span><span className="chip">{m.tag}</span></div>
              <h2 className="mt-5 font-display text-xl font-bold">{m.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">{m.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-6 text-sm">
                {m.projects.map((s) => { const p = getProject(s); return <Link key={s} to={`/case-studies/${s}`} className="font-medium text-primary link-u">{p?.title}</Link>; })}
                {m.projects.length === 0 && <Link to="/ci-evidence" className="font-medium text-primary link-u">CI Evidence</Link>}
              </div>
            </div>
          </Reveal>
        ))}
      </section>
      <ContactBand />
    </div>
  );
}
