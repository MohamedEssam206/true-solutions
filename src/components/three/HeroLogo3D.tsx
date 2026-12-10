"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, motionEnabled } from "@/lib/gsap";
import { onIntroDone } from "@/lib/introSignal";
import { currentMode } from "@/lib/preferences";
import { LogoMark } from "@/components/ui/Logo";
import { createLogoScene, type LogoMotion } from "./createLogoScene";
import styles from "./HeroLogo3D.module.css";

interface HeroLogo3DProps {
  /** Ids of the elements the logo stays visible across, and travels between while scrolling. */
  startId: string;
  endId: string;
  direction: "rtl" | "ltr";
}

function supportsWebGL(): boolean {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/** The chrome 3D logo: spins in after the loader, follows the pointer and travels with the scroll. */
export default function HeroLogo3D({ startId, endId, direction }: HeroLogo3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webgl] = useState(supportsWebGL);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!webgl || !canvas) return;
    const animate = motionEnabled();
    const motion: LogoMotion = { x: 0, y: 0, z: 0, scale: animate ? 0.001 : 1, rotateX: 0, rotateY: 0 };
    const scene = createLogoScene({ canvas, motion, side: direction === "rtl" ? -1 : 1, mode: currentMode(), still: !animate });

    // follow day/night switches
    const modeObserver = new MutationObserver(() => scene.setMode(currentMode()));
    modeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });

    // only render while the hero or the statement under it is on screen
    const stages = [startId, endId].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    const visible = new Set<Element>();
    const stageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
      scene.setActive(visible.size > 0);
    });
    stages.forEach((stage) => stageObserver.observe(stage));

    const ctx = gsap.context(() => {});
    const stopIntro = animate
      ? onIntroDone(() =>
          ctx.add(() => {
            gsap.fromTo(motion, { scale: 0.001, rotateY: -Math.PI * 2 }, { scale: 1, rotateY: 0, duration: 2, ease: "expo.out" });
            const [start, end] = stages;
            if (!start || !end) return;
            gsap
              .timeline({ scrollTrigger: { trigger: start, start: "top top", endTrigger: end, end: "bottom top", scrub: 1.3 } })
              .to(motion, { rotateY: Math.PI * 2, rotateX: 0.5, y: -0.6, scale: 1.15, ease: "none" })
              .to(motion, { rotateY: Math.PI * 2.3, rotateX: -0.3, y: 4.5, z: -3, scale: 0.5, ease: "none" });
          }),
        )
      : () => {};

    return () => {
      stopIntro();
      ctx.revert();
      modeObserver.disconnect();
      stageObserver.disconnect();
      scene.dispose();
    };
  }, [webgl, direction, startId, endId]);

  if (!webgl) return <LogoMark className={styles.fallback} />;
  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
