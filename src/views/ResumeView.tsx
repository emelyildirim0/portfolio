import { PageHead } from "@/components/PageHead";
import { getResume } from "@/content/resume";
import { getUi } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function ResumeView({ locale }: { locale: Locale }) {
  const t = getUi(locale).resume;
  const data = getResume(locale);
  const pdf = locale === "tr" ? "/cv/emel-yildirim-cv.pdf" : "/cv/emel-yildirim-cv-en.pdf";
  return (
    <div className="container page">
      <PageHead title={t.title} lead={data.summary} />
      <a className="button no-print" href={pdf} download>{t.download}</a>

      <section className="section" aria-labelledby="experience">
        <h2 id="experience">{t.experience}</h2>
        <ul className="rows">
          {data.experience.map((job) => (
            <li className="row" key={job.company + job.period}>
              <p className="row-side">{job.period}<br />{job.location}</p>
              <div className="row-main">
                <h3 className="row-title">{job.title}</h3>
                <p>{job.company}</p>
                {job.tech && <p className="row-tech">{job.tech.label}: {job.tech.text}</p>}
                <ul className="bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet.text}>
                      {bullet.label && <strong>{bullet.label}: </strong>}
                      {bullet.text}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="skills">
        <h2 id="skills">{t.skills}</h2>
        <ul className="rows compact">
          {data.skills.map((group) => (
            <li className="row" key={group.label}>
              <h3 className="row-side">{group.label}</h3>
              <p className="row-main">{group.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="education">
        <h2 id="education">{t.education}</h2>
        <ul className="rows compact">
          {data.education.map((item) => (
            <li className="row" key={item.school}>
              <p className="row-side">{item.period}</p>
              <div className="row-main">
                <h3>{item.detail}</h3>
                <p>{item.school}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="languages">
        <h2 id="languages">{t.languages}</h2>
        <ul className="rows compact">
          {data.languages.map((item) => (
            <li className="row" key={item.name}>
              <h3 className="row-side">{item.name}</h3>
              <p className="row-main">{item.level}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
