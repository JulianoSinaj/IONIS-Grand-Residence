"use client";

/**
 * Adapted from Magic UI "Scroll Based Velocity". Changes: no idle loop, so it
 * rests when the page rests; travel is scrubbed by GSAP instead of a per-frame
 * spring; set in the display face; written once, the repeats are painted by CSS.
 */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";

const FACTS = ["28 Stories", "Vlora Marina", "Private Waterfront", "Branded Residences"];
const COPIES = [0, 1, 2, 3];

export function Strip() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(query.motion, () => {
        gsap.fromTo(
          ".strip-track",
          { xPercent: -4 },
          {
            xPercent: -34,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="strip">
      <div className="strip-track">
        {COPIES.map((copy) => (
          <ul key={copy} className="strip-run" aria-hidden={copy > 0 || undefined}>
            {FACTS.map((fact) =>
              copy === 0 ? <li key={fact}>{fact}</li> : <li key={fact} data-repeat={fact} />,
            )}
          </ul>
        ))}
      </div>
    </div>
  );
}
