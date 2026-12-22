"use client";

import type Lenis from "lenis";

/** One smooth-scroll engine per page, shared without a context re-render. */
let engine: Lenis | null = null;
let locks = 0;

export function setScrollEngine(next: Lenis | null) {
  engine = next;
  if (locks > 0) engine?.stop();
}

/** Scrolls to an element, through Lenis when it is running. */
export function scrollToElement(target: HTMLElement, onComplete?: () => void) {
  if (engine) {
    engine.scrollTo(target, { duration: 1.2, force: true, onComplete });
    return;
  }
  target.scrollIntoView({ block: "start", behavior: "auto" });
  onComplete?.();
}

/** Puts the page back at its hero at once, with no travel to watch. */
export function scrollToTop() {
  engine?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

/** Holds the page still while a modal layer or the opening veil is up. */
export function holdScroll(): () => void {
  locks += 1;
  engine?.stop();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks === 0) engine?.start();
  };
}
