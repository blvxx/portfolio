import { ArrowUpRight, Code2, Database, Network, ShieldCheck } from 'lucide-react';
import { Reveal } from './Projects';
import { portfolioImages } from '../assets/portfolio-images';

interface ServicesProps {
  t: (key: string) => string;
}

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'services.backendTitle',
    text: 'services.backendText',
    deliverable: 'services.backendDeliverable',
    tags: ['Python', 'FastAPI', 'REST API'],
    image: portfolioImages.services.api,
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'services.qaTitle',
    text: 'services.qaText',
    deliverable: 'services.qaDeliverable',
    tags: ['pytest', 'Playwright', 'Postman', 'Webhooks'],
    image: portfolioImages.services.qa,
    featured: true,
  },
  {
    number: '03',
    icon: Database,
    title: 'services.dataTitle',
    text: 'services.dataText',
    deliverable: 'services.dataDeliverable',
    tags: ['CSV / XLSX', 'SQL', 'PostgreSQL'],
    image: portfolioImages.services.data,
  },
  {
    number: '04',
    icon: Network,
    title: 'services.supportTitle',
    text: 'services.supportText',
    deliverable: 'services.supportDeliverable',
    tags: ['Linux', 'Windows', 'Logs', 'SQL'],
    image: portfolioImages.services.support,
  },
];

const processSteps = [
  { number: '01', title: 'services.stepBriefTitle', text: 'services.stepBriefText' },
  { number: '02', title: 'services.stepPlanTitle', text: 'services.stepPlanText' },
  { number: '03', title: 'services.stepBuildTitle', text: 'services.stepBuildText' },
  { number: '04', title: 'services.stepHandoffTitle', text: 'services.stepHandoffText' },
];

export default function Services({ t }: ServicesProps) {
  return (
    <section id="services" className="section-line services-section">
      <div className="wrap py-20 lg:py-28">
        <Reveal>
          <div className="services-heading">
            <div>
              <p className="kicker">{t('services.kicker')}</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tightest sm:text-5xl">
                {t('services.title')}
              </h2>
              <p className="mt-4 max-w-2xl text-[var(--fg-soft)]">{t('services.subtitle')}</p>
            </div>
            <a href="#contact" className="services-heading-cta">
              {t('services.contact')}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="services-offer-grid mt-10">
          {services.map(({ number, icon: Icon, title, text, deliverable, tags, featured, image }) => (
            <Reveal key={title}>
              <article className={'service-offer-card card card-hover' + (featured ? ' service-offer-featured' : '')}>
                <div className="service-offer-visual">
                  <img src={image} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="service-offer-topline">
                  <span className="service-offer-icon"><Icon className="h-5 w-5" /></span>
                  <span className="service-offer-number">{number} / 04</span>
                  {featured && <span className="service-offer-pilot">{t('services.pilot')}</span>}
                </div>
                <h3>{t(title)}</h3>
                <p className="service-offer-text">{t(text)}</p>
                <div className="service-offer-deliverable">
                  <span>{t('services.deliverableLabel')}</span>
                  <p>{t(deliverable)}</p>
                </div>
                <div className="service-offer-tags">
                  {tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <a href="#contact" className="service-offer-link">
                  {t('services.cardCta')}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="service-process">
            <div className="service-process-backdrop" aria-hidden="true">
              <img src={portfolioImages.pit} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="service-process-heading">
              <p className="kicker">{t('services.processKicker')}</p>
              <h3>{t('services.processTitle')}</h3>
              <p>{t('services.processText')}</p>
            </div>
            <ol className="service-process-steps">
              {processSteps.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <strong>{t(step.title)}</strong>
                  <p>{t(step.text)}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
