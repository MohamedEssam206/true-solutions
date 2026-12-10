import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { RichText } from "@/lib/richText";
import { sectionPath } from "@/lib/routes";
import Link from "next/link";
import styles from "./CtaMarquee.module.css";

/** Phrase repeats this many times per half of the loop (the track is two identical halves). */
const REPEATS = 2;

function MarqueeMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M20 2 36 11v18L20 38 4 29V11z" fill="none" stroke="#6d5efc" strokeWidth="2" />
      <path d="M12 20.5l5.5 5.5L28.5 14" stroke="#7fe7ff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Endless scrolling phrase with a round "get in touch" button. */
export function CtaMarquee({ locale, t }: { locale: Locale; t: Dictionary }) {
  const items = Array.from({ length: REPEATS * 2 }, (_, i) => i);
  return (
    <section className={`band ${styles.cta}`} aria-labelledby="cta-phrase">
      <h2 className="sr-only" id="cta-phrase">
        {t.marquee.phrase}
      </h2>
      <div className={styles.viewport} aria-hidden="true" data-reveal>
        <div className={styles.track}>
          {items.map((i) => (
            <span key={i} className={styles.item}>
              <span className={styles.phrase}>{t.marquee.phrase}</span>
              <MarqueeMark />
            </span>
          ))}
        </div>
      </div>
      <Link className={styles.orb} href={sectionPath(locale, "contact")} data-magnetic data-reveal="pop">
        <RichText text={t.marquee.orb} />
      </Link>
    </section>
  );
}
