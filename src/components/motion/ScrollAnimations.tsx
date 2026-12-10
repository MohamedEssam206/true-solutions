"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, motionEnabled, useGSAP } from "@/lib/gsap";

/**
 * All scroll reveals for the current page, declared in markup with data attributes:
 *   [data-split]   heading — each .word-mask slides up out of its mask
 *   [data-reveal]  fades up out of a blur ("pop" = spins in)
 *   [data-card3d]  cards tip up in 3D, in batches
 *   [data-row]     process row — divider draws, then content rises
 *   [data-project] project card — sets [data-inview] while on screen (CSS does the rest)
 *   [data-words]   statement — words light up as you scroll
 *   [data-bgfx]    background glow — fades out after the intro
 * Reveals play on the way down and rewind on the way back up.
 * Re-runs on every page change; useGSAP reverts the previous page's animations.
 */
const onEnter = (trigger: Element, start = "top 88%"): ScrollTrigger.Vars => ({
  trigger,
  start,
  toggleActions: "play none none reverse",
});

function animateHeadings() {
  gsap.utils.toArray<HTMLElement>("[data-split]").forEach((heading) => {
    gsap.set(heading, { visibility: "visible" });
    gsap.fromTo(
      heading.querySelectorAll(".word-mask > span"),
      { yPercent: 120, rotate: 4 },
      { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.07, scrollTrigger: onEnter(heading) },
    );
  });
}

function animateReveals() {
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    const pop = element.dataset.reveal === "pop";
    gsap.fromTo(
      element,
      pop ? { opacity: 0, scale: 0, rotate: -160 } : { opacity: 0, y: 60, filter: "blur(10px)" },
      pop
        ? { opacity: 1, scale: 1, rotate: 0, duration: 1.3, ease: "back.out(1.6)", scrollTrigger: onEnter(element, "top 92%") }
        : { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "expo.out", scrollTrigger: onEnter(element) },
    );
  });
}

function animateCards() {
  if (!document.querySelector("[data-card3d]")) return;
  const hiddenState = { opacity: 0, y: 110, rotationX: -18, scale: 0.94 };
  gsap.set("[data-card3d]", { ...hiddenState, transformOrigin: "50% 100%", transformPerspective: 1200 });
  ScrollTrigger.batch("[data-card3d]", {
    start: "top 92%",
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, rotationX: 0, scale: 1, duration: 1.2, ease: "expo.out", stagger: 0.12, overwrite: true }),
    onLeaveBack: (batch) => gsap.to(batch, { ...hiddenState, duration: 0.6, ease: "power2.in", overwrite: true }),
  });
}

function animateRows() {
  gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
    gsap
      .timeline({ scrollTrigger: onEnter(row, "top 86%") })
      .fromTo(row, { "--line-scale": 0 }, { "--line-scale": 1, duration: 1.2, ease: "expo.inOut" })
      .from(row.children, { y: 50, opacity: 0, filter: "blur(8px)", duration: 1, ease: "expo.out", stagger: 0.12 }, "-=.8");
  });
}

function watchProjects() {
  gsap.utils.toArray<HTMLElement>("[data-project]").forEach((card) => {
    ScrollTrigger.create({
      trigger: card,
      start: "top 88%",
      end: "bottom 10%",
      onToggle: (self) => card.toggleAttribute("data-inview", self.isActive),
    });
  });
}

function animateStatement() {
  const statement = document.querySelector("[data-words]");
  if (!statement) return;
  gsap.to(statement.querySelectorAll("[data-word]"), {
    opacity: 1,
    stagger: 0.06,
    ease: "none",
    scrollTrigger: { trigger: statement, start: "top 70%", end: "bottom 55%", scrub: true },
  });
  gsap.to("[data-bgfx]", {
    opacity: 0,
    ease: "none",
    scrollTrigger: { trigger: statement, start: "top top", end: "bottom top", scrub: true },
  });
}

export function ScrollAnimations() {
  const pathname = usePathname();

  useGSAP(
    () => {
      if (!motionEnabled()) return;
      animateHeadings();
      animateReveals();
      animateCards();
      animateRows();
      watchProjects();
      animateStatement();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
