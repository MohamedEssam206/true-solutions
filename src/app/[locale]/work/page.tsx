import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { pagePath, sectionPath } from "@/lib/routes";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { WorkGallery } from "@/components/sections/work/WorkGallery";

export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getDictionary(locale).meta.workTitle } : {};
}

export default async function WorkPage({ params }: PageProps<"/[locale]/work">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero tag={t.work.tag} title={t.work.title} lead={t.work.lead} />
      <WorkGallery locale={locale} t={t} />
      <CtaBand
        title={t.work.ctaTitle}
        primary={{ href: sectionPath(locale, "contact"), label: t.nav.start }}
        secondary={{ href: pagePath(locale, "about"), label: t.common.knowUs }}
      />
    </>
  );
}
