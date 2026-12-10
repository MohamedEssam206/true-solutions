"use client";

import dynamic from "next/dynamic";

/** Three.js is only downloaded on pages that show the hero, and only in the browser. */
export const HeroLogo = dynamic(() => import("./HeroLogo3D"), { ssr: false });
