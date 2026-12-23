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
            <a href="#contact" className="btn-primary">
              {t('hero.discuss')}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#projects" className="btn-ghost">
              {t('hero.viewProjects')}
            </a>
            <a
              href="https://github.com/blvxx"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-github-link"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <div className="hero-service-tags" aria-label={t('hero.offerLabel')}>
            <span>{t('hero.offerApi')}</span>
            <span>{t('hero.offerQa')}</span>
            <span>{t('hero.offerData')}</span>
          </div>

          <div className="hero-caption">
            <span>{t('hero.caption')}</span>
            <span className="hero-caption-separator" />
            <span className="hero-caption-accent">Build / Test / Verify</span>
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
                <path
                  d="M-20 520 C 130 450, 180 560, 300 500 S 350 470, 380 470"
                  strokeWidth="2.5"
                  strokeDasharray="8 12"
                  className="drift-line"
                />
                <path
                  d="M-10 552 C 145 492, 195 588, 315 525 S 360 495, 390 492"
                  strokeWidth="1"
                  opacity="0.45"
                />
              </g>
              <circle cx="380" cy="470" r="8" fill="#B8F05B" stroke="#090B12" strokeWidth="4" />
              <circle cx="380" cy="470" r="19" fill="none" stroke="#B8F05B" strokeOpacity="0.58" strokeWidth="2" />
              <g>
                <rect
                  x="400"
                  y="448"
                  width="150"
                  height="38"
                  rx="10"
                  fill="#090B12"
                  fillOpacity="0.76"
                  stroke="#B8F05B"
                  strokeOpacity="0.24"
                />
                <text
                  x="415"
                  y="472"
                  fill="#FFFFFF"
                  opacity="0.9"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="12"
                  letterSpacing="1.5"
                >
                  CHECKPOINT 01
                </text>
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
              <span className="hero-photo-signature">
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
