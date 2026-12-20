import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { privacyPolicy } from "@/content/legal";
import { LegalPage } from "@/components/sections/legal/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy-policy">): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: privacyPolicy.title[locale], description: privacyPolicy.lead[locale] } : {};
}

export default async function PrivacyPolicyPage({ params }: PageProps<"/[locale]/privacy-policy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LegalPage doc={privacyPolicy} locale={locale} t={getDictionary(locale)} />;
}
