import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Send } from "lucide-react";
import { MaskLines, CountUp } from "@/components/site/Motion";
import { HERO_STATS, LINKS } from "@/data/site";

const EASE = [0.16, 1, 0.3, 1];
const LETTERS = "blvxx".split("");

const Wordmark = () => {
  const reduce = useReducedMotion();
  return (
    <h1 className="font-display font-black leading-[0.82] tracking-[-0.065em] wordmark text-[27vw] sm:text-[19vw] lg:text-[10.5rem] xl:text-[11.5rem]" data-testid="hero-blvxx-wordmark">
      <span className="sr-only">blvxx — Python-разработчик</span>
      <span aria-hidden="true" className="flex">
        {LETTERS.map((l, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
            <motion.span className="inline-block" initial={reduce ? false : { y: "105%", rotate: 8 }} animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.15 + i * 0.07, ease: EASE }}>{l}</motion.span>
          </span>
        ))}
      </span>
    </h1>
  );
};

const Stats = () => (
  <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9, ease: EASE }}
    className="glass animate-floaty grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] shadow-[0_30px_80px_-40px_rgba(76,29,149,0.55)] lg:grid-cols-4" data-testid="hero-proof-stats-strip">
    {HERO_STATS.map((s) => (
      <div key={s.label} className="p-5 sm:p-6" data-testid="hero-proof-stat-item">
        <div className="font-display text-3xl font-bold text-primary sm:text-4xl"><CountUp value={s.value} /></div>
        <div className="mt-1 text-sm font-semibold">{s.label}</div>
        <div className="mt-1 text-xs leading-snug text-muted-foreground">{s.scope}</div>
      </div>
    ))}
  </motion.div>
);

export const Hero = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 60, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 60, damping: 18 });
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [18, -18]), { stiffness: 60, damping: 18 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative isolate overflow-hidden [perspective:1400px]" data-testid="hero-section">
      <motion.div style={{ y: imgY, rotateX: rx, rotateY: ry, x: tx }} className="absolute -inset-x-10 -top-6 bottom-0 -z-10 origin-center lg:-bottom-10">
        <motion.div initial={reduce ? false : { scale: 1.15, opacity: 0 }} animate={{ scale: 1.04, opacity: 1 }} transition={{ duration: 2.2, ease: EASE }} className="h-full w-full">
          <img src="/img/hero_workspace.webp" alt="Иллюстрация: лиловый вечер, рабочий стол разработчика с ноутбуком, спящим котом и растениями у окна с видом на город" className="h-full w-full object-cover object-[72%_center] dark:hidden lg:object-center" />
          <img src="/img/hero_night.webp" alt="Иллюстрация: ночной рабочий стол разработчика с котом у окна с огнями города" className="hidden h-full w-full object-cover object-[72%_center] dark:block lg:object-center" />
        </motion.div>
      </motion.div>
      <div className="pointer-events-none absolute right-[16%] top-[34%] -z-10 h-[34vw] max-h-[480px] w-[34vw] max-w-[480px] rounded-full bg-fuchsia-200/40 mix-blend-screen blur-3xl animate-bloom dark:bg-violet-500/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 to-background/0 lg:bg-gradient-to-r lg:from-background lg:via-background/75 lg:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />

      <motion.div style={{ y: textY }} className="container-x flex min-h-[100svh] flex-col justify-end pb-10 pt-[42svh] lg:pb-10 lg:pt-32">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
          className="glass mb-6 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 font-mono text-[12px] uppercase tracking-[0.18em] text-foreground" data-testid="hero-eyebrow-role">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Python Developer · Backend & API · QA · Support
        </motion.p>
        <Wordmark />
        <p className="mt-6 max-w-[54rem] font-display text-[1.35rem] font-semibold leading-[1.18] tracking-tight sm:text-3xl lg:text-[2.15rem]" data-testid="hero-main-heading">
          <MaskLines delay={0.55} lines={["Backend, API и QA-автоматизация,", "которые можно открыть,", "запустить и проверить по CI."]} />
        </p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.95, ease: EASE }}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Инструменты надёжности webhook, контрактные и UI-регрессии, L2-диагностика инцидентов. Каждая цифра ниже — со ссылкой на исходники и чёткой областью.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary" data-testid="hero-primary-contact-button">Написать blvxx <ArrowUpRight className="h-4 w-4" /></Link>
            <a href={LINKS.telegram} target="_blank" rel="noreferrer" className="btn-ghost" data-testid="hero-telegram-link"><Send className="h-4 w-4" /> {LINKS.telegramHandle}</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn-ghost" data-testid="hero-github-link"><Github className="h-4 w-4" /> GitHub</a>
          </div>
        </motion.div>
        <div className="mt-12 lg:mt-12"><Stats /></div>
      </motion.div>
    </section>
  );
};
