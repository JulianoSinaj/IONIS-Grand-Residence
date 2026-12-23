"use client";

import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { RenderNote } from "@/components/ui/render-note";
import { fill, Title } from "@/lib/copy/words";
import { gsap, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";
import type { MomentId } from "./moments";

type FrameProps = {
  file: string;
  alt: string;
  /** The near frame stands before or beside the far one, and opens later. */
  near?: boolean;
  /** Lies over the far frame, so it travels faster than the page. */
  drifts?: boolean;
  /** Holds still on the screen while its chapter scrolls past it. */
  held?: boolean;
  position?: string;
  sizes: string;
};

function Frame({ file, alt, near = false, drifts = false, held = false, position, sizes }: FrameProps) {
  return (
    <figure
      className={near ? "day-frame day-near" : "day-frame day-far"}
      data-drifts={drifts || undefined}
      data-held={held || undefined}
    >
      <div className="day-window">
        <div className="day-plane">
          <Image
            src={`/images/renders/${file}`}
            alt={alt}
            fill
            quality={92}
            sizes={sizes}
            style={{ objectPosition: position }}
          />
        </div>
        {/* A near frame may cover the foot of the far one; the held one has words at its head. */}
        <RenderNote top={!held} />
      </div>
    </figure>
  );
}

type MomentProps = {
  id: MomentId;
  tone: "light" | "dark";
  /** One or two frames, placed by the moment's own layout. */
  pictures: ReactNode;
};

function Moment({ id, tone, pictures }: MomentProps) {
  const copy = useCopy("day");
  const { label, title, text } = copy[id];
  return (
    <section
      id={id}
      className={`day-moment day-${id}`}
      data-chapter
      data-tone={tone}
      aria-labelledby={`${id}-title`}
    >
      <div className="day-copy">
        <p className="day-hour">{label}</p>
        <MaskedHeading id={`${id}-title`} className="day-title" start="top 85%">
          <Title of={title} />
        </MaskedHeading>
        <div className="day-text">
          {text.map((paragraph) => (
            <p key={paragraph}>
              {fill(paragraph, { levels: <span className="whitespace-nowrap">{copy.levels}</span> })}
            </p>
          ))}
        </div>
      </div>
      {pictures}
    </section>
  );
}

/** The building told as one day, from the arrival to the pool after dark. */
export function Day() {
  const ref = useRef<HTMLDivElement>(null);
  const copy = useCopy("day");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(query.motion, () => {
        for (const frame of gsap.utils.toArray<HTMLElement>(".day-frame:not([data-held])", ref.current)) {
          const near = frame.classList.contains("day-near");
          gsap
            .timeline({
              delay: near ? 0.18 : 0,
              scrollTrigger: { trigger: frame.parentElement, start: "top 72%", once: true },
            })
            .fromTo(
              frame.querySelector(".day-window"),
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.45, clearProps: "clipPath" },
              0,
            )
            .from(frame.querySelector("img"), { scale: 1.12, duration: 1.8, clearProps: "transform" }, 0);

          if (frame.dataset.drifts) {
            gsap.fromTo(
              frame,
              { y: 36 },
              {
                y: -36,
                ease: "none",
                scrollTrigger: { trigger: frame.parentElement, start: "top bottom", end: "bottom top", scrub },
              },
            );
          }
        }
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="day">
      <Moment
        id="arrival"
        tone="light"
        pictures={
          <>
            <Frame
              file="parking.webp"
              alt={copy.arrival.far}
              position="50% 62%"
              sizes="(min-width: 64rem) 54vw, 100vw"
            />
            <Frame
              file="lifts.webp"
              near
              drifts
              alt={copy.arrival.near}
              position="50% 72%"
              sizes="(min-width: 64rem) 21vw, 58vw"
            />
          </>
        }
      />

      <Moment
        id="morning"
        tone="light"
        pictures={
          <>
            <Frame
              file="gym.webp"
              alt={copy.morning.far}
              position="60% 60%"
              sizes="(min-width: 64rem) 38vw, 100vw"
            />
            <Frame
              file="yacht-deck.webp"
              near
              alt={copy.morning.near}
              position="50% 52%"
              sizes="(min-width: 64rem) 56vw, 84vw"
            />
          </>
        }
      />

      <Moment
        id="noon"
        tone="light"
        pictures={
          <>
            <Frame
              file="restaurant.webp"
              alt={copy.noon.far}
              position="20% 70%"
              sizes="(min-width: 64rem) 28vw, 50vw"
            />
            <Frame
              file="roof-lounge.webp"
              near
              alt={copy.noon.near}
              position="30% 100%"
              sizes="(min-width: 64rem) 28vw, 50vw"
            />
          </>
        }
      />

      <Moment
        id="afternoon"
        tone="dark"
        pictures={
          <Frame
            file="spa.webp"
            held
            alt={copy.afternoon.far}
            position="100% 76%"
            sizes="(min-width: 64rem) max(64vw, 75vh), max(100vw, 75vh)"
          />
        }
      />

      <Moment
        id="evening"
        tone="dark"
        pictures={
          <>
            <Frame
              file="pool-champagne.webp"
              alt={copy.evening.far}
              position="50% 62%"
              sizes="(min-width: 64rem) 60vw, 100vw"
            />
            <Frame
              file="pool-night-water.webp"
              near
              drifts
              alt={copy.evening.near}
              position="50% 62%"
              sizes="(min-width: 64rem) 20vw, 58vw"
            />
          </>
        }
      />
    </div>
  );
}
