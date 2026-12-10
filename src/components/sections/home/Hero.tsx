import type { Locale } from "@/i18n/config";
import { directionOf } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { RichText } from "@/lib/richText";
import { pagePath, sectionPath } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { HeroLogo } from "@/components/three/HeroLogo";
import { HeroIntro } from "./HeroIntro";
import styles from "./Hero.module.css";

export const HERO_ID = "top";
export const STATEMENT_ID = "intro";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <header className={styles.hero} id={HERO_ID}>
      <HeroLogo startId={HERO_ID} endId={STATEMENT_ID} direction={directionOf(locale)} />
      <HeroIntro />
      <div className={styles.content}>
        <p className="tag" data-hero-in>
          {t.hero.tag}
        </p>
        <h1 className={styles.title}>
          <span className={styles.line}>
            <span data-hero-line>{t.hero.line1}</span>
          </span>{" "}
          <span className={styles.line}>
            <span data-hero-line>
              <RichText text={t.hero.line2} />
            </span>
          </span>
        </h1>
        <p className={styles.sub} data-hero-in>
          {t.hero.sub}
        </p>
        <div className={styles.actions} data-hero-in>
          <Button href={sectionPath(locale, "contact")} variant="primary" arrow>
            {t.nav.start}
          </Button>
          <Button href={pagePath(locale, "work")}>{t.hero.seeWork}</Button>
        </div>
      </div>
      <div className={styles.hint} aria-hidden="true">
        <i />
        <span>{t.hero.scroll}</span>
      </div>
    </header>
  );
}
