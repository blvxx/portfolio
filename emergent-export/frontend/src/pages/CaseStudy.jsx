import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Github, ExternalLink, ShieldAlert } from "lucide-react";
import { MaskLines, Reveal } from "@/components/site/Motion";
import { ContactBand } from "@/components/site/ContactBand";
import { PROJECTS, getProject } from "@/data/projects";
import NotFound from "./NotFound";

const Block = ({ n, title, children }) => (
  <Reveal className="grid gap-4 border-t border-border py-10 lg:grid-cols-12">
    <div className="lg:col-span-4"><p className="font-mono text-sm text-primary">{n}</p><h2 className="mt-2 font-display text-2xl font-bold tracking-tight">{title}</h2></div>
    <div className="text-base leading-relaxed text-foreground/90 lg:col-span-8">{children}</div>
  </Reveal>
);

const List = ({ items }) => (
  <ul className="grid gap-3">{items.map((t) => <li key={t} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{t}</li>)}</ul>
);

export default function CaseStudy() {
  const { slug } = useParams();
  const p = getProject(slug);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  if (!p) return <NotFound />;
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article data-testid={`case-study-${p.slug}`}>
      <header className="container-x pt-32 sm:pt-40">
        <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary" data-testid="case-back-link"><ArrowLeft className="h-4 w-4" /> Все разборы</Link>
        <p className="eyebrow mt-8">{p.n} · {p.kicker}</p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-7xl"><MaskLines lines={[p.title]} /></h1>
        <Reveal delay={0.25}><p className="mt-6 max-w-3xl text-base text-muted-foreground md:text-lg">{p.tagline}</p></Reveal>
        <Reveal delay={0.35} className="mt-8 flex flex-wrap gap-3">
          <a href={p.repo} target="_blank" rel="noreferrer" className="btn-primary" data-testid="case-repo-link"><Github className="h-4 w-4" /> Исходники</a>
          {p.ci && <a href={p.ci} target="_blank" rel="noreferrer" className="btn-ghost" data-testid="case-ci-link"><ExternalLink className="h-4 w-4" /> CI-прогон</a>}
        </Reveal>
      </header>
      <div ref={ref} className="container-x mt-14">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2.25rem] border border-border sm:aspect-[21/9]">
          <motion.img src={p.image} alt={`Иллюстрация к проекту ${p.title}`} style={{ y, scale: 1.18 }} className="h-full w-full object-cover" />
          <span className="absolute bottom-5 left-5 rounded-full bg-white/85 px-3 py-1 font-mono text-[12px] text-violet-950 backdrop-blur">{p.status}</span>
        </div>
        <div className="glass relative z-10 mx-3 -mt-10 grid grid-cols-2 gap-6 rounded-[1.75rem] p-6 sm:mx-10 sm:grid-cols-3 sm:p-8" data-testid="case-evidence-strip">
          {p.evidence.map((e) => <div key={e.l}><div className="font-display text-2xl font-bold text-primary sm:text-3xl">{e.v}</div><div className="mt-1 text-xs text-muted-foreground sm:text-sm">{e.l}</div></div>)}
        </div>
      </div>
      <div className="container-x mt-20 max-w-[1100px]">
        <Block n="01" title="Задача"><p>{p.problem}</p></Block>
        <Block n="02" title="Подход и архитектура"><List items={p.approach} /></Block>
        <Block n="03" title="Доказательства"><List items={p.results} />
          <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        </Block>
        <Block n="04" title="Границы и ограничения">
          <p className="mb-4 flex gap-3 rounded-2xl bg-secondary/70 p-4 text-sm text-secondary-foreground"><ShieldAlert className="h-5 w-5 shrink-0 text-primary" />{p.scope}</p>
          <List items={p.boundaries} />
        </Block>
        <Block n="05" title="Дальше"><p>{p.next}</p></Block>
        <Link to={`/case-studies/${next.slug}`} className="group mt-6 flex items-center justify-between gap-6 rounded-[1.75rem] border border-border bg-card/70 p-6 hover:border-primary/40 sm:p-8" data-testid="case-next-link">
          <div><p className="font-mono text-xs text-muted-foreground">Следующий разбор</p><p className="mt-2 font-display text-2xl font-bold">{next.title}</p></div>
          <ArrowRight className="h-6 w-6 text-primary transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <ContactBand />
    </article>
  );
}
