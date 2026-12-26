import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { ProjectsView } from "@/views/ProjectsView";

const ui = getUi("tr");

export const metadata = pageMetadata({
  locale: "tr",
  path: "/projects",
  title: ui.projects.title,
  description: ui.projects.lead,
});

export default function Page() {
  return <ProjectsView locale="tr" />;
}
