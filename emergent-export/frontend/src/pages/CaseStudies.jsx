import { PageHeader } from "@/components/site/PageHeader";
import { ProjectWide } from "@/components/site/ProjectCards";
import { ContactBand } from "@/components/site/ContactBand";
import { PROJECTS } from "@/data/projects";

export default function CaseStudies() {
  return (
    <div data-testid="case-studies-page">
      <PageHeader testid="case-studies-header" eyebrow="Инженерные разборы" lines={["Задача, подход,", "доказательства, границы."]}
        lead="Каждый разбор построен одинаково: что ломается, как устроено решение, что подтверждено CI и чего проект намеренно не утверждает."
        image="/img/proj_wb_ops.webp" alt="Иллюстрация: склад с посылками в лиловом вечернем свете" />
      <section className="container-x mt-20 grid gap-8">
        {PROJECTS.map((p, i) => <ProjectWide key={p.slug} p={p} flip={i % 2 === 1} />)}
      </section>
      <ContactBand />
    </div>
  );
}
