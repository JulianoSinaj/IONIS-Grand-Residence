"use client";

import { type ReactNode, useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";

type MaskedHeadingProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  /** ScrollTrigger start. Later for headings that share a screen with media. */
  start?: string;
  /** The page's own title is an h1; chapter titles are h2. The closing signature is a `p`: it heads nothing. */
  as?: "h1" | "h2" | "p";
};

/**
 * A heading whose lines rise out of their own baselines once, on scroll.
 * The split is undone afterwards so the text is plain DOM again.
 */
export function MaskedHeading({
  children,
  className,
  id,
  start = "top 80%",
  as: Tag = "h2",
}: MaskedHeadingProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(query.motion, () => {
        let split: SplitText | null = null;
        let alive = true;

        document.fonts.ready.then(() => {
          if (!alive) return;
          split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) => {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 118,
                stagger: { each: 0.11, ease: "touch" },
                scrollTrigger: { trigger: el, start, once: true },
                onComplete: () => self.revert(),
              });
            },
          });
        });

        return () => {
          alive = false;
          split?.revert();
        };
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={`masked ${className ?? ""}`}>
      {children}
    </Tag>
  );
}
