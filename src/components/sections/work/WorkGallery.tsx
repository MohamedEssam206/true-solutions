"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { categoryLabels, projectCategories, projects, type ProjectCategory } from "@/content/projects";
import { ScrollTrigger } from "@/lib/gsap";
import { ProjectCard, ProjectGrid } from "@/components/ui/ProjectCard";
import styles from "./WorkGallery.module.css";

type Filter = ProjectCategory | "all";

const filters: Filter[] = ["all", ...projectCategories];

/** All projects with category filter buttons. */
export function WorkGallery({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [filter, setFilter] = useState<Filter>("all");
  const matches = (category: ProjectCategory) => filter === "all" || category === filter;
  const visibleCount = projects.filter((project) => matches(project.category)).length;

  // cards appear or disappear, so scroll positions must be measured again
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  return (
    <section className="band" aria-label={t.work.tag}>
      <div className="wrap">
        <div className={styles.filters} role="group" aria-label={t.projects.filterLabel} data-reveal>
          {filters.map((key) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {categoryLabels[key][locale]}
            </button>
          ))}
        </div>
        <p className={styles.note}>{t.projects.note}</p>
        <ProjectGrid>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} locale={locale} hidden={!matches(project.category)} />
          ))}
        </ProjectGrid>
        {visibleCount === 0 && <p className={styles.empty}>{t.projects.empty}</p>}
      </div>
    </section>
  );
}
