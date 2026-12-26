import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { ProjectsView } from "@/views/ProjectsView";

const ui = getUi("en");

export const metadata = pageMetadata({
  locale: "en",
  path: "/projects",
  title: ui.projects.title,
  description: ui.projects.lead,
});

export default function Page() {
  return <ProjectsView locale="en" />;
}
