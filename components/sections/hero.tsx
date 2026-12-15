"use client";

import Image from "next/image";
import { useRef } from "react";
import { HeroFilm } from "@/components/sections/hero-film";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { query, scrub } from "@/lib/motion";
import { opening } from "@/lib/opening";

export function Hero() {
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
          if (seen) {
            gsap.set(at(".hero-support"), { autoAlpha: 1 });
            return;
          }
          gsap.to(at(".hero-intro"), { scale: 1, duration: 1.6, ease: "architecturalReveal" });
          gsap.fromTo(
            at(".hero-support"),
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.8, delay: 0.75, ease: "touch" },
          );
        });

        /* Departure: the film sinks and grows while the words leave first. */
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub },
          })
          .to(at(".hero-depth"), { yPercent: 12, scale: 1.08 }, 0)
          .to(at(".hero-copy"), { yPercent: -34 }, 0)
          .to(at(".hero-dusk"), { opacity: 1 }, 0);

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
      id="top"
      className="hero"
      data-chapter
      data-tone="dark"
      aria-labelledby="hero-title"
    >
      <HeroFilm>
        <Image
          src="/images/pool-day.webp"
          alt="The white terraces of The Ionis Grand above its pool deck, with Vlora Marina and the Ionian Sea beyond"
          fill
          preload
          fetchPriority="high"
          loading="eager"
          quality={85}
          sizes="(max-width: 40rem) and (orientation: portrait) 165vw, 100vw"
          className="hero-poster"
        />
      </HeroFilm>
      <div className="hero-light" aria-hidden="true" />
      <div className="hero-dusk" aria-hidden="true" />

      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title">
          <span className="sr-only">The Ionis Grand: </span>
          <span ref={titleRef} className="block">
            {"Sculpted by "}
            <br />
            <em>Light &amp; Sea</em>
          </span>
        </h1>
        <p className="hero-support enter">
          A 28-story residence and hotel on the Vlora waterfront.
        </p>
      </div>

      <span className="scroll-beam" aria-hidden="true" />
    </section>
  );
}
