import { ArrowRight, Github, MapPin } from 'lucide-react';

interface HeroProps {
  t: (key: string) => string;
}

const HERO_PHOTO =
  'https://images.pexels.com/photos/41651681/pexels-photo-41651681.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function Hero({ t }: HeroProps) {
  return (
    <section id="focus" className="relative overflow-hidden bg-brand-950 text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 70% 30%, rgba(151,120,230,0.18), transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(107,63,200,0.22), transparent 60%)',
        }}
      />

      <div className="wrap relative grid items-center gap-10 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.15fr] lg:gap-6 lg:pb-24">
        <div className="relative z-10 max-w-xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-200">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-300" />
            {t('hero.badge')}
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest sm:text-6xl lg:text-7xl">
            blvxx
          </h1>

          <p className="mt-4 font-mono text-sm uppercase tracking-[0.18em] text-brand-200 sm:text-base">
            {t('hero.role')}
          </p>

          <p className="mt-6 text-base leading-relaxed text-brand-100/85 sm:text-lg">
            {t('hero.lead')}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-white text-brand-900 hover:bg-brand-100 hover:-translate-y-0.5">
              {t('hero.viewProjects')}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/blvxx"
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-white/25 text-white hover:border-brand-300 hover:text-brand-200"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <p className="mt-10 flex items-center gap-2 font-mono text-xs tracking-wide text-brand-300/70">
            <MapPin className="h-3.5 w-3.5" />
            {t('hero.caption')}
          </p>
        </div>

        <div className="relative min-w-0">
          <div className="relative isolate aspect-[4/3] min-h-[280px] overflow-hidden rounded-3xl border border-white/10 bg-brand-900 shadow-[0_40px_80px_-30px_rgba(11,5,24,0.8)] sm:min-h-[360px] lg:min-h-[420px]">
            <img
              src={HERO_PHOTO}
              alt="Японский спортивный автомобиль в дрифте на гоночной трассе"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-950/45 via-brand-900/10 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-brand-700/10 mix-blend-color" />

            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 900 620"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <g stroke="#B7A6F0" fill="none" strokeLinecap="round">
                <path d="M60 570 Q 280 545 470 500" strokeWidth="4" opacity="0.35" />
                <path d="M20 596 Q 270 566 500 518" strokeWidth="3" opacity="0.24" />
                <path d="M40 180 H220" strokeWidth="3" opacity="0.3" />
                <path d="M80 230 H260" strokeWidth="2.5" opacity="0.24" />
              </g>
            </svg>

            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 bg-gradient-to-t from-brand-950/90 via-brand-950/35 to-transparent px-5 pb-4 pt-16">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-300">BLVXX / DRIFT MODE</p>
                <p className="font-display text-sm font-semibold text-white">Build · Probe · Verify</p>
              </div>
              <p className="shrink-0 font-mono text-[10px] text-white/65">Photo: Pexels</p>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-6 -top-6 hidden h-24 w-24 rounded-3xl border-2 border-brand-400/30 lg:block" />
        </div>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-400/40 to-transparent" />
    </section>
  );
}
