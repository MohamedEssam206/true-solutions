"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Project } from "@/content/projects";
import { Icon } from "./Icon";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectStrip.module.css";

/** Auto-scroll speed in pixels per second. */
const SPEED = 45;
/** After a swipe or an arrow press, wait this long before sliding again. */
const RESUME_AFTER_MS = 2500;

interface ProjectStripProps {
  projects: Project[];
  locale: Locale;
  /** Projects to hide (filtered out). Cards stay mounted so their scroll animations keep working. */
  isHidden?: (project: Project) => boolean;
  labels: { previous: string; next: string };
}

/**
 * Projects side by side in an endless strip that slides by itself.
 * The list is rendered twice and the scroll position wraps by one copy's width, so the loop never shows a seam.
 * Pauses while hovered, focused, touched, off screen, or while a project viewer is open.
 * When every project already fits on screen, the copy is hidden and the strip stands still.
 */
export function ProjectStrip({ projects, locale, isHidden, labels }: ProjectStripProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(false);
  // Arabic reads right to left, so the strip drifts to the right
  const direction = locale === "ar" ? -1 : 1;
  const hiddenKey = projects.map((project) => (isHidden?.(project) ? 0 : 1)).join("");

  // does one copy of the list already fit? then there is nothing to scroll
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const measure = () => {
      const originals = track.querySelectorAll<HTMLElement>(":scope > :not([data-clone]):not([hidden])");
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const copyWidth = [...originals].reduce((sum, slot) => sum + slot.offsetWidth + gap, 0);
      setFits(copyWidth <= viewport.clientWidth + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [hiddenKey]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || fits) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let position = direction === 1 ? 0 : track.scrollWidth / 2;
    let lastSet = -1;
    let lastTime = 0;
    let frame = 0;
    let visible = false;
    let hovered = false;
    let pausedUntil = 0;

    const wrap = () => {
      const half = track.scrollWidth / 2;
      if (position >= half) position -= half;
      if (position < 0) position += half;
    };
    viewport.scrollLeft = position;

    const step = (time: number) => {
      frame = requestAnimationFrame(step);
      const elapsed = lastTime ? Math.min(time - lastTime, 64) : 0;
      lastTime = time;
      const viewerOpen = !!document.querySelector("dialog[open]");
      if (reducedMotion || !visible || hovered || viewerOpen || time < pausedUntil) return;
      // the visitor moved it (swipe, arrows): continue from where they left it
      if (Math.abs(viewport.scrollLeft - lastSet) > 2) position = viewport.scrollLeft;
      position += (direction * SPEED * elapsed) / 1000;
      wrap();
      viewport.scrollLeft = position;
      lastSet = viewport.scrollLeft;
    };
    frame = requestAnimationFrame(step);

    const pause = () => (pausedUntil = performance.now() + RESUME_AFTER_MS);
    const onEnter = (event: PointerEvent) => event.pointerType === "mouse" && (hovered = true);
    const onLeave = () => (hovered = false);
    // keep the loop seamless when the visitor swipes past either end
    const onScroll = () => {
      if (Math.abs(viewport.scrollLeft - lastSet) <= 2) return; // our own movement, already wrapped
      const half = track.scrollWidth / 2;
      if (viewport.scrollLeft <= 1) viewport.scrollLeft += half;
      else if (viewport.scrollLeft >= half * 2 - viewport.clientWidth - 1) viewport.scrollLeft -= half;
    };
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(viewport);
    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointerleave", onLeave);
    viewport.addEventListener("pointerdown", pause);
    viewport.addEventListener("focusin", pause);
    viewport.addEventListener("scroll", onScroll, { passive: true });
    viewport.addEventListener("strip:nudge", pause);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
      viewport.removeEventListener("pointerdown", pause);
      viewport.removeEventListener("focusin", pause);
      viewport.removeEventListener("scroll", onScroll);
      viewport.removeEventListener("strip:nudge", pause);
    };
  }, [fits, direction, hiddenKey]);

  /** Arrow buttons: move by one card in the reading direction. */
  const nudge = (towards: 1 | -1) => {
    const viewport = viewportRef.current;
    const card = trackRef.current?.querySelector<HTMLElement>("article:not([hidden])");
    if (!viewport || !card) return;
    viewport.dispatchEvent(new Event("strip:nudge"));
    viewport.scrollBy({ left: towards * direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  const renderCopy = (copy: number) =>
    projects.map((project) => (
      <div
        key={`${copy}-${project.id}`}
        className={styles.slot}
        dir={locale === "ar" ? "rtl" : "ltr"}
        hidden={isHidden?.(project)}
        data-clone={copy === 1 || undefined}
      >
        <ProjectCard project={project} locale={locale} />
      </div>
    ));

  return (
    <div className={styles.strip} data-fits={fits || undefined} data-reveal>
      <div ref={viewportRef} className={styles.viewport} dir="ltr">
        <div ref={trackRef} className={styles.track}>
          {renderCopy(0)}
          {renderCopy(1)}
        </div>
      </div>
      {!fits && (
        <div className={styles.arrows}>
          <button type="button" onClick={() => nudge(-1)} aria-label={labels.previous}>
            <Icon name="arrow" size={18} className={styles.back} />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label={labels.next}>
            <Icon name="arrow" size={18} className="flip-rtl" />
          </button>
        </div>
      )}
    </div>
  );
}
