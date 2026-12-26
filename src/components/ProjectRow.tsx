import Link from "next/link";
import { tagLabels, type Project } from "@/content/projects";
import { Flow } from "./Flow";
import { localePath, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  project: Project;
  headingLevel?: 2 | 3;
  /** Shows the project's steps when given. */
  flowLabel?: string;
};

export function ProjectRow({ locale, project, headingLevel = 3, flowLabel }: Props) {
  const Heading = `h${headingLevel}` as const;
  return (
    <li className="row">
      <p className="row-side">{project.tags.map((tag) => tagLabels[locale][tag]).join(", ")}</p>
      <div className="row-main">
        <Heading className="row-title">
          <Link href={localePath(locale, `/projects/${project.slug}`)}>{project.title}</Link>
        </Heading>
        <p>{project.solution}</p>
        {project.tech && <p className="row-tech">{project.tech.join(", ")}</p>}
        {flowLabel && project.flow && <Flow steps={project.flow} label={flowLabel} />}
      </div>
    </li>
  );
}
