"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, motionEnabled } from "@/lib/gsap";
import { onScrollLockChange } from "@/lib/scrollLock";

const AFTER_ROUTER_SCROLL_MS = 60;

/**
 * Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync.
 * Also glides to #section links on the current page instead of jumping.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!motionEnabled()) return;
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Capture phase: runs before Next's Link handler, only for same-page section links.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href*='#']") : null;
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!section) return;
      event.preventDefault();
      event.stopPropagation();
      history.pushState(null, "", url.hash);
      lenis.scrollTo(section, { offset: -10 });
    };
    document.addEventListener("click", onClick, true);
    const stopListening = onScrollLockChange((locked) => (locked ? lenis.stop() : lenis.start()));

    return () => {
      stopListening();
      document.removeEventListener("click", onClick, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // after a page change, start at the top (or at the linked section) and re-measure triggers
  useEffect(() => {
    // wait a tick: the router restores its own scroll position right after the page commits
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const section = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
      const lenis = lenisRef.current;
      lenis?.resize(); // the new page has a different height
      if (lenis) lenis.scrollTo(section ?? 0, { immediate: true, offset: section ? -10 : 0, force: true });
      else section?.scrollIntoView();
    }, AFTER_ROUTER_SCROLL_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
