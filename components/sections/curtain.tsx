"use client";

import { useRef } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { gsap, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";

/** The last screen: a still sheet like every other chapter, and the foot of every page. */
export function Curtain() {
  const ref = useRef<HTMLElement>(null);
  const { place } = useCopy("shell");

  useGSAP(
    () => {
      const at = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();
      mm.add(query.motion, () => {
        gsap.from(at(".curtain-horizon"), {
          scaleX: 0,
          duration: 1.6,
          ease: "architecturalReveal",
          scrollTrigger: { trigger: ref.current, start: "top 45%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="access"
      className="curtain"
      data-chapter
      data-tone="light"
    >
      <div className="curtain-stage">
        <MaskedHeading as="p" className="curtain-title" start="top 88%">
          The Ionis Grand
        </MaskedHeading>
        <span className="curtain-horizon" aria-hidden="true" />
        <p className="curtain-place">{place}</p>
      </div>
    </section>
  );
}
