import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { technologiesIn, technologyGroups } from "@/content/technologies";
import { SectionHead } from "@/components/ui/SectionHead";
import { TechBadgeList } from "@/components/ui/TechBadge";
import styles from "./Technologies.module.css";

/** The stack the team works with, grouped by area. */
export function Technologies({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="band" id="technologies">
      <div className="wrap">
        <SectionHead tag={t.technologies.tag} title={t.technologies.title} lead={t.technologies.lead} />
        <div className={styles.groups}>
          {technologyGroups.map((group) => (
            <div key={group.id} className={styles.group} data-reveal>
              <h3>{group.label[locale]}</h3>
              <TechBadgeList ids={technologiesIn(group.id)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
