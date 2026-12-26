export type Locale = "tr" | "en";

/** Turkish lives at the root, English under /en. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "tr") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** Formats a date-only string such as "2026-03-31". */
export function formatDate(locale: Locale, date: string): string {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
