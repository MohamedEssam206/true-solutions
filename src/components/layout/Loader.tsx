"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markIntroDone } from "@/lib/introSignal";
import { STORAGE_KEYS, writeStorage } from "@/lib/preferences";
import styles from "./Loader.module.css";

/**
 * Counts to 100 and slides away, once per browser session.
 * Hidden by CSS before paint when already seen or when motion is reduced (see bootScript).
 */
export function Loader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    if (!root || getComputedStyle(root).display === "none") {
      markIntroDone();
      return;
    }
    const counter = { value: 0 };
    gsap
      .timeline({
        onComplete: () => {
          root.style.display = "none";
          writeStorage(STORAGE_KEYS.loaderSeen, "1", "session");
        },
      })
      .to(counter, {
        value: 100,
        duration: 1.4,
        ease: "power2.inOut",
        onUpdate: () => {
          if (countRef.current) countRef.current.textContent = String(Math.round(counter.value));
        },
      })
      .to(root, { yPercent: -100, duration: 1, ease: "expo.inOut" })
      .call(markIntroDone, undefined, "-=0.45");
  });

  return (
    <div ref={rootRef} className={styles.loader} aria-hidden="true">
      <b ref={countRef}>0</b>
      <span>true solutions</span>
    </div>
  );
}
