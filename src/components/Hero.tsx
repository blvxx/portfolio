import { Activity, ArrowRight, Github, Terminal } from 'lucide-react';

interface HeroProps {
  t: (key: string) => string;
}

const HERO_PHOTO =
  'https://images.pexels.com/photos/15646673/pexels-photo-15646673.jpeg?auto=compress&cs=tinysrgb&w=1800';

export default function Hero({ t }: HeroProps) {
  return (
    <section id="focus" className="hero-section">
      <div className="wrap hero-layout relative z-10">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="signal-dot" />
            {t('hero.badge')}
          </p>

          <h1 className="hero-title">
            {t('hero.headlineTop')}
            <span>{t('hero.headlineBottom')}</span>
          </h1>

          <p className="hero-role">{t('hero.role')}</p>
          <p className="hero-lead">{t('hero.lead')}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              {t('hero.viewProjects')}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/blvxx"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-mute)]">
            <span>{t('hero.caption')}</span>
            <span className="hidden h-1 w-1 rounded-full bg-[var(--signal)] sm:block" />
            <span className="text-[var(--accent)]">Build / Test / Verify</span>
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="hero-photo-frame">
            <img
              src={HERO_PHOTO}
              alt={t('hero.imageAlt')}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />

            <div className="hero-photo-vignette" />
            <div className="hero-photo-topline">
              <span>BLVXX / PERFORMANCE LAB</span>
              <span>01 — 07</span>
            </div>

            <svg
              className="hero-route"
              viewBox="0 0 900 620"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="route-gradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#9B7BFF" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#B8F05B" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#9B7BFF" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#route-gradient)" strokeLinecap="round">
                <path d="M-20 520 C 150 460, 180 560, 330 485 S 520 360, 610 410 S 770 460, 940 300" strokeWidth="2.5" strokeDasharray="8 12" className="drift-line" />
                <path d="M-10 552 C 160 495, 190 590, 350 510 S 530 390, 630 438" strokeWidth="1" opacity="0.45" />
              </g>
              <circle cx="610" cy="410" r="7" fill="#B8F05B" stroke="#090B12" strokeWidth="4" />
              <circle cx="610" cy="410" r="17" fill="none" stroke="#B8F05B" strokeOpacity="0.55" />
              <g fill="#FFFFFF" opacity="0.8" fontFamily="IBM Plex Mono, monospace" fontSize="12" letterSpacing="2">
                <text x="635" y="405">CHECKPOINT 01</text>
              </g>
            </svg>

            <div className="hero-readout">
              <span className="hero-readout-icon">
                <Activity className="h-4 w-4" />
              </span>
              <span>
                <span className="hero-readout-label">{t('hero.readoutLabel')}</span>
                <span className="hero-readout-value">{t('hero.readoutValue')}</span>
              </span>
            </div>

            <div className="hero-photo-footer">
              <span>
                {t('hero.photoLabel')}
                <strong>Build · Probe · Verify</strong>
                <a
                  className="hero-photo-credit"
                  href="https://www.pexels.com/photo/nissan-silvia-s14-on-drifting-on-a-track-15646673/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Photo: Jvxhn Visuals / Pexels
                </a>
              </span>
              <span className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#B8F05B]" />
                0xBLVXX
              </span>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-4 -top-4 hidden h-24 w-24 rounded-3xl border border-[var(--accent)]/30 lg:block" />
          <div className="pointer-events-none absolute -bottom-4 -left-4 hidden h-20 w-20 rounded-3xl border border-[var(--signal)]/30 lg:block" />
        </div>
      </div>
    </section>
  );
}
