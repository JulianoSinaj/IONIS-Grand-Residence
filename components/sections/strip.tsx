"use client";

/**
 * Adapted from Magic UI "Scroll Based Velocity". Changes: a steady GSAP loop
 * that always plays; set in the display face; written once, the repeats are
 * painted by CSS.
 */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";

const FACTS = ["29 Stories", "Vlora Marina", "Private Waterfront", "Branded Residences"];
const COPIES = [0, 1, 2, 3];

export function Strip() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(query.motion, () => {
        // One copy is a quarter of the track, so travelling 25% and starting
        // over is seamless. It runs on its own clock, not the scroll.
        gsap.fromTo(
          ".strip-track",
          { xPercent: 0 },
          { xPercent: -25, ease: "none", duration: 9, repeat: -1 },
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
