import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { AboutView } from "@/views/AboutView";

const ui = getUi("en");

export const metadata = pageMetadata({
  locale: "en",
  path: "/about",
  title: ui.about.title,
  description: ui.about.lead,
});

export default function Page() {
  return <AboutView locale="en" />;
}
