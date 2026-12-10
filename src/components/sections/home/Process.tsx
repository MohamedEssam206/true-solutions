import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { processSteps } from "@/content/process";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Process.module.css";

/** Four steps from idea to launch; each divider draws itself as it scrolls in. */
export function Process({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="band" id="process">
      <div className="wrap">
        <SectionHead tag={t.process.tag} title={t.process.title} />
        <ol className={styles.steps}>
          {processSteps.map((step) => (
            <li key={step.label.en} className={styles.row} data-row>
              <h3>
                <small>{step.label[locale]}</small>
                {step.title[locale]}
              </h3>
              <p>{step.text[locale]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
