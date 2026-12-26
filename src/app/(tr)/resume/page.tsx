import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { ResumeView } from "@/views/ResumeView";

const ui = getUi("tr");

export const metadata = pageMetadata({
  locale: "tr",
  path: "/resume",
  title: ui.resume.title,
  description: ui.siteDescription,
});

export default function Page() {
  return <ResumeView locale="tr" />;
}
