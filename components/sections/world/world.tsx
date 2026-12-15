"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { LightDial } from "@/components/sections/world/light-dial";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { TONE_EVENT } from "@/components/ui/site-nav";
import { useLight } from "@/hooks/use-light";
import { useMedia } from "@/hooks/use-media";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";

/** The part of a 1170 × 1560 source that may be shown, in its own pixels. */
type Window = { x: number; y: number; w: number; h: number };
type Shot = { src: string; alt: string; window: Window };

const SCENES: { id: string; name: string; sizes: string; day: Shot; night: Shot }[] = [
  {
    id: "pool",
    name: "Pool terrace",
    sizes: "(min-width: 64rem) 82vw, 190vw",
    day: {
      src: "/images/pool-day.webp",
      alt: "The pool terrace of The Ionis Grand in sunlight: curtained cabanas and a bar between the white tower and Vlora Marina",
      window: { x: 150, y: 540, w: 888, h: 955 },
    },
    night: {
      src: "/images/pool-night.webp",
      alt: "The same terrace after dark: guests in a lit cabana beside the glowing pool, yachts behind",
      window: { x: 160, y: 330, w: 1000, h: 1075 },
    },
  },
  {
    id: "promenade",
    name: "Promenade",
    sizes: "(min-width: 64rem) 66vw, 160vw",
    day: {
      src: "/images/promenade-day.webp",
      alt: "The Vlora waterfront promenade at midday, curving between pines and a pale beach",
      window: { x: 290, y: 200, w: 860, h: 1290 },
    },
    night: {
      src: "/images/promenade-night.webp",
      alt: "The Vlora waterfront promenade at night under a crescent moon, its path lit from the lamps",
      window: { x: 290, y: 200, w: 860, h: 1290 },
    },
  },
];

type PlateProps = { shot: Shot; sizes: string; loading: "lazy" | "eager" };

function Plate({ shot, sizes, loading }: PlateProps) {
  const { x, y, w, h } = shot.window;
  return (
    <div className="plate" style={{ "--x": x, "--y": y, "--w": w, "--h": h } as CSSProperties}>
      <div className="plate-drift">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={1170}
          height={1560}
          quality={85}
          sizes={sizes}
          loading={loading}
        />
      </div>
    </div>
  );
}

const Words = () => (
  <>
    {"The same shore, "}
    <br />
    <em>twelve hours apart</em>
  </>
);

/** Chapter 4. One dial turns the light on the ground, the words and both views. */
export function World() {
  const ref = useRef<HTMLElement>(null);
  const dial = useRef<HTMLButtonElement>(null);
  const light = useLight(ref, dial);
  const { night, realign } = light;
  const desktop = useMedia(query.desktop);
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

      <div className="world-head">
        <MaskedHeading id="shore-title" className="world-title">
          <Words />
        </MaskedHeading>
        <p className="world-title world-title-night" data-night aria-hidden="true">
          <Words />
        </p>
      </div>

      <div
        className="world-track"
        role="group"
        aria-label="Two views of the shore"
        tabIndex={desktop ? undefined : 0}
        onScroll={realign}
      >
        {SCENES.map(({ id, name, sizes, day, night: dark }) => (
          <figure key={id} className="world-scene" data-scene={id}>
            <div className="world-frame">
              <div aria-hidden={night}>
                <Plate shot={day} sizes={sizes} loading={loading} />
              </div>
              <div data-night aria-hidden={!night}>
                <Plate shot={dark} sizes={sizes} loading={loading} />
              </div>
            </div>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>

      <p className="world-copy text-lead">
        White stone and open water by day. After dark the terrace lights come on, and the marina
        answers.
      </p>

      <LightDial ref={dial} light={light} />
    </section>
  );
}
