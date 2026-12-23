"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { LightClock, LightSwitch } from "@/components/sections/world/light-switch";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { RenderNote } from "@/components/ui/render-note";
import { TONE_EVENT } from "@/components/ui/site-nav";
import { useLight } from "@/hooks/use-light";
import { Title } from "@/lib/copy/words";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";

/** The part of a 1086 × 1448 source that may be shown, in its own pixels. */
type Window = { x: number; y: number; w: number; h: number };
type Shot = { src: string; window: Window };

/** Named in `lib/copy`, under `world`. */
const SCENES: {
  id: "pool" | "promenade";
  sizes: string;
  day: Shot;
  night: Shot;
}[] = [
  {
    id: "pool",
    sizes: "(min-width: 64rem) 72vw, 130vw",
    day: {
      src: "/images/renders/infinity-pool.webp",
      window: { x: 0, y: 120, w: 1086, h: 705 },
    },
    night: {
      src: "/images/renders/pool-night.webp",
      window: { x: 0, y: 176, w: 1086, h: 705 },
    },
  },
  {
    id: "promenade",
    sizes: "(min-width: 64rem) 36vw, 90vw",
    day: {
      src: "/images/renders/promenade-day.webp",
      window: { x: 56, y: 149, w: 975, h: 1244 },
    },
    night: {
      src: "/images/renders/promenade-night.webp",
      window: { x: 56, y: 149, w: 975, h: 1244 },
    },
  },
];

type PlateProps = { shot: Shot; alt: string; sizes: string; loading: "lazy" | "eager" };

function Plate({ shot, alt, sizes, loading }: PlateProps) {
  const { x, y, w, h } = shot.window;
  return (
    <div className="plate" style={{ "--x": x, "--y": y, "--w": w, "--h": h } as CSSProperties}>
      <div className="plate-drift">
        <Image
          src={shot.src}
          alt={alt}
          width={1086}
          height={1448}
          quality={92}
          sizes={sizes}
          loading={loading}
        />
      </div>
    </div>
  );
}

/** Chapter 4. One switch turns the light on the ground, the words and both views. */
export function World() {
  const ref = useRef<HTMLElement>(null);
  const light = useLight(ref);
  const copy = useCopy("world");
  const { night } = light;
  const [near, setNear] = useState(false);
  const loading = near ? "eager" : "lazy";

  /* The bar above takes its tone from this chapter, so it is told of a change. */
  useEffect(() => {
    window.dispatchEvent(new Event(TONE_EVENT));
  }, [night]);

  useGSAP(
    () => {
      const at = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();
      /* Browsers skip a clipped picture, so night is fetched before it is asked for. */
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 180%",
        once: true,
        onEnter: () => setNear(true),
      });
      /* The pictures move inside still frames, so the edge of night stays whole. */
      mm.add(`${query.desktop} and ${query.motion}`, () => {
        for (const [frame, by] of [["pool", 3], ["promenade", -3]] as const) {
          gsap.fromTo(
            at(`[data-scene="${frame}"] .plate-drift`),
            { yPercent: -by },
            {
              yPercent: by,
              ease: "none",
              scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub },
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
      id="shore"
      className="world"
      data-chapter
      data-tone={night ? "dark" : "light"}
      aria-labelledby="shore-title"
    >
      <div className="world-night" data-night aria-hidden="true" />

      <header className="world-head">
        <div className="world-heading">
          <p className="world-eyebrow" data-ink="day">
            {copy.eyebrow}
          </p>
          <div className="world-titles">
            <MaskedHeading id="shore-title" className="world-title">
              <Title of={copy.title} broken />
            </MaskedHeading>
            <p className="world-title world-title-night" data-night aria-hidden="true">
              <Title of={copy.title} broken />
            </p>
          </div>
        </div>

        <div className="world-side" data-ink="day">
          <p className="world-copy">{copy.copy}</p>
          <LightSwitch light={light} />
        </div>
      </header>

      <div className="world-stage" role="group" aria-label={copy.views}>
        {SCENES.map(({ id, sizes, day, night: dark }) => (
          <figure key={id} className="world-scene" data-scene={id}>
            <div className="world-frame">
              <div aria-hidden={night}>
                <Plate shot={day} alt={copy[id].day} sizes={sizes} loading={loading} />
              </div>
              <div data-night aria-hidden={!night}>
                <Plate shot={dark} alt={copy[id].night} sizes={sizes} loading={loading} />
              </div>
              {id === "pool" && (
                <p className="world-clock" aria-hidden="true">
                  <LightClock light={light} />
                  <span className="world-clock-place">{copy.city}</span>
                </p>
              )}
              <RenderNote />
            </div>
            <figcaption data-ink="day">
              <span className="world-name">{copy[id].name}</span>
              <span className="world-place">{copy[id].place}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
