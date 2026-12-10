import type { Dictionary } from "@/i18n/getDictionary";
import { STATEMENT_ID } from "./Hero";
import styles from "./Statement.module.css";

/** Manifesto paragraph whose words light up as you scroll; key words glow in the accent colour. */
export function Statement({ t }: { t: Dictionary }) {
  const highlights = new Set(t.statement.highlights);
  const words = t.statement.text.split(/\s+/);

  return (
    <section className={`band see-through ${styles.statement}`} id={STATEMENT_ID}>
      <div className="wrap">
        <p className={styles.text} data-words>
          {words.map((word, index) => (
            <span key={index} data-word className={highlights.has(word) ? styles.key : undefined}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
