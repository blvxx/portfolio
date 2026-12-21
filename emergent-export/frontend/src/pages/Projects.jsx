import { useMemo, useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ProjectTile } from "@/components/site/ProjectCards";
import { ContactBand } from "@/components/site/ContactBand";
import { Reveal } from "@/components/site/Motion";
import { PROJECTS, CATEGORIES, ALSO } from "@/data/projects";

export default function Projects() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PROJECTS.filter((p) => (cat === "all" || p.cats.includes(cat)) &&
      (!s || [p.title, p.tagline, p.kicker, ...p.stack].join(" ").toLowerCase().includes(s)));
  }, [cat, q]);

  return (
    <div data-testid="projects-page">
      <PageHeader testid="projects-header" eyebrow="Проекты" lines={["Восемь проектов", "с исходниками и CI."]}
        lead="Backend и надёжность интеграций, QA-автоматизация, application support и данные. У каждого — статус, доказательства и явные границы."
        image="/img/proj_checkout.webp" alt="Иллюстрация: уютный магазин с корзиной и терминалом" />
      <section className="container-x mt-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Фильтр по направлению">
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={cat === c.id} data-testid={`project-filter-${c.id}`}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-[background-color,color,border-color] duration-200 ${cat === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card/60 hover:border-primary/50"}`}>
                {c.label}
              </button>
            ))}
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Поиск по проектам</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="pytest, fastapi, linux…" data-testid="projects-search-input"
              className="w-full rounded-full border border-input bg-card/70 py-3 pl-11 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15" />
          </label>
        </div>
        <p className="mt-6 font-mono text-xs text-muted-foreground" aria-live="polite" data-testid="projects-count">Найдено: {list.length}</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <ProjectTile key={p.slug} p={p} delay={(i % 3) * 0.05} />)}
        </div>
        {list.length === 0 && <p className="mt-10 text-muted-foreground" data-testid="projects-empty">Ничего не найдено — попробуйте другой запрос.</p>}
      </section>
      <section className="container-x mt-28" data-testid="projects-also">
        <p className="eyebrow">Также в лаборатории</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {ALSO.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <a href={a.url} target="_blank" rel="noreferrer" className="group flex h-full justify-between gap-6 rounded-[1.5rem] border border-border bg-card/60 p-6 hover:border-primary/40" data-testid={`projects-also-${i}`}>
                <div><h3 className="font-display text-lg font-semibold">{a.title}</h3><p className="mt-2 text-sm text-muted-foreground">{a.text}</p></div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:rotate-45 group-hover:text-primary" />
              </a>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
