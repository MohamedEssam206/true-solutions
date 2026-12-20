import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import type { LegalDocument } from "@/content/legal";
import { emailLink, site } from "@/content/site";
import { pagePath } from "@/lib/routes";
import { Icon } from "@/components/ui/Icon";
import styles from "./LegalPage.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Privacy policy / terms page: breadcrumb, title, sticky table of contents and numbered sections. */
export function LegalPage({ doc, locale, t }: { doc: LegalDocument; locale: Locale; t: Dictionary }) {
  return (
    <>
      <header className={`band ${styles.hero}`}>
        <div className="wrap">
          <nav aria-label={t.legal.breadcrumb} data-reveal>
            <ol className={styles.crumbs}>
              <li>
                <Link href={pagePath(locale, "home")}>{t.nav.home}</Link>
              </li>
              <li aria-current="page">{doc.title[locale]}</li>
            </ol>
          </nav>
          <h1 className={styles.title} data-reveal>
            {doc.title[locale]}
          </h1>
          <p className="lead" data-reveal>
            {doc.lead[locale]}
          </p>
          <p className={styles.updated} data-reveal>
            <Icon name="clock" size={15} />
            {t.legal.updated} {doc.updated[locale]}
          </p>
        </div>
      </header>

      <div className={`band ${styles.body}`}>
        <div className={`wrap ${styles.layout}`}>
          <nav className={styles.toc} aria-label={t.legal.contents}>
            <p className={styles.tocTitle}>{t.legal.contents}</p>
            <ol>
              {doc.sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span className="ltr">{pad(index + 1)}</span>
                    {section.title[locale]}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.sections}>
            {doc.sections.map((section, index) => (
              <section key={section.id} id={section.id} className={styles.section}>
                <h2>
                  <span className={`ltr ${styles.number}`}>{pad(index + 1)}</span>
                  {section.title[locale]}
                </h2>
                {section.intro && <p>{section.intro[locale]}</p>}
                {section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item.en}>{item[locale]}</li>
                    ))}
                  </ul>
                )}
                {section.outro && <p>{section.outro[locale]}</p>}
                {section.contact && (
                  <a className={styles.email} href={emailLink}>
                    <Icon name="mail" size={18} />
                    <span className="ltr">{site.email}</span>
                  </a>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
