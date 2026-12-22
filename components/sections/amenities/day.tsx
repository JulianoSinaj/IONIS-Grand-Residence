"use client";

import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { gsap, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";
import { MOMENTS, type MomentId } from "./moments";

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
      </div>
    </figure>
  );
}

type MomentProps = {
  id: MomentId;
  tone: "light" | "dark";
  title: ReactNode;
  /** The words. */
  children: ReactNode;
  /** One or two frames, placed by the moment's own layout. */
  pictures: ReactNode;
};

function Moment({ id, tone, title, children, pictures }: MomentProps) {
  const label = MOMENTS.find((moment) => moment.id === id)?.label;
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
          {title}
        </MaskedHeading>
        <div className="day-text">{children}</div>
      </div>
      {pictures}
    </section>
  );
}

/** The building told as one day, from the arrival to the pool after dark. */
export function Day() {
  const ref = useRef<HTMLDivElement>(null);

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
        title={
          <>
            {"Drive in, "}
            <em>ride up.</em>
          </>
        }
        pictures={
          <>
            <Frame
              file="parking.webp"
              alt="A black saloon on the polished floor of the covered parking, lit by a long line of light"
              position="50% 62%"
              sizes="(min-width: 64rem) 54vw, 100vw"
            />
            <Frame
              file="lifts.webp"
              near
              drifts
              alt="A resident waiting at three steel lifts set in walnut and grey marble"
              position="50% 72%"
              sizes="(min-width: 64rem) 21vw, 58vw"
            />
          </>
        }
      >
        <p>
          Three covered levels sit beneath the tower, <span className="whitespace-nowrap">−1 to −3</span>. The lifts open right there and
          stop at your floor.
        </p>
        <p>
          Guests come in through the lobby, where the reception desk stands against a wall of
          walnut. Security looks after the building day and night, and housekeeping keeps your home
          clean and in good repair.
        </p>
      </Moment>

      <Moment
        id="morning"
        tone="light"
        title={
          <>
            {"Run beside "}
            <em>the water.</em>
          </>
        }
        pictures={
          <>
            <Frame
              file="gym.webp"
              alt="A woman on a treadmill in front of a glass wall over the sea"
              position="60% 60%"
              sizes="(min-width: 64rem) 38vw, 100vw"
            />
            <Frame
              file="yacht-deck.webp"
              near
              alt="The shore and the towers seen from the open deck of a yacht"
              position="50% 52%"
              sizes="(min-width: 64rem) 56vw, 84vw"
            />
          </>
        }
      >
        <p>
          In the fitness room every machine faces a glass wall over the marina. The yachts lie
          just below: step aboard, and the rest of the morning is at sea.
        </p>
      </Moment>

      <Moment
        id="noon"
        tone="light"
        title={
          <>
            {"Lunch, "}
            <em>then the roof.</em>
          </>
        }
        pictures={
          <>
            <Frame
              file="restaurant.webp"
              alt="The dining room, its set tables along tall windows over the sea"
              position="20% 70%"
              sizes="(min-width: 64rem) 28vw, 50vw"
            />
            <Frame
              file="roof-lounge.webp"
              near
              alt="Sofas and marble tables on a planted roof terrace above the city"
              position="30% 100%"
              sizes="(min-width: 64rem) 28vw, 50vw"
            />
          </>
        }
      >
        <p>The restaurant sets its tables along the windows, above the yachts.</p>
        <p>
          Coffee can wait for the roof lounge: deep sofas between planted beds, with the city on
          one side and the bay on the other.
        </p>
      </Moment>

      <Moment
        id="afternoon"
        tone="dark"
        title={
          <>
            {"Four levels down, "}
            <em>still water.</em>
          </>
        }
        pictures={
          <Frame
            file="spa.webp"
            held
            alt="A guest in a white robe resting beside the indoor pool of the spa"
            position="100% 76%"
            sizes="(min-width: 64rem) max(66vw, 75vh), max(100vw, 75vh)"
          />
        }
      >
        <p>
          The spa has level −4 to itself, lined in walnut and marble: an indoor pool, steam rooms,
          massages and treatments.
        </p>
      </Moment>

      <Moment
        id="evening"
        tone="dark"
        title={
          <>
            {"The pool "}
            <em>after dark.</em>
          </>
        }
        pictures={
          <>
            <Frame
              file="pool-champagne.webp"
              alt="Champagne on ice beside a small lamp, in a curtained cabana by the pool"
              position="50% 62%"
              sizes="(min-width: 64rem) 60vw, 100vw"
            />
            <Frame
              file="pool-night-water.webp"
              near
              drifts
              alt="Two guests in evening dress with their feet in the lit water of the pool"
              position="50% 62%"
              sizes="(min-width: 64rem) 20vw, 58vw"
            />
          </>
        }
      >
        <p>
          By day the infinity pool runs level with the sea. At night its water is lit from below,
          and the cabanas draw their curtains towards the lamps of the marina.
        </p>
        <p>The bar pours its drinks in the open air, over the lights of the city.</p>
      </Moment>
    </div>
  );
}
