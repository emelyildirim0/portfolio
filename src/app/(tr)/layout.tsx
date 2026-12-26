import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { getUi } from "@/content/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { template: `%s | ${site.name}`, default: site.name },
  description: getUi("tr").siteDescription,
  icons: { icon: "/favicon.svg", apple: "/logo192.png" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="tr">{children}</SiteLayout>;
}
