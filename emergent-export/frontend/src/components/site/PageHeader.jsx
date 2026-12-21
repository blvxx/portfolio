import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { MaskLines, Reveal } from "./Motion";

export const PageHeader = ({ eyebrow, lines, lead, image, alt = "", children, testid }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  return (
    <section ref={ref} className="relative overflow-hidden pt-32 sm:pt-40" data-testid={testid}>
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-violet-400/25 blur-[120px] dark:bg-violet-600/20" />
      <div className="container-x grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <MaskLines lines={lines} />
          </h1>
          {lead && <Reveal delay={0.35}><p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p></Reveal>}
          {children && <Reveal delay={0.45} className="mt-8">{children}</Reveal>}
        </div>
        {image && (
          <Reveal delay={0.2} className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-[0_30px_80px_-40px_rgba(76,29,149,0.6)]">
              <motion.img src={image} alt={alt} style={{ y, scale: 1.12 }} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-violet-950/25 to-transparent" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};
