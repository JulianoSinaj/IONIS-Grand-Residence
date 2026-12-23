"use client";

import { useRef } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { InclusionMark } from "@/components/ui/inclusion-mark";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { Title } from "@/lib/copy/words";
import { gsap, useGSAP } from "@/lib/gsap";
import { INCLUSIONS } from "@/lib/inclusions";
import { query } from "@/lib/motion";

/** What comes with a home, each item a small elevation beside one sentence. */
export function Inclusions() {
  const ref = useRef<HTMLElement>(null);
  const copy = useCopy("inclusions");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(query.motion, () => {
        // Each drawing is built from the ground up, like the tower in the deck.
        for (const mark of gsap.utils.toArray<SVGElement>(".inclusion-mark", ref.current)) {
          gsap.fromTo(
            mark,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              clearProps: "clipPath",
              scrollTrigger: { trigger: mark.parentElement, start: "top 88%", once: true },
            },
          );
        }
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="included"
      className="inclusions"
      data-chapter
      data-tone="light"
      aria-labelledby="included-title"
    >
      <MaskedHeading id="included-title" className="inclusions-title" start="top 85%">
        <Title of={copy.title} />
      </MaskedHeading>

      <ul className="inclusions-list">
        {INCLUSIONS.map((mark) => (
          <li key={mark}>
            <InclusionMark name={mark} />
            <p>{copy.items[mark]}</p>
          </li>
        ))}
      </ul>

      <div className="inclusions-foot">
        <p>{copy.foot}</p>
      </div>
    </section>
  );
}
