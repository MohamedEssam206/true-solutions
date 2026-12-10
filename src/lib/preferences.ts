/**
 * Visitor preferences kept in localStorage.
 * Every access is guarded: private modes and strict settings can block storage.
 */
export const STORAGE_KEYS = {
  mode: "ts-mode",
  locale: "ts-lang",
  loaderSeen: "ts-loader-seen",
  consultShown: "ts-consult-shown",
  consultClosedAt: "ts-consult-closed-at",
} as const;

export type ColorMode = "dark" | "light";

export function readStorage(key: string, storage: "local" | "session" = "local"): string | null {
  try {
    return (storage === "local" ? localStorage : sessionStorage).getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string, storage: "local" | "session" = "local"): void {
  try {
    (storage === "local" ? localStorage : sessionStorage).setItem(key, value);
  } catch {
    /* storage blocked: the choice simply isn't remembered */
  }
}

export function currentMode(): ColorMode {
  return document.documentElement.dataset.mode === "light" ? "light" : "dark";
}

/** Runs in <head> before first paint: colour mode, motion and pointer flags, no flash. */
export const bootScript = `(function(){var d=document.documentElement,m=null,s=null;
try{m=localStorage.getItem("${STORAGE_KEYS.mode}")}catch(e){}
try{s=sessionStorage.getItem("${STORAGE_KEYS.loaderSeen}")}catch(e){}
d.dataset.mode=m==="light"?"light":"dark";
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("anim");
if(matchMedia("(pointer: fine)").matches)d.classList.add("fine");
if(s)d.classList.add("loader-seen");})();`;
