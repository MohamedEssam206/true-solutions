"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import { Icon, type IconName } from "@/components/ui/Icon";
import styles from "./ServiceShowcase.module.css";

export interface ShowcaseItem {
  slug: string;
  icon: IconName;
  title: string;
  /** The same title in the other language, shown small under it. */
  subtitle: string;
  subtitleLang: Locale;
  text: string;
  tags: string[];
  href: string;
}

interface ShowcaseLabels {
  expertise: string;
  list: string;
  learnMore: string;
}

/** Time each service stays on screen while the showcase plays by itself. */
const AUTOPLAY_MS = 4500;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Hover, focus or tap a service to show it in the panel. Until the visitor touches it,
 * the showcase steps through the services by itself while it is on screen.
 */
export function ServiceShowcase({ items, labels }: { items: ShowcaseItem[]; labels: ShowcaseLabels }) {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const current = items[active];

  useEffect(() => {
    const root = rootRef.current;
    if (!autoplay || !root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        timer = window.setInterval(() => setActive((i) => (i + 1) % items.length), AUTOPLAY_MS);
      }
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [autoplay, items.length]);

  const choose = (index: number) => {
    setAutoplay(false);
    setActive(index);
  };

  return (
    <div ref={rootRef} className={styles.showcase} style={{ "--i": active } as CSSProperties}>
      <ol className={styles.list} aria-label={labels.list}>
        {items.map((item, index) => {
          const selected = index === active;
          return (
            <li key={item.slug} className={styles.item} data-active={selected || undefined} data-reveal>
              <button
                type="button"
                className={styles.trigger}
                aria-pressed={selected}
                aria-controls={panelId}
                onClick={() => choose(index)}
                onFocus={() => choose(index)}
                onPointerEnter={(event) => event.pointerType === "mouse" && choose(index)}
              >
                <span className={styles.number}>{pad(index + 1)}</span>
                <span className={styles.names}>
                  <span className={styles.title}>{item.title}</span>
                  <span className={styles.subtitle} lang={item.subtitleLang}>
                    {item.subtitle}
                  </span>
                </span>
                <span className={styles.iconRing}>
                  <Icon name={item.icon} size={18} />
                </span>
              </button>
              {/* small screens: the details open under the chosen row instead of in the panel */}
              <div className={styles.inline} hidden={!selected}>
                <p>{item.text}</p>
                <Link href={item.href} className={styles.more}>
                  {labels.learnMore}
                  <Icon name="arrow" size={15} className="flip-rtl" />
                </Link>
              </div>
            </li>
          );
        })}
      </ol>

      <div id={panelId} className={styles.panel} aria-live={autoplay ? "off" : "polite"} data-reveal>
        <div className={styles.panelTop}>
          <span className="ltr">
            {pad(active + 1)} / {pad(items.length)}
          </span>
          <span>{labels.expertise}</span>
        </div>

        <div className={styles.stage} aria-hidden="true">
          <span className={styles.orbit} />
          <span className={styles.spin}>
            <span className={`${styles.orb} ${styles.orbA}`} />
            <span className={`${styles.orb} ${styles.orbB}`} />
          </span>
          <span className={styles.ring} />
          <span key={current.slug} className={styles.core}>
            <Icon name={current.icon} size={34} />
          </span>
        </div>

        <div key={current.slug} className={styles.card}>
          <p className={styles.kicker} lang={current.subtitleLang}>
            {current.subtitle}
          </p>
          <h3>{current.title}</h3>
          <p className={styles.text}>{current.text}</p>
          <ul className={styles.tags}>
            {current.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <Link href={current.href} className={styles.more}>
            {labels.learnMore}
            <Icon name="arrow" size={15} className="flip-rtl" />
          </Link>
        </div>
      </div>
    </div>
  );
}
