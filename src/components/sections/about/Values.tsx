import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { companyValues } from "@/content/about";
import { Card } from "@/components/ui/Card";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./About.module.css";

export function Values({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="band">
      <div className="wrap">
        <SectionHead tag={t.about.valuesTag} title={t.about.valuesTitle} />
        <div className={styles.values}>
          {companyValues.map((value) => (
            <Card key={value.icon} icon={value.icon} title={value.title[locale]} text={value.text[locale]} />
          ))}
        </div>
      </div>
    </section>
  );
}
