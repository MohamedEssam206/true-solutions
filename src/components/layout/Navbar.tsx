"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { services } from "@/content/services";
import { pagePath, sectionPath, servicePath } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Navbar.module.css";
import toolStyles from "./NavTools.module.css";

/** Scroll distance before the bar may hide while scrolling down. */
const HIDE_AFTER_PX = 300;

const withoutTrailingSlash = (path: string) => path.replace(/\/+$/, "");

export function Navbar({ locale, t }: { locale: Locale; t: Dictionary }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > HIDE_AFTER_PX);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the services list on an outside click or Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const links = [
    { href: pagePath(locale, "home"), label: t.nav.home },
    { href: pagePath(locale, "about"), label: t.nav.about },
    { href: pagePath(locale, "work"), label: t.nav.work },
  ];
  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };
  const onServicePage = pathname.includes("/services/");
  const isCurrent = (href: string) => !href.includes("#") && withoutTrailingSlash(href) === withoutTrailingSlash(pathname);

  return (
    <nav className={`${styles.nav} ${hidden && !menuOpen ? styles.hidden : ""} ${menuOpen ? styles.open : ""}`} aria-label={t.nav.mainMenu}>
      <Link href={pagePath(locale, "home")} aria-label={t.brand.name} onClick={closeMenu}>
        <Logo name={t.brand.name} />
      </Link>

      <ul id="main-menu" className={styles.menu}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined} onClick={closeMenu}>
              {link.label}
            </Link>
          </li>
        ))}
        <li ref={servicesRef} className={`${styles.dropdown} ${servicesOpen ? styles.dropdownOpen : ""}`}>
          <button
            type="button"
            className={styles.dropdownButton}
            aria-expanded={servicesOpen}
            aria-controls="services-menu"
            data-active={onServicePage || undefined}
            onClick={() => setServicesOpen((open) => !open)}
          >
            {t.nav.services}
            <Icon name="chevron" size={16} />
          </button>
          <ul id="services-menu" className={styles.submenu} aria-label={t.nav.servicesMenu}>
            {services.map((service) => {
              const href = servicePath(locale, service.slug);
              return (
                <li key={service.slug}>
                  <Link href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={closeMenu}>
                    <span className={styles.subIcon}>
                      <Icon name={service.icon} size={18} />
                    </span>
                    {service.title[locale]}
                  </Link>
                </li>
              );
            })}
            <li className={styles.subAll}>
              <Link href={sectionPath(locale, "services")} onClick={closeMenu}>
                {t.nav.allServices}
                <Icon name="arrow" size={16} className="flip-rtl" />
              </Link>
            </li>
          </ul>
        </li>
        <li>
          <Link href={sectionPath(locale, "contact")} onClick={closeMenu}>
            {t.nav.contact}
          </Link>
        </li>
      </ul>

      <div className={styles.tools}>
        <LanguageSwitch locale={locale} label={t.nav.switchLanguage} short={t.nav.languageShort} />
        <ThemeToggle label={t.nav.toggleMode} />
        <button
          className={`${toolStyles.tool} ${styles.menuButton}`}
          type="button"
          aria-label={t.nav.menu}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name="menu" size={19} />
        </button>
      </div>

      <Button href={sectionPath(locale, "contact")} variant="primary" className={styles.cta}>
        {t.nav.start}
      </Button>
    </nav>
  );
}
