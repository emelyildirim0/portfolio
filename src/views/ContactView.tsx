import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/PageHead";
import { getUi } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function ContactView({ locale }: { locale: Locale }) {
  const t = getUi(locale).contact;
  return (
    <div className="container page">
      <PageHead title={t.title} lead={t.lead} />
      <div className="contact">
        <dl className="facts">
          <div>
            <dt>{t.email}</dt>
            <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
          </div>
          <div>
            <dt>{t.links}</dt>
            <dd>
              <a href={site.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
              <br />
              <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            </dd>
          </div>
        </dl>
        <section aria-labelledby="form-title">
          <h2 id="form-title">{t.formTitle}</h2>
          <ContactForm text={t} />
        </section>
      </div>
    </div>
  );
}
