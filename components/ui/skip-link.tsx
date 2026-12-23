"use client";

import type { ReactNode } from "react";
import { scrollToTop } from "@/lib/scroll";

/**
 * First stop of the keyboard on every page. It moves focus itself: pages left
 * behind stay in the DOM, hidden, with the same `#content`, so the address
 * alone could name the wrong one. Without scripts the plain anchor still works.
 */
export function SkipLink({ children }: { children: ReactNode }) {
  return (
    <a
      href="#content"
      className="skip-link"
      onClick={(event) => {
        const main = [...document.querySelectorAll("main")].find((page) => page.checkVisibility());
        if (!main) return;
        event.preventDefault();
        scrollToTop();
        main.focus({ preventScroll: true });
      }}
    >
      {children}
    </a>
  );
}
