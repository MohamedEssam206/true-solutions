import type { Metadata, Viewport } from "next";
import { Alexandria } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { directionOf, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { bootScript } from "@/lib/preferences";
import { BackgroundFx } from "@/components/layout/BackgroundFx";
import { ConsultationPopup } from "@/components/layout/ConsultationPopup";
import { Cursor } from "@/components/layout/Cursor";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import "@/styles/globals.css";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-alexandria",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07070c" },
    { media: "(prefers-color-scheme: light)", color: "#f6f6fb" },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s — ${t.brand.name}` },
    description: t.meta.description,
    applicationName: t.brand.name,
    openGraph: { siteName: t.brand.name, locale: locale === "ar" ? "ar_EG" : "en_US", type: "website" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={locale} dir={directionOf(locale)} className={alexandria.variable} suppressHydrationWarning>
      <head>
        {/* sets colour mode and motion flags before first paint */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <Loader />
        <Cursor />
        <BackgroundFx />
        <SmoothScroll />
        <ScrollAnimations />
        <Navbar locale={locale} t={t} />
        <WhatsAppFloat t={t} />
        <ConsultationPopup locale={locale} t={t} />
        <main id="main">{children as ReactNode}</main>
        <Footer locale={locale} t={t} />
      </body>
    </html>
  );
}
