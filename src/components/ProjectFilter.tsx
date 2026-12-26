"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { tagLabels, type Project } from "@/content/projects";
import type { UiText } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { ProjectRow } from "./ProjectRow";

type Props = { locale: Locale; projects: Project[]; text: UiText["projects"] };

export function ProjectFilter({ locale, projects, text }: Props) {
  const pathname = usePathname();
  const requested = useSearchParams().get("category");
  // Only categories that have a project are offered.
  const categories = [...new Set(projects.flatMap((project) => project.tags))];
  const active = categories.find((category) => category === requested);
  const shown = active ? projects.filter((project) => project.tags.includes(active)) : projects;

  function select(category?: string) {
    window.history.replaceState(null, "", category ? `${pathname}?category=${category}` : pathname);
  }

  return (
    <>
      <div className="filters" role="group" aria-label={text.filters}>
        <button type="button" aria-pressed={!active} onClick={() => select()}>
          {text.all}
        </button>
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={active === category} onClick={() => select(category)}>
            {tagLabels[locale][category]}
          </button>
        ))}
      </div>
      <ul className="rows">
        {shown.map((project) => (
          <ProjectRow key={project.slug} locale={locale} project={project} headingLevel={2} flowLabel={text.flow} />
        ))}
      </ul>
    </>
  );
}
