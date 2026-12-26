import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { getUi } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";

export function NotFoundView({ locale }: { locale: Locale }) {
  const t = getUi(locale).notFound;
  return (
    <div className="container page">
      <PageHead title={t.title} lead={t.text} />
      <Link className="button" href={localePath(locale, "/")}>{t.home}</Link>
    </div>
  );
}
