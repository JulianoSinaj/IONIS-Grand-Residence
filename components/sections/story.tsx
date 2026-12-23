"use client";

import Image from "next/image";
import { useRef } from "react";
import { useCopy, useLang } from "@/components/copy/copy-provider";
import { Strip } from "@/components/sections/strip";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { RenderNote } from "@/components/ui/render-note";
import { horizonOf, LEVELS, OPENING_LEVEL } from "@/lib/building";
import { figure, fill, say, Title } from "@/lib/copy/words";
import { gsap, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const lang = useLang();
  const copy = useCopy("story");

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

          /* The picture drifts a little slower than the page. */
          gsap.to(at(".story-photo .crop-drift"), {
            yPercent: -7,
            ease: "none",
            scrollTrigger: { trigger: at(".story-photo"), start: "top bottom", end: "bottom top", scrub },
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
          <Title of={copy.title} broken />
        </MaskedHeading>

        <figure className="story-photo">
          <div className="crop" data-opens="0">
            <div className="crop-drift">
              <div className="crop-plane">
                <Image
                  src="/images/renders/tower-family.webp"
                  alt={copy.alt}
                  width={1086}
                  height={1448}
                  quality={92}
                  sizes="(min-width: 64rem) 52vw, 130vw"
                />
              </div>
            </div>
            <RenderNote />
          </div>
        </figure>

        <div className="story-copy">
          <p className="text-lead">
            {fill(copy.lead, { floors: <span className="whitespace-nowrap">{copy.floors}</span> })}
          </p>
          <p>{copy.ground}</p>
          <p>
            {say(copy.height, {
              level: OPENING_LEVEL,
              near: figure(lang, horizonOf(OPENING_LEVEL)),
              far: figure(lang, horizonOf(LEVELS)),
            })}
          </p>
        </div>
      </div>

      <Strip />
    </section>
  );
}
