"use client";

import { usePathname } from "next/navigation";
import { otherLocale, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/lib/routes";
import styles from "./NavTools.module.css";

interface LanguageSwitchProps {
  locale: Locale;
  label: string;
  short: string;
}

/**
 * Opens the same page in the other language.
 * A plain link on purpose: the language changes <html lang/dir>, so a full page load
 * lets the boot script re-apply colour mode and motion flags cleanly.
 */
export function LanguageSwitch({ locale, label, short }: LanguageSwitchProps) {
  const pathname = usePathname();
  const target = otherLocale(locale);

  return (
    <a
      className={styles.tool}
      href={switchLocalePath(pathname, target)}
      hrefLang={target}
      lang={target}
      aria-label={label}
      title={label}
    >
      {short}
    </a>
  );
}
