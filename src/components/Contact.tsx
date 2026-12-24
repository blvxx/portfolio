import { Github, Send, Mail, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Projects';

interface ContactProps {
  t: (key: string) => string;
}

export default function Contact({ t }: ContactProps) {
  const links = [
    { icon: Send, label: 'contact.telegram', href: 'https://t.me/blvlxx', primary: true },
    { icon: Mail, label: 'contact.email', href: 'mailto:blvx8x@gmail.com?subject=Engineering%20task%20-%20blvxx' },
    { icon: Github, label: 'contact.github', href: 'https://github.com/blvxx' },
  ];

  return (
    <section id="contact" className="wrap py-20 lg:py-28">
      <Reveal>
        <div className="contact-panel">
          <div className="contact-panel-copy">
            <p className="kicker !text-brand-300">{t('contact.kicker')}</p>
            <h2>{t('contact.title')}</h2>
            <p>{t('contact.lead')}</p>
            <span>{t('contact.note')}</span>
          </div>

          <div className="contact-panel-actions">
            {links.map(({ icon: Icon, label, href, primary }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={'contact-action' + (primary ? ' contact-action-primary' : '')}
              >
                <Icon className="h-4 w-4" />
                {t(label)}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
