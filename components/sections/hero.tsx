"use client";

import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { HeroFilm } from "@/components/sections/hero-film";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";
import { opening } from "@/lib/opening";

type HeroPhoto = { src: string; alt: string; position?: string };

type HeroProps = {
  /** Anchor id; the home page's is `top`. */
  id?: string;
  /** A landing page's own photograph. Without one, the hero plays the home film. */
  photo?: HeroPhoto;
  /** Moves over the photograph, in the same frame. */
  film?: ReactNode;
  /** Small caption over the title. Landing pages use it, the home page does not. */
  eyebrow?: string;
  /** The page's h1 text; set an `em` for the italic half. */
  title?: ReactNode;
  /** Accessible prefix read before the title. */
  titlePrefix?: string;
};

const HOME_POSTER: HeroPhoto = {
  src: "/images/renders/pool-day.webp",
  alt: "The white terraces of The Ionis Grand above its pool deck, with Vlora Marina and the Ionian Sea beyond",
};

/**
 * The opening every page shares: picture, dusk wash and one line of type. The
 * home page plays its film; each landing page rests on one photograph, which
 * may move.
 */
export function Hero({
  id = "top",
  photo,
  film,
  eyebrow,
  title = (
    <>
      {"Sculpted by "}
      <em>Light &amp; Sea</em>
    </>
  ),
  titlePrefix = "The Ionis Grand: ",
}: HeroProps = {}) {
  const picture = photo ?? HOME_POSTER;
  const ref = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const hero = ref.current;
      const title = titleRef.current;
      if (!hero || !title) return;
      const at = gsap.utils.selector(hero);
      const mm = gsap.matchMedia();

      mm.add(query.motion, () => {
        /* Entrance, held until the curtain parts. Nothing replays once seen. */
        const seen = opening.parted || opening.late();
        gsap.set(at(".hero-intro"), { scale: seen ? 1 : 1.12 });
        let split: SplitText | null = null;
        let offPart = () => {};
        let alive = true;

        /* Painted under the closed curtain from the start. If that is already
           open, the words are being read and stay where they are. */
        document.fonts.ready.then(() => {
          if (!alive || opening.parted || opening.late()) return;
          split = SplitText.create(title, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            aria: "none", // whole lines read as they are
            onSplit: (self) => {
              const rise = gsap.from(self.lines, {
                yPercent: 122,
                duration: 1.15,
                stagger: 0.12,
                delay: 0.3,
                paused: true,
                onComplete: () => self.revert(),
              });
              offPart();
              offPart = opening.onPart(() => rise.play());
              return rise;
            },
          });
        });

        const offFilm = opening.onPart(() => {
          if (seen) return;
          gsap.to(at(".hero-intro"), { scale: 1, duration: 1.6, ease: "architecturalReveal" });
        });

        return () => {
          alive = false;
          offPart();
          offFilm();
          split?.revert();
        };
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id={id}
      className="hero"
      data-chapter
      data-tone="dark"
      aria-labelledby={`${id}-title`}
    >
      <div className="hero-depth">
        <div className="hero-intro">
          <div className="hero-frame" data-still={photo ? "" : undefined}>
            <Image
              src={picture.src}
              alt={picture.alt}
              fill
              preload
              fetchPriority="high"
              loading="eager"
              quality={92}
              sizes="(max-width: 40rem) and (orientation: portrait) 165vw, 100vw"
              className="hero-poster"
              style={picture.position ? { objectPosition: picture.position } : undefined}
            />
            {photo ? film : <HeroFilm />}
          </div>
        </div>
      </div>
      <div className="hero-light" aria-hidden="true" />
      <div className="hero-dusk" aria-hidden="true" />

      <div className="hero-copy">
        {eyebrow ? <p className="hero-eyebrow data">{eyebrow}</p> : null}
        <h1 id={`${id}-title`} className="hero-title">
          <span className="sr-only">{titlePrefix}</span>
          <span ref={titleRef} className="block">
            {title}
          </span>
        </h1>
      </div>

    </section>
  );
}
