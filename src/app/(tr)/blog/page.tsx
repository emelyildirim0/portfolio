import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { BlogView } from "@/views/BlogView";

const ui = getUi("tr");

export const metadata = pageMetadata({
  locale: "tr",
  path: "/blog",
  title: ui.blog.title,
  description: ui.blog.lead,
});

export default function Page() {
  return <BlogView locale="tr" />;
}
