"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { ProcessStep } from "@/content/process";
import { Icon } from "@/components/ui/Icon";
import styles from "./Process.module.css";

/** How long each step stays highlighted while the highlight walks by itself. */
const STEP_MS = 2600;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The journey cards. One card at a time is highlighted (lifted, tilted, filled with the brand colour);
 * the highlight walks through the steps on its own while the section is on screen,
 * and follows the pointer while the visitor is on a card.
 */
export function JourneySteps({ steps, locale }: { steps: ProcessStep[]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    });
    observer.observe(list);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [held, steps.length]);

  const hold = (index: number) => {
    setHeld(true);
    setActive(index);
  };

  return (
    <ol ref={listRef} className={styles.steps} onPointerLeave={() => setHeld(false)}>
      {steps.map((step, index) => (
        <li
          key={step.stage}
          className={styles.step}
          data-card3d
          onPointerEnter={() => hold(index)}
        >
          <div className={styles.card} data-active={index === active || undefined}>
            <div className={styles.top}>
              <span className={styles.number} aria-hidden="true">
                {pad(index + 1)}
              </span>
              <span className={styles.icon}>
                <Icon name={step.icon} size={20} />
              </span>
            </div>
            <p className={styles.stage} lang="en">
              {step.stage}
            </p>
            <h3>{step.title[locale]}</h3>
            <p className={styles.text}>{step.text[locale]}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
