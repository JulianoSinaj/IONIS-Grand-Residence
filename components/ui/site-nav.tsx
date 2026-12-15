"use client";

import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { LocalTime } from "@/components/ui/local-time";
import { Magnetic } from "@/components/ui/magnetic";
import { Monogram } from "@/components/ui/monogram";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToElement } from "@/lib/scroll";

/** Fired by a chapter that changes its own tone while it is on screen. */
export const TONE_EVENT = "ionis:tone";

/**
 * Floating bar plus the scroll hairline on the right edge. Both take their tone
 * from whichever chapter sits behind them, and the bar steps aside while you
 * read on, or while a full-screen instrument (`data-nav="away"`) is in use.
 */
export function SiteNav() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      // `gsap.utils.toArray` would only look inside the nav: this hook is scoped.
      const chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
      let current: HTMLElement | undefined = chapters[0];
      let heading = -1;

      const paint = () => {
        if (!current) return;
        root.dataset.tone = current.dataset.tone ?? "dark";
        const away = current.dataset.nav === "away";
        root.dataset.hidden = String(away || (heading === 1 && window.scrollY > 120));
      };

      for (const chapter of chapters) {
        ScrollTrigger.create({
          trigger: chapter,
          start: "top 44px",
          end: "bottom 44px",
          onToggle: (self) => {
            if (!self.isActive) return;
            current = chapter;
            paint();
          },
        });
      }

      const fill = root.querySelector(".altitude-fill");
      const setFill = fill ? gsap.quickSetter(fill, "scaleY") : null;
      let anchor = 0;

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          setFill?.(self.progress);
          const y = self.scroll();
          // Ignore jitter: the bar answers a decision, not a tremor.
          if (Math.abs(y - anchor) > 8) {
            heading = y > anchor ? 1 : -1;
            anchor = y;
            paint();
          }
        },
      });

      window.addEventListener(TONE_EVENT, paint);
      paint();
      return () => window.removeEventListener(TONE_EVENT, paint);
    },
    { scope: ref },
  );

  return (
    <header ref={ref} className="site-nav" data-tone="dark" data-hidden="false">
      <nav className="site-bar" aria-label="Primary">
        <a href="#top" className="site-mark" aria-label="The Ionis Grand, back to top">
          <Monogram weight={12} className="size-9 shrink-0" />
          <span className="wordmark" translate="no">The Ionis Grand</span>
        </a>

        <p className="data site-coordinates">
          {"40°27′N · 19°29′E "}
          <LocalTime className="site-clock" />
        </p>

        <Magnetic className="justify-self-end">
          <a
            href="#tower"
            className="pill pill-glass glass backdrop-blur-xl"
            onClick={(event) => {
              const deck = document.getElementById("tower");
              if (!deck) return;
              event.preventDefault();
              event.stopPropagation();
              scrollToElement(deck);
            }}
          >
            Explore Tower
            <ArrowDown className="pill-arrow-down" size={15} strokeWidth={1.75} aria-hidden />
          </a>
        </Magnetic>
      </nav>

      <div className="altitude-line" aria-hidden="true">
        <span className="altitude-fill" />
      </div>
    </header>
  );
}
