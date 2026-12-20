import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/home/Contact";
import { CtaMarquee } from "@/components/sections/home/CtaMarquee";
import { Hero } from "@/components/sections/home/Hero";
import { LatestWork } from "@/components/sections/home/LatestWork";
import { Process } from "@/components/sections/home/Process";
import { Services } from "@/components/sections/home/Services";
import { Statement } from "@/components/sections/home/Statement";
import { Technologies } from "@/components/sections/home/Technologies";
import { WhyUs } from "@/components/sections/home/WhyUs";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} t={t} />
      <Statement t={t} />
      <Services locale={locale} t={t} />
      <WhyUs locale={locale} t={t} />
      <Technologies locale={locale} t={t} />
      <LatestWork locale={locale} t={t} />
      <Process locale={locale} t={t} />
      <CtaMarquee locale={locale} t={t} />
      <Contact locale={locale} t={t} />
    </>
  );
}
