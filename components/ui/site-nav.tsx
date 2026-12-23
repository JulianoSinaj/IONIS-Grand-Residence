"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { LanguageMenu } from "@/components/ui/language-menu";
import { LocalLink } from "@/components/ui/local-link";
import { Monogram } from "@/components/ui/monogram";
import { SiteIndex, SiteLinks } from "@/components/ui/site-index";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { type Lang, pathWithoutLang } from "@/lib/languages";

/** Fired by a chapter that changes its own tone while it is on screen. */
export const TONE_EVENT = "ionis:tone";

/**
 * Floating bar plus the scroll hairline on the right edge. Both take their tone
 * from whichever chapter sits behind them, and the bar steps aside while you
 * read on, or while a full-screen instrument (`data-nav="away"`) is in use.
 */
export function SiteNav({ langs }: { langs: readonly Lang[] }) {
  const ref = useRef<HTMLElement>(null);
  const pathname = pathWithoutLang(usePathname());
  const copy = useCopy("shell");
  const home = pathname === "/";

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
      <nav className="site-bar" aria-label={copy.primary}>
        <LocalLink
          href={home ? "#top" : "/"}
          className="site-mark"
          aria-label={home ? copy.toTop : copy.toHome}
        >
          <Monogram weight={5} className="shrink-0" />
          <span className="wordmark" translate="no">The Ionis Grand</span>
        </LocalLink>

        <div className="site-actions">
          <SiteLinks />
          <LanguageMenu langs={langs} />
          <SiteIndex langs={langs} />
        </div>
      </nav>

      <div className="altitude-line" aria-hidden="true">
        <span className="altitude-fill" />
      </div>
    </header>
  );
}
