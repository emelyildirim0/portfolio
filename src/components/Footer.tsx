import Link from "next/link";
import type { UiText } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Footer({ locale, ui }: { locale: Locale; ui: UiText }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          <span className="brand-name">{site.name}</span>
          <br />
          <span className="muted">{ui.jobTitle}</span>
        </p>
        <ul className="footer-links">
          <li><Link href={localePath(locale, "/projects")}>{ui.nav.projects}</Link></li>
          <li><Link href={localePath(locale, "/blog")}>{ui.nav.blog}</Link></li>
          <li><Link href={localePath(locale, "/resume")}>{ui.nav.resume}</Link></li>
        </ul>
        <ul className="footer-links">
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={site.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
        </ul>
        <p className="muted footer-year">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
