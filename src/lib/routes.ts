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

export function pagePath(locale: Locale, page: PageKey): string {
  return `/${locale}${pages[page]}`;
}

export function sectionPath(locale: Locale, section: SectionId): string {
  return `/${locale}/#${section}`;
}

export function servicePath(locale: Locale, slug: string): string {
  return `/${locale}/services/${slug}/`;
}

/** The same page in another language: /ar/work/ → /en/work/. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, "");
  return `/${target}${rest || "/"}`;
}
