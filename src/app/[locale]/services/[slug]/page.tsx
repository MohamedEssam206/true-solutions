import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { findService, services } from "@/content/services";
import { sectionPath } from "@/lib/routes";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { ServiceDetails } from "@/components/sections/services/ServiceDetails";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { ServiceTabs } from "@/components/sections/services/ServiceTabs";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = findService(slug);
  if (!isLocale(locale) || !service) return {};
  return { title: service.title[locale], description: service.intro[locale] };
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = await params;
  const service = findService(slug);
  if (!isLocale(locale) || !service) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <ServiceHero locale={locale} t={t} service={service} />
      <ServiceTabs locale={locale} label={t.servicePage.tabsLabel} current={service.slug} />
      <ServiceDetails locale={locale} t={t} service={service} />
      <CtaBand
        title={t.servicePage.ctaTitle}
        primary={{ href: sectionPath(locale, "contact"), label: t.nav.start }}
        secondary={{ href: sectionPath(locale, "services"), label: t.nav.allServices }}
      />
    </>
  );
}
