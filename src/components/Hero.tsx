import { ArrowRight, Github } from 'lucide-react';
import HERO_BRAND_IMAGE from '../assets/blvxx-brand-header.webp';

interface HeroProps {
  t: (key: string) => string;
}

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
          <div className="hero-brand-showcase">
            <div className="hero-brand-topline">
              <span>BLVXX / INDEPENDENT ENGINEERING</span>
              <span className="hero-brand-status">{t('hero.brandStatus')}</span>
            </div>

            <div className="hero-brand-mark">
              <img
                src={HERO_BRAND_IMAGE}
                alt={t('hero.imageAlt')}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="hero-brand-footer">
              <span>Backend / API / QA Automation</span>
              <span>Build · Test · Verify</span>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-4 -top-4 hidden h-24 w-24 rounded-3xl border border-[var(--accent)]/30 lg:block" />
          <div className="pointer-events-none absolute -bottom-4 -left-4 hidden h-20 w-20 rounded-3xl border border-[var(--accent)]/20 lg:block" />
        </div>
      </div>
    </section>
  );
}
