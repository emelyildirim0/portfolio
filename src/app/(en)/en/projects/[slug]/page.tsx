import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
import { ProjectView } from "@/views/ProjectView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects("en").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const project = getProject("en", (await params).slug);
  if (!project) return {};
  return pageMetadata({
    locale: "en",
    path: `/projects/${project.slug}`,
    title: project.title,
    description: project.solution,
  });
}

export default async function Page({ params }: Props) {
  const project = getProject("en", (await params).slug);
  if (!project) notFound();
  return <ProjectView locale="en" project={project} />;
}
