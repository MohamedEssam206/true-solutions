import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { LATEST_PROJECTS_COUNT, projects } from "@/content/projects";
import { pagePath } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { ProjectCard, ProjectGrid } from "@/components/ui/ProjectCard";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./LatestWork.module.css";

/** The three newest projects, with a link to the full Work page. */
export function LatestWork({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="band" id="latest">
      <div className="wrap">
        <SectionHead
          tag={t.latest.tag}
          title={t.latest.title}
          action={
            <Button href={pagePath(locale, "work")} arrow>
              {t.latest.all}
            </Button>
          }
        />
        <p className={styles.note}>{t.projects.note}</p>
        <ProjectGrid>
          {projects.slice(0, LATEST_PROJECTS_COUNT).map((project) => (
            <ProjectCard key={project.id} project={project} locale={locale} />
          ))}
        </ProjectGrid>
      </div>
    </section>
  );
}
