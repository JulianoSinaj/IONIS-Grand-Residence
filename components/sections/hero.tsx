import Image from "next/image";
import type { ReactNode } from "react";
import { HeroFilm } from "@/components/sections/hero-film";
import { Title } from "@/lib/copy/words";
import { currentCopy } from "@/lib/copy";
import { Monogram } from "@/components/ui/monogram";
import { RenderNote } from "@/components/ui/render-note";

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
  /** The page's h1 text; set an `em` for the italic half. Without one, the hero carries the house's own sign. */
  title?: ReactNode;
  /** Accessible prefix read before the title. */
  titlePrefix?: string;
};

const HOME_POSTER = "/images/renders/pool-day.webp";

/**
 * The opening every page shares: picture, dusk wash and one line of type. The
 * home page plays its film; each landing page rests on one photograph, which
 * may move.
 */
export async function Hero({
  id = "top",
  photo,
  film,
  eyebrow,
  title,
  titlePrefix = "The Ionis Grand: ",
}: HeroProps = {}) {
  const { hero } = await currentCopy();
  const picture: HeroPhoto = photo ?? { src: HOME_POSTER, alt: hero.alt };
  return (
    <section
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
            {photo ? film : <HeroFilm label={hero.film} />}
          </div>
        </div>
      </div>
      <div className="hero-light" aria-hidden="true" />
      <div className="hero-dusk" aria-hidden="true" />

      <div className="hero-copy">
        {eyebrow ? <p className="hero-eyebrow data">{eyebrow}</p> : null}
        {title ? (
          <h1 id={`${id}-title`} className="hero-title">
            <span className="sr-only">{titlePrefix}</span>
            <span className="block">{title}</span>
          </h1>
        ) : (
          <>
            <Monogram className="hero-mark" weight={2} />
            <h1 id={`${id}-title`} className="hero-title hero-name" translate="no">
              The Ionis Grand
            </h1>
            <p className="hero-line">
              <Title of={hero.line} />
            </p>
          </>
        )}
      </div>
      <RenderNote />
    </section>
  );
}
