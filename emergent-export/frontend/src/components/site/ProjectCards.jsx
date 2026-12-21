import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Info } from "lucide-react";
import { Reveal } from "./Motion";

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const Spotlight = () => (
  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
    style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(196,181,253,0.35), transparent 60%)" }} />
);

const Evidence = ({ items }) => (
  <dl className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
    {items.map((e) => (
      <div key={e.l}>
        <dt className="font-mono text-xl font-semibold text-primary">{e.v}</dt>
        <dd className="mt-1 text-xs leading-snug text-muted-foreground">{e.l}</dd>
      </div>
    ))}
  </dl>
);

export const ProjectWide = ({ p, flip }) => (
  <Reveal>
    <article onMouseMove={spot} data-testid={`project-card-${p.slug}`}
      className="group relative grid overflow-hidden rounded-[2rem] border border-border bg-card/70 backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_40px_90px_-50px_rgba(91,33,182,0.7)] lg:grid-cols-12">
      <Link to={`/case-studies/${p.slug}`} className={`relative block aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[440px] ${flip ? "lg:order-2" : ""}`} aria-label={`Разбор: ${p.title}`} data-testid={`project-image-link-${p.slug}`}>
        <img src={p.image} alt={`Иллюстрация к проекту ${p.title}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-gradient-to-t from-violet-950/40 via-transparent to-transparent" />
        <span className="absolute left-5 top-5 font-display text-5xl font-black text-white/90 drop-shadow-lg">{p.n}</span>
        <span className="absolute bottom-5 left-5 rounded-full bg-white/80 px-3 py-1 font-mono text-[12px] text-violet-950 backdrop-blur">{p.status}</span>
      </Link>
      <div className="relative flex flex-col p-7 sm:p-10 lg:col-span-5">
        <Spotlight />
        <p className="eyebrow">{p.kicker}</p>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">{p.title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{p.tagline}</p>
        <div className="mt-7"><Evidence items={p.evidence} /></div>
        <p className="mt-7 flex gap-2 rounded-2xl bg-secondary/70 p-3.5 text-xs leading-relaxed text-secondary-foreground">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /> {p.scope}
        </p>
        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <Link to={`/case-studies/${p.slug}`} className="btn-primary !py-3" data-testid={`project-case-study-button-${p.slug}`}>Разбор <ArrowUpRight className="h-4 w-4" /></Link>
          <a href={p.repo} target="_blank" rel="noreferrer" className="btn-ghost !py-3" data-testid={`project-repo-link-${p.slug}`}><Github className="h-4 w-4" /> Исходники</a>
        </div>
      </div>
    </article>
  </Reveal>
);

export const ProjectTile = ({ p, delay = 0, className = "" }) => (
  <Reveal delay={delay} className={`h-full ${className}`}>
    <Link to={`/case-studies/${p.slug}`} onMouseMove={spot} data-testid={`project-tile-${p.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card/70 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_30px_70px_-45px_rgba(91,33,182,0.7)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={p.image} alt={`Иллюстрация к проекту ${p.title}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]" />
        <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 font-mono text-[12px] text-violet-950 backdrop-blur">{p.n} · {p.status}</span>
      </div>
      <div className="relative flex flex-1 flex-col p-6">
        <Spotlight />
        <p className="eyebrow !text-[11px]">{p.kicker}</p>
        <h3 className="mt-2 font-display text-xl font-bold tracking-tight">{p.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{p.tagline}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div><span className="font-mono text-lg font-semibold text-primary">{p.evidence[0].v}</span><span className="ml-2 text-xs text-muted-foreground">{p.evidence[0].l}</span></div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="h-4 w-4" /></span>
        </div>
      </div>
    </Link>
  </Reveal>
);
