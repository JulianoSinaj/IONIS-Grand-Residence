"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import { Monogram } from "@/components/ui/monogram";
import { RegisterButton, SiteIndex, SiteLinks } from "@/components/ui/site-index";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Fired by a chapter that changes its own tone while it is on screen. */
export const TONE_EVENT = "ionis:tone";

/**
 * Floating bar plus the scroll hairline on the right edge. Both take their tone
 * from whichever chapter sits behind them, and the bar steps aside while you
 * read on, or while a full-screen instrument (`data-nav="away"`) is in use.
 */
export function SiteNav() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const home = pathname === "/";
  const residences = pathname === "/residences";

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      // `gsap.utils.toArray` would only look inside the nav: this hook is scoped.
      // A page left behind stays in the DOM, hidden, so only visible chapters count.
      const chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")].filter(
        (chapter) => chapter.checkVisibility(),
      );
      let current: HTMLElement | undefined = chapters[0];
      let heading = -1;

      const paint = () => {
        if (!current) return;
        root.dataset.tone = current.dataset.tone ?? "dark";
        const away = current.dataset.nav === "away";
        root.dataset.hidden = String(away || (heading === 1 && window.scrollY > 50));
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
          // Read the chapter under the bar directly (the last match lies on top of
          // a held hero), so a missed toggle never
          // leaves dark ink over a photograph.
          const under = chapters.findLast((chapter) => {
            const box = chapter.getBoundingClientRect();
            return box.top <= 44 && box.bottom > 44;
          });
          if (under && under !== current) {
            current = under;
            paint();
          }
          const y = self.scroll();
          root.dataset.scrolled = String(y > 50);
          // Ignore jitter: the bar answers a decision, not a tremor.
          if (y <= 50) {
            // Near the top the bar always stays.
            anchor = y;
            if (heading !== -1) {
              heading = -1;
              paint();
            }
          } else if (Math.abs(y - anchor) > 6) {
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
    // Each page brings its own chapters: read them again after every navigation.
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <header ref={ref} className="site-nav" data-tone="dark" data-hidden="false" data-scrolled="false">
      <nav className="site-bar" aria-label="Primary">
        <Link
          href={home ? "#top" : "/"}
          className="site-mark"
          aria-label={home ? "The Ionis Grand, back to top" : "The Ionis Grand, home"}
        >
          <Monogram weight={12} className="shrink-0" />
          <span className="wordmark" translate="no">The Ionis Grand</span>
        </Link>

        <div className="site-actions">
          <SiteLinks />
          <RegisterButton className="site-register" />
          {residences ? (
            <Magnetic>
              <Link href="/" className="pill pill-glass glass backdrop-blur-xl">
                <ArrowLeft className="pill-arrow-back" size={15} strokeWidth={1.75} aria-hidden />
                Home
              </Link>
            </Magnetic>
          ) : null}
          <SiteIndex />
        </div>
      </nav>

      <div className="altitude-line" aria-hidden="true">
        <span className="altitude-fill" />
      </div>
    </header>
  );
}
