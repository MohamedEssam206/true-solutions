import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { reasonsToChooseUs } from "@/content/about";
import { Icon } from "@/components/ui/Icon";
import { SplitHeading } from "@/components/ui/SplitHeading";
import styles from "./About.module.css";

export function WhyUs({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="band">
      <div className={`wrap ${styles.split}`}>
        <div>
          <p className="tag" data-reveal>
            {t.about.whyTag}
          </p>
          <SplitHeading text={t.about.whyTitle} />
        </div>
        <ul className={styles.reasons}>
          {reasonsToChooseUs.map((reason) => (
            <li key={reason.en} data-reveal>
              <span className={styles.check}>
                <Icon name="check" size={18} />
              </span>
              {reason[locale]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
