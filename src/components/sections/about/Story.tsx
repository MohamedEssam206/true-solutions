import type { Dictionary } from "@/i18n/getDictionary";
import { SplitHeading } from "@/components/ui/SplitHeading";
import styles from "./About.module.css";

export function Story({ t }: { t: Dictionary }) {
  return (
    <section className="band">
      <div className={`wrap ${styles.split}`}>
        <SplitHeading text={t.about.storyTitle} />
        <div className={styles.story}>
          <p data-reveal>{t.about.story1}</p>
          <p data-reveal>{t.about.story2}</p>
        </div>
      </div>
    </section>
  );
}
