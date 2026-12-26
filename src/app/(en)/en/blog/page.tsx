import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { BlogView } from "@/views/BlogView";

const ui = getUi("en");

export const metadata = pageMetadata({
  locale: "en",
  path: "/blog",
  title: ui.blog.title,
  description: ui.blog.lead,
});

export default function Page() {
  return <BlogView locale="en" />;
}
