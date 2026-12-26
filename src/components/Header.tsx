"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { UiText } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

type Props = {
  locale: Locale;
  text: UiText["nav"];
  jobTitle: string;
  /** Paths whose other-language version has a different address. */
  translatedPaths: Record<string, string>;
};

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // the choice still applies to this page
  }
}

export function Header({ locale, text, jobTitle, translatedPaths }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // The not-found page is rendered in the browser, where the script in <head> does not run.
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.theme) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      // keep the light theme
    }
    root.dataset.theme = saved === "dark" ? "dark" : "light";
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const path = locale === "tr" ? pathname : pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const other: Locale = locale === "tr" ? "en" : "tr";
  const otherHref = translatedPaths[pathname] ?? localePath(other, path);

  const links = [
    { path: "/", label: text.home },
    { path: "/projects", label: text.projects },
    { path: "/blog", label: text.blog },
    { path: "/about", label: text.about },
    { path: "/resume", label: text.resume },
    { path: "/contact", label: text.contact },
  ];
  const isActive = (target: string) =>
    target === "/" ? path === "/" : path === target || path.startsWith(`${target}/`);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href={localePath(locale, "/")} onClick={() => setOpen(false)}>
          <span className="brand-name">{site.name}</span>
          <span className="brand-job">{jobTitle}</span>
        </Link>

        <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label={text.label}>
          {links.map((link) => (
            <Link
              key={link.path}
              href={localePath(locale, link.path)}
              aria-current={isActive(link.path) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-tools">
          <a className="tool" href={otherHref} hrefLang={other} lang={other} aria-label={other === "en" ? "English" : "Türkçe"}>
            {other.toUpperCase()}
          </a>
          <button className="tool" type="button" onClick={toggleTheme} aria-label={text.theme}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor" />
            </svg>
          </button>
          <button
            ref={menuButton}
            className="tool menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? text.close : text.menu}
          </button>
        </div>
      </div>
    </header>
  );
}
