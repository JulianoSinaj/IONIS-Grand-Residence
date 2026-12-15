"use client";

import Image from "next/image";
import { useRef } from "react";
import { Strip } from "@/components/sections/strip";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { gsap, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";

export function Story() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const at = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();

      mm.add(
        { motion: query.motion, desktop: `${query.desktop} and ${query.motion}` },
        (context) => {
          if (!context.conditions?.motion) return;
          const desktop = Boolean(context.conditions.desktop);

          /* The word crosses the wall as the page passes it. */
          gsap.fromTo(
            at(".story-watermark span"),
            { xPercent: desktop ? 30 : 14 },
            {
              xPercent: desktop ? -48 : -46,
              ease: "none",
              scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub },
            },
          );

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

          /* Depth: the lobby is far, the bench is near. */
          gsap.to(at(".story-lobby .crop-drift"), {
            yPercent: -7,
            ease: "none",
            scrollTrigger: { trigger: at(".story-lobby"), start: "top bottom", end: "bottom top", scrub },
          });
          gsap.fromTo(
            at(".story-entrance"),
            { y: () => window.innerHeight * (desktop ? 0.2 : 0.05) },
            {
              y: () => window.innerHeight * (desktop ? -0.24 : -0.05),
              ease: "none",
              scrollTrigger: {
                trigger: at(".story-lobby"),
                start: "center bottom",
                end: "bottom top",
                scrub,
                invalidateOnRefresh: true,
              },
            },
          );
          gsap.fromTo(
            at(".story-entrance .crop-drift"),
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: "none",
              scrollTrigger: {
                trigger: at(".story-lobby"),
                start: "center bottom",
                end: "bottom top",
                scrub,
              },
            },
          );
        },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="story" className="story" data-chapter data-tone="light" aria-labelledby="story-title">
      <div className="story-watermark" aria-hidden="true">
        <span>IONIS</span>
      </div>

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
                  src="/images/lobby.webp"
                  alt="The Grand Lobby of The Ionis Grand: a ring chandelier over a marble and walnut reception desk, with the house mark on a slatted walnut wall"
                  width={1170}
                  height={1560}
                  quality={85}
                  sizes="(min-width: 64rem) 73vw, 128vw"
                />
              </div>
            </div>
          </div>
        </figure>

        <figure className="story-entrance">
          <div className="crop" data-opens="0.1">
            <div className="crop-drift">
              <div className="crop-plane">
                <Image
                  src="/images/entrance.webp"
                  alt="A curved travertine bench at the entrance, set with a brass plate engraved The Ionis Grand"
                  width={1170}
                  height={1560}
                  quality={85}
                  sizes="(min-width: 64rem) 41vw, 88vw"
                />
              </div>
            </div>
          </div>
        </figure>

        <div className="story-copy">
          <p className="text-lead">
            However high you stand, the sea meets the sky exactly at eye level.{" "}
            <span className="whitespace-nowrap">Twenty-eight</span> floors of white terraces are
            drawn around that line.
          </p>
          <p>
            At the ground it begins with a travertine bench, a brass plate, and a lobby in walnut
            and grey marble.
          </p>
        </div>
      </div>

      <Strip />
    </section>
  );
}
