import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { liveCountries, reasons } from "@/content/why";
import { pagePath } from "@/lib/routes";
import { CountUp } from "@/components/ui/CountUp";
import { FeatureHead } from "@/components/ui/FeatureHead";
import { Icon } from "@/components/ui/Icon";
import { LogoGlyph } from "@/components/ui/Logo";
import styles from "./WhyUs.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** "Why True Solutions": who the team is, numbers that prove it, and four promises. */
export function WhyUs({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className={`band ${styles.why}`} id="why">
      <span className={`${styles.arc} ${styles.arcStart}`} aria-hidden="true" />
      <span className={`${styles.arc} ${styles.arcEnd}`} aria-hidden="true" />
      <div className="wrap">
        <FeatureHead
          tag={t.why.tag}
          title={t.why.title}
          lead={t.why.lead}
          link={{ href: pagePath(locale, "about"), label: t.why.cta }}
          watermark={t.why.watermark}
          badge={<LogoGlyph size={42} className={styles.glyph} />}
        />

        <dl className={styles.stats}>
          {t.why.stats.map((stat) => (
            <div key={stat.label} className={styles.stat} data-reveal>
              <dt>{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.countries} data-reveal>
          <span>{t.why.countriesLabel}</span>
          <ul>
            {liveCountries.map((country) => (
              <li key={country.en}>{country[locale]}</li>
            ))}
          </ul>
        </div>

        <ol className={styles.reasons}>
          {reasons.map((reason, index) => (
            <li key={reason.title.en} className={styles.reason} data-card3d>
              <div className={styles.reasonTop}>
                <span className={styles.reasonIcon}>
                  <Icon name={reason.icon} size={19} />
                </span>
                <span className={styles.reasonNumber}>{pad(index + 1)}</span>
              </div>
              <h3>{reason.title[locale]}</h3>
              <p>{reason.text[locale]}</p>
            </li>
          ))}
        </ol>

        <div className={styles.footer} aria-hidden="true">
          <span>{t.why.footerStart}</span>
          <LogoGlyph size={22} className={styles.footerGlyph} />
          <span>{t.why.footerEnd}</span>
        </div>
      </div>
    </section>
  );
}
