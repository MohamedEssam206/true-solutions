"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { categoryLabels, galleryLabels, type Project } from "@/content/projects";
import styles from "./ProjectCard.module.css";

/** Must be listed in images.qualities in next.config.ts. */
const COVER_QUALITY = 90;

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  hidden?: boolean;
}

/** Opens from a smaller window when it scrolls into view (data-project, see ScrollAnimations). */
export function ProjectCard({ project, locale, hidden }: ProjectCardProps) {
  const viewer = useRef<HTMLDialogElement>(null);
  const images = project.images ?? [];
  const cover = images[0];
  const title = project.title[locale];
  const openViewer = () => viewer.current?.showModal();
  const coverImage = cover && (
    <Image src={cover.src} alt="" fill quality={COVER_QUALITY} sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" />
  );

  return (
    <article className={styles.project} data-project hidden={hidden}>
      {cover ? (
        <div className={`${styles.cover} ${styles.shot}`}>
          {project.url ? (
            // projects with a live site: the cover opens the site, the badge opens the screenshots
            <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.shotLink} aria-label={`${galleryLabels.visit[locale]}: ${title}`}>
              {coverImage}
            </a>
          ) : (
            <button type="button" className={styles.shotLink} onClick={openViewer} aria-label={`${galleryLabels.open[locale]}: ${title}`}>
              {coverImage}
            </button>
          )}
          <button type="button" className={styles.count} onClick={openViewer} aria-label={`${galleryLabels.open[locale]} (${images.length})`}>
            {images.length}
          </button>
        </div>
      ) : (
        <div className={styles.cover} style={{ background: project.cover }} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      )}
      <small className={styles.category}>
        {categoryLabels[project.category][locale]}
        {project.sample && <span className={styles.sample}>{galleryLabels.sample[locale]}</span>}
      </small>
      <h3>{title}</h3>
      <p>{project.text[locale]}</p>

      {cover && (
        <dialog
          ref={viewer}
          className={styles.viewer}
          aria-label={title}
          onClick={(event) => event.target === event.currentTarget && viewer.current?.close()}
        >
          <div className={styles.viewerBar}>
            <h3>
              {title}
              {project.sample && <span className={styles.sample}>{galleryLabels.sample[locale]}</span>}
            </h3>
            <div className={styles.viewerActions}>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  {galleryLabels.visit[locale]}
                </a>
              )}
              <button type="button" onClick={() => viewer.current?.close()}>
                {galleryLabels.close[locale]}
              </button>
            </div>
          </div>
          <div className={styles.viewerImages}>
            {/* unoptimized: serve the 3840×2160 originals so zooming stays sharp */}
            {images.map((image) => {
              const shot = <Image key={image.src} src={image.src} alt={image.alt[locale]} width={3840} height={2160} unoptimized loading="lazy" />;
              return project.url ? (
                <a key={image.src} href={project.url} target="_blank" rel="noopener noreferrer">
                  {shot}
                </a>
              ) : (
                shot
              );
            })}
          </div>
        </dialog>
      )}
    </article>
  );
}

export function ProjectGrid({ children }: { children: ReactNode }) {
  return <div className={styles.grid}>{children}</div>;
}
