"use client";

import { useEffect } from "react";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import { STORAGE_KEYS, readStorage } from "@/lib/preferences";

/** Saved choice first, then the browser language, else Arabic. */
function preferredLocale(): Locale {
  const saved = readStorage(STORAGE_KEYS.locale);
  if (saved && isLocale(saved)) return saved;
  return navigator.language.toLowerCase().startsWith("ar") ? "ar" : navigator.language ? "en" : defaultLocale;
}

/** "/" forwards to the visitor's language. A full load, because each language has its own <html>. */
export default function RootRedirect() {
  useEffect(() => {
    window.location.replace(`/${preferredLocale()}/`);
  }, []);

  return (
    <noscript>
      <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
    </noscript>
  );
}
