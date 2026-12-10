import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Service } from "@/content/services";
import { whatsappLink } from "@/content/site";
import { sectionPath } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SplitHeading } from "@/components/ui/SplitHeading";
import styles from "./Service.module.css";

export function ServiceHero({ locale, t, service }: { locale: Locale; t: Dictionary; service: Service }) {
  return (
    <header className={`band ${styles.hero}`}>
      <div className={`wrap ${styles.heroInner}`}>
        <div className={styles.heroIcon} data-reveal>
          <Icon name={service.icon} size={30} />
        </div>
        <p className="tag" data-reveal>
          {t.servicePage.tag}
        </p>
        <SplitHeading as="h1" text={service.title[locale]} className={styles.title} />
        <p className={`lead ${styles.intro}`} data-reveal>
          {service.intro[locale]}
        </p>
        <div className={styles.actions} data-reveal>
          <Button href={sectionPath(locale, "contact")} variant="primary" arrow>
            {t.nav.start}
          </Button>
          <a className={styles.whatsapp} href={whatsappLink(t.consultation.whatsappMessage)} target="_blank" rel="noopener noreferrer" data-magnetic>
            <Icon name="whatsapp" size={20} />
            {t.servicePage.consult}
          </a>
        </div>
      </div>
    </header>
  );
}
