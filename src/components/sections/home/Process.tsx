import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { processSteps } from "@/content/process";
import { sectionPath } from "@/lib/routes";
import { FeatureHead } from "@/components/ui/FeatureHead";
import { JourneySteps } from "./JourneySteps";
import styles from "./Process.module.css";

/** "Our journey": five staggered cards from discovery to launch, on a contrasting panel. */
export function Process({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className={`band ${styles.journey}`} id="process">
      <span className={styles.glow} aria-hidden="true" />
      <div className="wrap">
        <FeatureHead
          tag={t.process.tag}
          title={t.process.title}
          lead={t.process.lead}
          link={{ href: sectionPath(locale, "contact"), label: t.process.cta }}
          watermark={t.process.watermark}
        />
        <JourneySteps steps={processSteps} locale={locale} />
      </div>
    </section>
  );
}
