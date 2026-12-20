import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { termsOfService } from "@/content/legal";
import { LegalPage } from "@/components/sections/legal/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: termsOfService.title[locale], description: termsOfService.lead[locale] } : {};
}

export default async function TermsPage({ params }: PageProps<"/[locale]/terms">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LegalPage doc={termsOfService} locale={locale} t={getDictionary(locale)} />;
}
