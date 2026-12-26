import type { ReactNode } from "react";
import { Instrument_Sans } from "next/font/google";
import { getPosts, getTranslatedSlug } from "@/content/posts";
import { getUi } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import { Footer } from "./Footer";
import { Header } from "./Header";

const font = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-instrument" });

// The site opens in the light theme. A saved choice is applied before the first paint.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
document.documentElement.dataset.theme=t==="dark"?"dark":"light"})()`;

export function SiteLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const ui = getUi(locale);
  const other: Locale = locale === "tr" ? "en" : "tr";
  const translatedPaths = Object.fromEntries(
    getPosts(locale).map((post) => [
      localePath(locale, `/blog/${post.slug}`),
      localePath(other, `/blog/${getTranslatedSlug(locale, post.slug)}`),
    ])
  );

  return (
    <html lang={locale} className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#content">{ui.skipLink}</a>
        <Header locale={locale} text={ui.nav} jobTitle={ui.jobTitle} translatedPaths={translatedPaths} />
        <main id="content">{children}</main>
        <Footer locale={locale} ui={ui} />
      </body>
    </html>
  );
}
