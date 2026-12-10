"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/** True when the visitor allows motion (flag set by the boot script). */
export function motionEnabled(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("anim");
}

export { gsap, ScrollTrigger, useGSAP };
