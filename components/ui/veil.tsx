"use client";

import { useRef } from "react";
import { Monogram } from "@/components/ui/monogram";
import { gsap, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";
import { opening } from "@/lib/opening";
import { holdScroll } from "@/lib/scroll";

/**
 * The opening: the mark settles into place, a gold light-line rises, the curtain parts from
 * it, and the line settles into the hero's scroll beam.
 * The entrance is CSS, so it starts with the first paint and not with the scripts;
 * whatever time they take to arrive is time the curtain does not add.
 * CSS removes it after 6s if scripts never run, and never shows it under
 * reduced motion.
 */

/** Seconds of the entrance before the curtain parts. */
const DRAWN = 1.18;

/** Type arrives with the curtain still closed, unless it takes too long. */
const lettered = () =>
  Promise.race([document.fonts.ready, new Promise((done) => setTimeout(done, 900))]);

export function Veil() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const veil = ref.current;
      if (!veil) return;
      const mm = gsap.matchMedia();

      mm.add({ motion: query.motion, reduced: query.reduced }, (context) => {
        if (context.conditions?.reduced) {
          opening.signal();
          return;
        }
        if (opening.late()) {
          gsap.set(veil, { display: "none" });
          opening.signal();
          return;
        }

        const release = holdScroll();
        const at = gsap.utils.selector(veil);
        const line = at(".veil-line");
        let alive = true;

        lettered().then(
          context.add("part", () => {
            if (!alive) return;
            const drawn = Number(line[0]?.getAnimations()[0]?.currentTime ?? 0) / 1000;
            gsap
              .timeline({
                delay: Math.max(0, DRAWN - drawn),
                defaults: { ease: "curtainLift", duration: 1.05 },
              })
              .set(veil, { animation: "none" })
              .set(line, { animation: "none", scaleY: 1, transformOrigin: "50% 100%" })
              .call(() => opening.signal())
              .to(at(".veil-mark"), { opacity: 0, duration: 0.2, ease: "touch" }, 0)
              .to(at(".veil-left"), { clipPath: "inset(0% 100% 0% 0%)" }, 0)
              .to(at(".veil-right"), { clipPath: "inset(0% 0% 0% 100%)" }, 0)
              .to(line, { scaleY: () => 88 / window.innerHeight }, 0.08)
              .call(release, undefined, 0.42)
              .set(veil, { display: "none" });
          }) as () => void,
        );

        return () => {
          alive = false;
          release();
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="veil" aria-hidden="true">
      <div className="veil-half veil-left" />
      <div className="veil-half veil-right" />
      <div className="veil-line" />
      <div className="veil-mark">
        <Monogram className="h-full w-full" />
      </div>
    </div>
  );
}
