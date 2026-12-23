import { Chapters } from "@/components/copy/chapters";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { Deck } from "@/components/sections/deck/deck";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { HeroLoop } from "@/components/sections/hero-loop";
import { Inclusions } from "@/components/sections/inclusions";
import { ResidencesIntro } from "@/components/sections/residences-intro";
import { Vista } from "@/components/sections/vista";
import { INTERIORS, shotsOf } from "@/lib/gallery";
import { currentCopy } from "@/lib/copy";
import { Title } from "@/lib/copy/words";
import { pageMetadata } from "@/src/lib/metadata";

export const generateMetadata = () => pageMetadata("/residences", "residences");

/** The film and its first frame are framed alike, at every shape of window. */
const CLIMB = "50% 5%";

export default async function ResidencesPage() {
  const copy = await currentCopy();
  return (
    <Chapters of={["deck", "plan", "inclusions", "gallery"]}>
      <Fresh>
        <main id="content" className="residences-page" tabIndex={-1}>
          <Hero
            id="residences-top"
            eyebrow={copy.residences.eyebrow}
            title={<Title of={copy.residences.title} />}
            photo={{
              src: "/images/renders/facade-climb.webp",
              alt: copy.residences.alt,
              position: CLIMB,
            }}
            film={
              <HeroLoop
                tall="/video/residences-climb-tall.mp4"
                wide="/video/residences-climb-wide.mp4"
                wideFrom="(min-aspect-ratio: 3/2)"
                position={CLIMB}
              />
            }
          />
          <ResidencesIntro />
          <Deck />
          <Inclusions />
          {/* The open air above the city, before the rooms inside. */}
          <Vista
            title={<Title of={copy.residences.roof} />}
            src="/images/renders/terrace-soft.webp"
            sizes="100vw"
            original
            position="50% 70%"
            alt={copy.residences.roofAlt}
          />
          <Gallery
            id="interiors"
            eyebrow={copy.gallery.interiors.eyebrow}
            tone="dark"
            shots={shotsOf(INTERIORS, copy.shots)}
            lead={copy.gallery.interiors.lead}
            title={<Title of={copy.gallery.interiors.title} />}
          />
          <Curtain />
        </main>
      </Fresh>
    </Chapters>
  );
}
