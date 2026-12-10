import { technologies, type TechnologyId } from "@/content/technologies";
import styles from "./TechBadge.module.css";

/** A technology name in a pill. The monogram stands in for a logo (no third-party artwork). */
export function TechBadge({ id }: { id: TechnologyId }) {
  const { name } = technologies[id];
  return (
    <span className={styles.badge}>
      <span className={styles.mark} aria-hidden="true">
        {name.charAt(0)}
      </span>
      {name}
    </span>
  );
}

export function TechBadgeList({ ids }: { ids: readonly TechnologyId[] }) {
  return (
    <ul className={styles.list}>
      {ids.map((id) => (
        <li key={id}>
          <TechBadge id={id} />
        </li>
      ))}
    </ul>
  );
}
