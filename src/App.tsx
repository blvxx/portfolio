import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import CaseStudies from './components/CaseStudies';
import EngineeringMap from './components/EngineeringMap';
import CiEvidence from './components/CiEvidence';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useLang } from './i18n';

export default function App() {
  const { lang, setLang, t } = useLang();

  return (
    <div className="min-h-screen">
      <a className="skip-link" href="#main-content">
        {lang === 'ru' ? 'Перейти к содержимому' : 'Skip to content'}
      </a>
      <Header lang={lang} setLang={setLang} t={t} />
      <main id="main-content" tabIndex={-1}>
        <Hero t={t} />
        <Projects t={t} lang={lang} />
        <Services t={t} />
        <CaseStudies t={t} lang={lang} />
        <CiEvidence t={t} lang={lang} />
        <EngineeringMap t={t} lang={lang} />
        <About t={t} lang={lang} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
