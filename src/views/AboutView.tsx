import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { getUi } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";

export function AboutView({ locale }: { locale: Locale }) {
  const t = getUi(locale).about;
  return (
    <>
      <div className="container page">
        <PageHead title={t.title} lead={t.lead} />
        <div className="prose">
          {t.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p><Link href={localePath(locale, "/resume")}>{t.resumeLink}</Link></p>
        </div>
      </div>
      <section className="band" aria-labelledby="principles">
        <div className="container split">
          <h2 id="principles">{t.principlesTitle}</h2>
          <ul className="expertise">
            {t.principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container section prose">
        <h2>{t.interestsTitle}</h2>
        <p>{t.interests}</p>
      </section>
    </>
  );
}
