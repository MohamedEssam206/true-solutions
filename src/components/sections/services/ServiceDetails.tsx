import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Service } from "@/content/services";
import { Icon } from "@/components/ui/Icon";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { TechBadgeList } from "@/components/ui/TechBadge";
import styles from "./Service.module.css";

/** What the client gets, and the technologies behind it. */
export function ServiceDetails({ locale, t, service }: { locale: Locale; t: Dictionary; service: Service }) {
  return (
    <section className="band">
      <div className={`wrap ${styles.details}`}>
        <div>
          <SplitHeading text={t.servicePage.deliverablesTitle} />
          <div className={styles.stack} data-reveal>
            <h3>{t.servicePage.technologiesTitle}</h3>
            <TechBadgeList ids={service.technologies} />
          </div>
        </div>
        <ul className={styles.deliverables}>
          {service.deliverables.map((item) => (
            <li key={item.en} data-reveal>
              <span className={styles.check}>
                <Icon name="check" size={18} />
              </span>
              {item[locale]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
