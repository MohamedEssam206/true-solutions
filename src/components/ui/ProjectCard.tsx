import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { categoryLabels, type Project } from "@/content/projects";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  hidden?: boolean;
}

/** Opens from a smaller window when it scrolls into view (data-project, see ScrollAnimations). */
export function ProjectCard({ project, locale, hidden }: ProjectCardProps) {
  return (
    <article className={styles.project} data-project hidden={hidden}>
      <div className={styles.cover} style={{ background: project.cover }} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <small className={styles.category}>{categoryLabels[project.category][locale]}</small>
      <h3>{project.title[locale]}</h3>
      <p>{project.text[locale]}</p>
    </article>
  );
}

export function ProjectGrid({ children }: { children: ReactNode }) {
  return <div className={styles.grid}>{children}</div>;
}
