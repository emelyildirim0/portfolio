import type { MetadataRoute } from "next";
import { getPosts, getTranslatedSlug } from "@/content/posts";
import { getProjects } from "@/content/projects";
import { localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/projects", "/blog", "/about", "/resume", "/contact"].map((path) => [path, path]);
  const projects = getProjects("tr").map(({ slug }) => [`/projects/${slug}`, `/projects/${slug}`]);
  const posts = getPosts("tr").map(({ slug }) => [`/blog/${slug}`, `/blog/${getTranslatedSlug("tr", slug)}`]);

  return [...pages, ...projects, ...posts].flatMap(([trPath, enPath]) => {
    const tr = site.url + localePath("tr", trPath);
    const en = site.url + localePath("en", enPath);
    const alternates = { languages: { tr, en } };
    return [{ url: tr, alternates }, { url: en, alternates }];
  });
}
