import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { ResumeView } from "@/views/ResumeView";

const ui = getUi("en");

export const metadata = pageMetadata({
  locale: "en",
  path: "/resume",
  title: ui.resume.title,
  description: ui.siteDescription,
});

export default function Page() {
  return <ResumeView locale="en" />;
}
