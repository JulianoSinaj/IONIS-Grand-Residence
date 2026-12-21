"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { LightClock, LightSwitch } from "@/components/sections/world/light-switch";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { TONE_EVENT } from "@/components/ui/site-nav";
import { useLight } from "@/hooks/use-light";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";

/** The part of a 1086 × 1448 source that may be shown, in its own pixels. */
type Window = { x: number; y: number; w: number; h: number };
type Shot = { src: string; alt: string; window: Window };

const SCENES: {
  id: string;
  name: string;
  place: string;
  sizes: string;
  day: Shot;
  night: Shot;
}[] = [
  {
    id: "pool",
    name: "Pool & marina",
    place: "Level 02 terrace",
    sizes: "(min-width: 64rem) 72vw, 130vw",
    day: {
      src: "/images/renders/infinity-pool.webp",
      alt: "The infinity pool of The Ionis Grand in daylight: a swimmer at the glass edge, a curtained cabana and the open Ionian Sea",
      window: { x: 0, y: 120, w: 1086, h: 705 },
    },
    night: {
      src: "/images/renders/pool-night.webp",
      alt: "The same terrace after dark: guests in a lit cabana beside the glowing pool, yachts behind",
      window: { x: 0, y: 176, w: 1086, h: 705 },
    },
  },
  {
    id: "promenade",
    name: "Promenade",
    place: "Vlora waterfront",
    sizes: "(min-width: 64rem) 36vw, 90vw",
    day: {
      src: "/images/renders/promenade-day.webp",
      alt: "The Vlora waterfront promenade at midday, curving between pines and a pale beach",
      window: { x: 56, y: 149, w: 975, h: 1244 },
    },
    night: {
      src: "/images/renders/promenade-night.webp",
      alt: "The Vlora waterfront promenade at night under a crescent moon, its path lit from the lamps",
      window: { x: 56, y: 149, w: 975, h: 1244 },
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

const Words = () => (
  <>
    {"The same shore, "}
    <br />
    <em>twelve hours apart.</em>
  </>
);

/** Chapter 4. One switch turns the light on the ground, the words and both views. */
export function World() {
  const ref = useRef<HTMLElement>(null);
  const light = useLight(ref);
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
            Day &amp; night · Vlora Marina
          </p>
          <div className="world-titles">
            <MaskedHeading id="shore-title" className="world-title">
              <Words />
            </MaskedHeading>
            <p className="world-title world-title-night" data-night aria-hidden="true">
              <Words />
            </p>
          </div>
        </div>

        <div className="world-side" data-ink="day">
          <p className="world-copy">
            White stone and open water by day. After dark the terrace lights come on, and
            the marina answers.
          </p>
          <LightSwitch light={light} />
        </div>
      </header>

      <div className="world-stage" role="group" aria-label="Two views of the shore">
        {SCENES.map(({ id, name, place, sizes, day, night: dark }) => (
          <figure key={id} className="world-scene" data-scene={id}>
            <div className="world-frame">
              <div aria-hidden={night}>
                <Plate shot={day} sizes={sizes} loading={loading} />
              </div>
              <div data-night aria-hidden={!night}>
                <Plate shot={dark} sizes={sizes} loading={loading} />
              </div>
              {id === "pool" && (
                <p className="world-clock" aria-hidden="true">
                  <LightClock light={light} />
                  <span className="world-clock-place">Vlora</span>
                </p>
              )}
            </div>
            <figcaption data-ink="day">
              <span className="world-name">{name}</span>
              <span className="world-place">{place}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
