"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useEffect, useState } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { LocalLink } from "@/components/ui/local-link";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { RenderNote } from "@/components/ui/render-note";
import { duration } from "@/lib/motion";

export type GalleryShot = {
  file: string;
  name: string;
  place: string;
  /** One line beside the card: what the room offers. */
  note: string;
  alt: string;
};

type GalleryProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lead: string;
  tone: "light" | "dark";
  /** Which page edge the picture runs out to on wide screens. */
  side?: "left" | "right";
  shots: readonly GalleryShot[];
  /** The page that tells the whole of it. */
  more?: { href: string; label: string };
};

/** One frame that plays every render in a loop, beside a written list of what it shows. */
export function Gallery({ id, eyebrow, title, lead, tone, side = "right", shots, more }: GalleryProps) {
  const copy = useCopy("gallery");
  const [{ active, past }, setFrame] = useState({ active: 0, past: -1 });
  const [mounted, setMounted] = useState(2);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const [playing, setPlaying] = useState(true);

  const next = (active + 1) % shots.length;
  const nextReady = loaded.has(shots[next].file);

  // The next picture is fetched one turn ahead; the loop never opens onto an empty frame.
  useEffect(() => {
    if (!playing || !nextReady) return;
    const timer = window.setTimeout(() => {
      setFrame({ active: next, past: active });
      setMounted((count) => Math.max(count, next + 2));
    }, duration.shot * 1000);
    return () => window.clearTimeout(timer);
  }, [playing, nextReady, next, active]);

  const shot = shots[active];

  return (
    <section id={id} className="gallery" data-chapter data-tone={tone} data-side={side} aria-labelledby={`${id}-title`}>
      <header className="gallery-head">
        <p className="gallery-eyebrow">{eyebrow}</p>
        <MaskedHeading id={`${id}-title`} className="gallery-title" start="top 85%">
          {title}
        </MaskedHeading>
        <p className="gallery-lead">{lead}</p>
        {more ? (
          <LocalLink href={more.href} className="gallery-more" aria-label={`${more.label}: ${eyebrow}`}>
            {more.label}
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
          </LocalLink>
        ) : null}
      </header>

      <figure className="gallery-card">
        <div className="gallery-frame">
          {shots.slice(0, mounted).map((item, index) => (
            <Image
              key={item.file}
              src={`/images/renders/${item.file}.webp`}
              alt={item.alt}
              aria-hidden={index !== active || undefined}
              data-state={index === active ? "active" : index === past ? "past" : undefined}
              onLoad={() => setLoaded((files) => new Set(files).add(item.file))}
              fill
              sizes="(min-width: 64rem) 48vw, 92vw"
              quality={92}
            />
          ))}
          <RenderNote top />
        </div>
        <figcaption>
          <span className="gallery-name">{shot.name}</span>
          <span className="gallery-place">{shot.place}</span>
          <button
            type="button"
            className="gallery-toggle"
            onClick={() => setPlaying((on) => !on)}
            aria-label={playing ? copy.pause : copy.play}
          >
            {playing ? (
              <Pause size={15} strokeWidth={1.5} aria-hidden />
            ) : (
              <Play size={15} strokeWidth={1.5} aria-hidden />
            )}
          </button>
        </figcaption>
      </figure>

      <ul className="gallery-list">
        {shots.map((item, index) => (
          <li key={item.file} data-active={index === active || undefined}>
            <h3>{item.name}</h3>
            <p>{item.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
