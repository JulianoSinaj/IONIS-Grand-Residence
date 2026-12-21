"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { MaskedHeading } from "@/components/ui/masked-heading";

export type GalleryShot = { name: string; place: string; alt: string };

type GalleryProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  tone: "light" | "dark";
  shots: readonly (GalleryShot & { file: string })[];
};

/** A row of renders the visitor pulls sideways: native scroll, snap, two arrows. */
export function Gallery({ id, eyebrow, title, tone, shots }: GalleryProps) {
  const rail = useRef<HTMLUListElement>(null);

  const step = (direction: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: still ? "auto" : "smooth" });
  };

  return (
    <section id={id} className="gallery" data-chapter data-tone={tone} aria-labelledby={`${id}-title`}>
      <header className="gallery-head">
        <div>
          <p className="gallery-eyebrow">{eyebrow}</p>
          <MaskedHeading id={`${id}-title`} className="gallery-title" start="top 85%">
            {title}
          </MaskedHeading>
        </div>
        <div className="gallery-arrows">
          <button type="button" onClick={() => step(-1)} aria-label="Previous view">
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next view">
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </header>
      <ul ref={rail} className="gallery-rail" tabIndex={0} aria-label={eyebrow} data-lenis-prevent-horizontal>
        {shots.map((shot) => (
          <li key={shot.file}>
            <figure>
              <div className="gallery-frame">
                <Image
                  src={`/images/renders/${shot.file}.webp`}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 64rem) 34vw, 80vw"
                  quality={92}
                />
              </div>
              <figcaption>
                <span className="gallery-name">{shot.name}</span>
                <span className="gallery-place">{shot.place}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
