import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { pagePath, sectionPath } from "@/lib/routes";
import { MissionVision } from "@/components/sections/about/MissionVision";
import { Story } from "@/components/sections/about/Story";
import { Values } from "@/components/sections/about/Values";
import { WhyUs } from "@/components/sections/about/WhyUs";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getDictionary(locale).meta.aboutTitle } : {};
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero tag={t.about.tag} title={t.about.title} lead={t.footer.blurb} />
      <Story t={t} />
      <MissionVision t={t} />
      <Values locale={locale} t={t} />
      <WhyUs locale={locale} t={t} />
      <CtaBand
        title={t.about.ctaTitle}
        primary={{ href: sectionPath(locale, "contact"), label: t.common.contactUs }}
        secondary={{ href: pagePath(locale, "work"), label: t.hero.seeWork }}
      />
    </>
  );
}
