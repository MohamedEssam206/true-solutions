"use client";

import { gsap, motionEnabled, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/introSignal";

/** Hero entrance: headline lines rise out of their masks, then the rest fades in. */
export function HeroIntro() {
  useGSAP((_, contextSafe) => {
    if (!motionEnabled() || !contextSafe) return;
    gsap.set("[data-hero-line]", { y: 0, yPercent: 115 });
    gsap.set("[data-hero-in]", { opacity: 0, y: 30 });
    return onIntroDone(
      contextSafe(() => {
        gsap
          .timeline()
          .to("[data-hero-line]", { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.12 })
          .to("[data-hero-in]", { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1 }, "-=.9");
      }),
    );
  });
  return null;
}
