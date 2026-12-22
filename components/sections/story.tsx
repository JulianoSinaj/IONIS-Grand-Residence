"use client";

import Image from "next/image";
import { useRef } from "react";
import { Strip } from "@/components/sections/strip";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { horizonOf, LEVELS, OPENING_LEVEL } from "@/lib/building";
import { gsap, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";

export function Story() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const at = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();

      mm.add(
        { motion: query.motion },
        (context) => {
          if (!context.conditions?.motion) return;

          /* Each frame opens upward while its picture settles back. */
          for (const frame of gsap.utils.toArray<HTMLElement>(at("[data-opens]"))) {
            gsap
              .timeline({
                defaults: { duration: 1.45, ease: "architecturalReveal" },
                scrollTrigger: { trigger: frame, start: "top 78%", once: true },
              })
              .fromTo(
                frame,
                { clipPath: "inset(100% 0% 0% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" },
                Number(frame.dataset.opens),
              )
              .from(
                frame.querySelector(".crop-plane"),
                { scale: 1.16, duration: 1.8 },
                Number(frame.dataset.opens),
              );
          }

          /* The lobby drifts a little slower than the page. */
          gsap.to(at(".story-lobby .crop-drift"), {
            yPercent: -7,
            ease: "none",
            scrollTrigger: { trigger: at(".story-lobby"), start: "top bottom", end: "bottom top", scrub },
          });
        },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="story" className="story" data-chapter data-tone="light" aria-labelledby="story-title">
      <div className="story-grid">
        <MaskedHeading id="story-title" className="story-title">
          {"Every floor "}
          <br />
          <em>is a horizon</em>
        </MaskedHeading>

        <figure className="story-lobby">
          <div className="crop" data-opens="0">
            <div className="crop-drift">
              <div className="crop-plane">
                <Image
                  src="/images/renders/lobby.webp"
                  alt="The lobby of The Ionis Grand: a walnut wall with the house mark, grey marble columns and guests arriving at the desk"
                  width={1086}
                  height={1448}
                  quality={92}
                  sizes="(min-width: 64rem) 52vw, 130vw"
                />
              </div>
            </div>
          </div>
        </figure>

        <div className="story-copy">
          <p className="text-lead">
            However high you stand, the sea meets the sky exactly at eye level.{" "}
            <span className="whitespace-nowrap">Twenty-nine</span> floors of white terraces are
            drawn around that line.
          </p>
          <p>
            At the ground it begins with a water garden, a brass plate, and a lobby in walnut and
            grey marble. Above it come the hotel suites, then the private residences, and the sky
            penthouses on the top two levels.
          </p>
          <p>
            The higher the floor, the further the line moves out. From level {OPENING_LEVEL} the
            horizon is {horizonOf(OPENING_LEVEL).toFixed(1)} km away, and from the penthouses{" "}
            {horizonOf(LEVELS).toFixed(1)} km. Closer in, Vlora Marina and the promenade begin
            right beside the tower.
          </p>
        </div>
      </div>

      <Strip />
    </section>
  );
}
