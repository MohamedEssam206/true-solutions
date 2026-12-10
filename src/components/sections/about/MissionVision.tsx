import type { Dictionary } from "@/i18n/getDictionary";
import { Card } from "@/components/ui/Card";
import styles from "./About.module.css";

export function MissionVision({ t }: { t: Dictionary }) {
  return (
    <section className="band">
      <div className={`wrap ${styles.duo}`}>
        <Card icon="target" title={t.about.missionTitle} text={t.about.mission} />
        <Card icon="eye" title={t.about.visionTitle} text={t.about.vision} />
      </div>
    </section>
  );
}
