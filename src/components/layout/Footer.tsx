import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { pagePath, sectionPath } from "@/lib/routes";
import { ContactList, SocialLinks } from "@/components/ui/ContactList";
import { Logo } from "@/components/ui/Logo";
import styles from "./Footer.module.css";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const pageLinks = [
    { href: pagePath(locale, "home"), label: t.nav.home },
    { href: pagePath(locale, "about"), label: t.nav.about },
    { href: pagePath(locale, "work"), label: t.nav.work },
    { href: sectionPath(locale, "services"), label: t.nav.services },
  ];

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div data-reveal>
          <Link href={pagePath(locale, "home")} aria-label={t.brand.name} className={styles.logo}>
            <Logo name={t.brand.name} size={28} />
          </Link>
          <p className={styles.blurb}>{t.footer.blurb}</p>
          <SocialLinks t={t} />
        </div>

        <div data-reveal>
          <h4 className={styles.title}>{t.footer.pages}</h4>
          <ul className={styles.links}>
            {pageLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal>
          <h4 className={styles.title}>{t.footer.contact}</h4>
          <ContactList t={t} compact />
        </div>
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <span>{t.footer.rights}</span>
        <nav className={styles.legal} aria-label={`${t.footer.privacy} / ${t.footer.terms}`}>
          <Link href={pagePath(locale, "privacy")}>{t.footer.privacy}</Link>
          <Link href={pagePath(locale, "terms")}>{t.footer.terms}</Link>
        </nav>
        <span>{t.footer.made}</span>
      </div>
    </footer>
  );
}
