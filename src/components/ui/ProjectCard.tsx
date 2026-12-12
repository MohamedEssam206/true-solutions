"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { categoryLabels, galleryLabels, type Project } from "@/content/projects";
import styles from "./ProjectCard.module.css";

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

  return (
    <article className={styles.project} data-project hidden={hidden}>
      {cover ? (
        <button
          type="button"
          className={`${styles.cover} ${styles.shot}`}
          onClick={() => viewer.current?.showModal()}
          aria-label={`${galleryLabels.open[locale]}: ${title}`}
        >
          <Image src={cover.src} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" />
          <span className={styles.count} aria-hidden="true">
            {images.length}
          </span>
        </button>
      ) : (
        <div className={styles.cover} style={{ background: project.cover }} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      )}
      <small className={styles.category}>{categoryLabels[project.category][locale]}</small>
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
            <h3>{title}</h3>
            <button type="button" onClick={() => viewer.current?.close()}>
              {galleryLabels.close[locale]}
            </button>
          </div>
          <div className={styles.viewerImages}>
            {images.map((image) => (
              <Image key={image.src} src={image.src} alt={image.alt[locale]} width={1920} height={1080} sizes="(max-width: 1200px) 92vw, 1100px" />
            ))}
          </div>
        </dialog>
      )}
    </article>
  );
}

export function ProjectGrid({ children }: { children: ReactNode }) {
  return <div className={styles.grid}>{children}</div>;
}
