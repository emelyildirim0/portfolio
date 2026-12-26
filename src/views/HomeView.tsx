import Link from "next/link";
import { Flow } from "@/components/Flow";
import { PostRow } from "@/components/PostRow";
import { ProjectRow } from "@/components/ProjectRow";
import { getPosts } from "@/content/posts";
import { getProjects } from "@/content/projects";
import { getUi } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";

export function HomeView({ locale }: { locale: Locale }) {
  const ui = getUi(locale);
  const t = ui.home;
  const [lead, ...others] = getProjects(locale).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-body">
          <div>
            <h1>{t.title}</h1>
            <p className="intro">{t.intro}</p>
            <div className="actions">
              <Link className="button" href={localePath(locale, "/projects")}>{t.ctaProjects}</Link>
              <Link className="text-link" href={localePath(locale, "/resume")}>{t.ctaResume}</Link>
            </div>
          </div>
          <dl className="facts">
            {t.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container section" aria-labelledby="work">
        <div className="section-head">
          <h2 id="work">{t.projectsTitle}</h2>
          <Link className="text-link" href={localePath(locale, "/projects")}>{t.projectsAll}</Link>
        </div>
        <article className="lead-project">
          <h3>
            <Link href={localePath(locale, `/projects/${lead.slug}`)}>{lead.title}</Link>
          </h3>
          <p>{lead.solution}</p>
          {lead.flow && <Flow steps={lead.flow} label={ui.projects.flow} />}
          <dl>
            <div>
              <dt>{ui.projects.problem}</dt>
              <dd>{lead.problem}</dd>
            </div>
            <div>
              <dt>{ui.projects.role}</dt>
              <dd>{lead.role}</dd>
            </div>
          </dl>
        </article>
        <ul className="rows tiles">
          {others.map((project) => (
            <ProjectRow key={project.slug} locale={locale} project={project} flowLabel={ui.projects.flow} />
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="expertise">
        <div className="container split">
          <div>
            <h2 id="expertise">{t.expertiseTitle}</h2>
            <p className="muted">{t.expertiseLead}</p>
          </div>
          <ul className="expertise">
            {t.expertise.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container section" aria-labelledby="posts">
        <div className="section-head">
          <h2 id="posts">{t.postsTitle}</h2>
          <Link className="text-link" href={localePath(locale, "/blog")}>{t.postsAll}</Link>
        </div>
        <ul className="rows">
          {getPosts(locale).slice(0, 3).map((post) => (
            <PostRow key={post.slug} locale={locale} post={post} minutesLabel={ui.blog.minutes} />
          ))}
        </ul>
      </section>

      <section className="container closing">
        <div className="closing-about">
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <Link className="text-link" href={localePath(locale, "/about")}>{t.aboutLink}</Link>
        </div>
        <div className="closing-contact">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <Link className="button" href={localePath(locale, "/contact")}>{t.contactLink}</Link>
        </div>
      </section>
    </>
  );
}
