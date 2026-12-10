/**
 * Lets a modal pause smooth scrolling without knowing about Lenis.
 * SmoothScroll subscribes; dialogs call setScrollLocked.
 */
type Listener = (locked: boolean) => void;

const listeners = new Set<Listener>();

export function setScrollLocked(locked: boolean): void {
  document.documentElement.classList.toggle("scroll-locked", locked);
  listeners.forEach((listener) => listener(locked));
}

export function onScrollLockChange(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
