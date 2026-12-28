import type { Locale } from "@/i18n/config";

export const pages = {
  home: "/",
  about: "/about/",
  work: "/work/",
  privacy: "/privacy-policy/",
  terms: "/terms/",
} as const;

export type PageKey = keyof typeof pages;

/** Home sections that can be linked to from anywhere. */
export type SectionId = "services" | "contact";

/**
 * English lives at the site root (/work/), Arabic under /ar/ (/ar/work/).
 * next.config.ts serves the root addresses from the /en pages and sends old /en/... links there.
 */
function localePrefix(locale: Locale): string {
  return locale === "en" ? "" : `/${locale}`;
}

export function pagePath(locale: Locale, page: PageKey): string {
  return `${localePrefix(locale)}${pages[page]}`;
}

export function sectionPath(locale: Locale, section: SectionId): string {
  return `${localePrefix(locale)}/#${section}`;
}

export function servicePath(locale: Locale, slug: string): string {
  return `${localePrefix(locale)}/services/${slug}/`;
}

/** The same page in another language: /ar/work/ → /work/ and back. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, "");
  return `${localePrefix(target)}${rest || "/"}`;
}
