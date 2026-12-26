import Link from "next/link";
import { Flow } from "@/components/Flow";
import { ProjectRow } from "@/components/ProjectRow";
import { ScreenFigure } from "@/components/ScreenFigure";
import { tagLabels, getProjects, type Project } from "@/content/projects";
import { getScreens } from "@/content/screens";
import { getUi } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";

export function ProjectView({ locale, project }: { locale: Locale; project: Project }) {
  const t = getUi(locale).projects;
  // The three projects that follow this one, starting over at the end of the list.
  const all = getProjects(locale);
  const index = all.findIndex((item) => item.slug === project.slug);
  const others = [...all, ...all].slice(index + 1, index + 4);
  const [firstScreen, ...moreScreens] = getScreens(locale, project.slug);
  return (
    <div className="container page">
      <article>
        <header className="page-head">
          <Link className="back-link" href={localePath(locale, "/projects")}>← {t.back}</Link>
          <h1>{project.title}</h1>
          <p className="intro">{project.solution}</p>
          {project.flow && <Flow steps={project.flow} label={t.flow} />}
        </header>
        {firstScreen && (
          <div className="screen-lead">
            <ScreenFigure screen={firstScreen} openLabel={t.screenOpen} priority />
            <p className="screen-note">{t.screenNote}</p>
          </div>
        )}
        <div className="detail">
          <div className="prose">
            <h2>{t.problem}</h2>
            <p>{project.problem}</p>
            <h2>{t.features}</h2>
            <ul>
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <h2>{t.highlight}</h2>
            <p>{project.highlight}</p>
            {project.decisions && (
              <>
                <h2>{t.decisions}</h2>
                <dl className="decisions">
                  {project.decisions.map((item) => (
                    <div key={item.title}>
                      <dt>{item.title}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>
          <dl className="facts">
            <div>
              <dt>{t.role}</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>{t.type}</dt>
              <dd>{project.tags.map((tag) => tagLabels[locale][tag]).join(", ")}</dd>
            </div>
            {project.tech && (
              <div>
                <dt>{t.tech}</dt>
                <dd>{project.tech.join(", ")}</dd>
              </div>
            )}
          </dl>
        </div>
        {moreScreens.length > 0 && (
          <section className="section" aria-labelledby="screens">
            <h2 id="screens">{t.screens}</h2>
            <div className="screens">
              {moreScreens.map((screen) => <ScreenFigure key={screen.src} screen={screen} openLabel={t.screenOpen} />)}
            </div>
          </section>
        )}
      </article>
      <section className="section" aria-labelledby="other-work">
        <h2 id="other-work">{t.next}</h2>
        <ul className="rows">
          {others.map((item) => <ProjectRow key={item.slug} locale={locale} project={item} />)}
        </ul>
      </section>
    </div>
  );
}
