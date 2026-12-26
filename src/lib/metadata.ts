import type { Metadata } from "next";
import { localePath, type Locale } from "./i18n.ts";
import { site } from "./site.ts";

type PageMeta = {
  locale: Locale;
  title: string;
  description: string;
  /** Path without the language prefix. */
  path: string;
  /** Only needed when the other language uses a different path. */
  otherPath?: string;
};

export function pageMetadata({ locale, title, description, path, otherPath = path }: PageMeta): Metadata {
  const url = localePath(locale, path);
  const trUrl = locale === "tr" ? url : localePath("tr", otherPath);
  const enUrl = locale === "en" ? url : localePath("en", otherPath);
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: { tr: trUrl, en: enUrl, "x-default": trUrl } },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      type: "website",
    },
  };
}
