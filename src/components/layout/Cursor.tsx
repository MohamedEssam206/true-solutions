"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import styles from "./Cursor.module.css";

const INTERACTIVE = "a, button";
const MAGNET_STRENGTH = { x: 0.3, y: 0.35 };

/**
 * Desktop-only pointer effects, all through event delegation so they work on every page:
 *  - a ring that follows the pointer and grows over links and buttons
 *  - [data-magnetic] elements lean toward the pointer
 *  - [data-spotlight] cards get --mx / --my for their hover light
 */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const ring = ringRef.current;
    if (!ring || !root.classList.contains("fine") || !root.classList.contains("anim")) return;

    const moveX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3" });
    const moveY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3" });
    let magnet: HTMLElement | null = null;

    const releaseMagnet = () => {
      if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.4)" });
      magnet = null;
    };

    const onMove = (event: PointerEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
      const target = event.target instanceof Element ? event.target : null;

      ring.classList.toggle(styles.active, !!target?.closest(INTERACTIVE));

      const nextMagnet = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (nextMagnet !== magnet) releaseMagnet();
      if (nextMagnet) {
        magnet = nextMagnet;
        const box = nextMagnet.getBoundingClientRect();
        gsap.to(nextMagnet, {
          x: (event.clientX - box.left - box.width / 2) * MAGNET_STRENGTH.x,
          y: (event.clientY - box.top - box.height / 2) * MAGNET_STRENGTH.y,
          duration: 0.4,
          ease: "power3.out",
        });
      }

      const card = target?.closest<HTMLElement>("[data-spotlight]");
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - box.left}px`);
        card.style.setProperty("--my", `${event.clientY - box.top}px`);
      }
    };

    ring.classList.add(styles.visible);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", releaseMagnet);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", releaseMagnet);
    };
  }, []);

  return <div ref={ringRef} className={styles.ring} aria-hidden="true" />;
}
