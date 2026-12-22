import type { Metadata } from "next";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { Deck } from "@/components/sections/deck/deck";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { HeroLoop } from "@/components/sections/hero-loop";
import { Inclusions } from "@/components/sections/inclusions";
import { ResidencesIntro } from "@/components/sections/residences-intro";
import { Vista } from "@/components/sections/vista";
import { INTERIORS } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Residences for sale",
  description:
    "Walk all 29 stories of The Ionis Grand in Vlora, open the plan of each floor and ask for the dossier of a residence or sky penthouse.",
  alternates: { canonical: "/residences" },
};

/** The film and its first frame are framed alike, at every shape of window. */
const CLIMB = "50% 5%";

export default function ResidencesPage() {
  return (
    <Fresh>
      <main id="content" className="residences-page">
        <Hero
          id="residences-top"
          eyebrow="Residences for sale"
          title={
            <>
              {"29 stories. "}
              <em>Pick yours.</em>
            </>
          }
          photo={{
            src: "/images/renders/facade-climb.webp",
            alt: "The white facade of The Ionis Grand by day, floor above floor of furnished rooms behind full-height windows and linen curtains",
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
          src="/images/renders/terrace-day.webp"
          sizes="100vw"
          original
          position="50% 70%"
          alt="A sunny roof terrace with sofas and marble tables, the sea, the Vlora shore and the mountains beyond"
        />
        <Gallery
          id="interiors"
          eyebrow="Inside the residences"
          tone="dark"
          shots={INTERIORS}
          lead="Pale stone, walnut and glass from floor to ceiling. Each room is arranged around the view, from the first light to the lamps of the marina."
          title={
            <>
              {"Rooms that "}
              <em>face the water.</em>
            </>
          }
        />
        <Curtain />
      </main>
    </Fresh>
  );
}
