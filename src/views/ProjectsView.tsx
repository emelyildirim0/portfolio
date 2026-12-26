import { Suspense } from "react";
import { PageHead } from "@/components/PageHead";
import { ProjectFilter } from "@/components/ProjectFilter";
import { ProjectRow } from "@/components/ProjectRow";
import { getOtherWork, getProjects } from "@/content/projects";
import { getUi } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function ProjectsView({ locale }: { locale: Locale }) {
  const t = getUi(locale).projects;
  const projects = getProjects(locale);
  // The fallback is the full list, so the static HTML already contains every project.
  const fullList = (
    <ul className="rows">
      {projects.map((project) => (
        <ProjectRow key={project.slug} locale={locale} project={project} headingLevel={2} flowLabel={t.flow} />
      ))}
    </ul>
  );
  return (
    <div className="container page">
      <PageHead title={t.title} lead={t.lead} />
      <Suspense fallback={fullList}>
        <ProjectFilter locale={locale} projects={projects} text={t} />
      </Suspense>
      <section className="section" aria-labelledby="more-work">
        <h2 id="more-work">{t.otherTitle}</h2>
        <ul className="rows compact">
          {getOtherWork(locale).map((item) => (
            <li className="row" key={item.title}>
              <h3 className="row-side">{item.title}</h3>
              <p className="row-main">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
