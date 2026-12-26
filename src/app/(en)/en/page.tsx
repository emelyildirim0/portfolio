import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { HomeView } from "@/views/HomeView";

const ui = getUi("en");

export const metadata = pageMetadata({
  locale: "en",
  path: "/",
  title: `Emel Yıldırım | ${ui.jobTitle}`,
  description: ui.siteDescription,
});

export default function Page() {
  return <HomeView locale="en" />;
}
