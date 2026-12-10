"use client";

import { Icon } from "@/components/ui/Icon";
import { STORAGE_KEYS, currentMode, writeStorage } from "@/lib/preferences";
import styles from "./NavTools.module.css";

/** Switches between night and day. The icon shown follows the mode purely in CSS (no hydration mismatch). */
export function ThemeToggle({ label }: { label: string }) {
  const toggle = () => {
    const apply = () => {
      const next = currentMode() === "light" ? "dark" : "light";
      document.documentElement.dataset.mode = next;
      writeStorage(STORAGE_KEYS.mode, next);
    };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(apply);
    else apply();
  };

  return (
    <button className={styles.tool} type="button" onClick={toggle} aria-label={label} title={label}>
      <Icon name="sun" size={19} className={styles.sun} />
      <Icon name="moon" size={19} className={styles.moon} />
    </button>
  );
}
