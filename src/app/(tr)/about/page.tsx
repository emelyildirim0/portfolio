import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { AboutView } from "@/views/AboutView";

const ui = getUi("tr");

export const metadata = pageMetadata({
  locale: "tr",
  path: "/about",
  title: ui.about.title,
  description: ui.about.lead,
});

export default function Page() {
  return <AboutView locale="tr" />;
}
