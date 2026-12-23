import { Github, Send, Mail, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Projects';

interface ContactProps {
  t: (key: string) => string;
}

export default function Contact({ t }: ContactProps) {
  const links = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/blvxx' },
    { icon: Send, label: 'Telegram', href: 'https://t.me/blvlxx' },
    { icon: Mail, label: 'blvx8x@gmail.com', href: 'mailto:blvx8x@gmail.com' },
  ];

  return (
    <section id="contact" className="wrap py-20 lg:py-28">
      <Reveal>
        <div className="rounded-3xl bg-brand-950 px-6 py-14 text-center text-white sm:px-12 lg:py-20">
          <p className="kicker !text-brand-300">{t('contact.kicker')}</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold tracking-tightest sm:text-5xl">
            {t('contact.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-100/80">{t('contact.lead')}</p>

          <div className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
            {links.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition-all hover:border-brand-300 hover:bg-white/5 hover:-translate-y-0.5"
              >
                <Icon className="h-4 w-4" />
                {label}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
