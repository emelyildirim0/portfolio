import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { ContactView } from "@/views/ContactView";

const ui = getUi("tr");

export const metadata = pageMetadata({
  locale: "tr",
  path: "/contact",
  title: ui.contact.title,
  description: ui.contact.lead,
});

export default function Page() {
  return <ContactView locale="tr" />;
}
