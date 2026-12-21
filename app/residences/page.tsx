import type { Metadata } from "next";
import { Curtain } from "@/components/sections/curtain";
import { Deck } from "@/components/sections/deck/deck";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { ResidencesIntro } from "@/components/sections/residences-intro";
import { INTERIORS } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Residences for sale",
  description:
    "Walk all 29 stories of The Ionis Grand in Vlora, open the plan of each floor and ask for the dossier of a residence or sky penthouse.",
  alternates: { canonical: "/residences" },
};

export default function ResidencesPage() {
  return (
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
        poster={{
          src: "/images/renders/facade-day.webp",
          alt: "The white terraces of The Ionis Grand, floor above floor, with the homes behind the glass",
        }}
      />
      <ResidencesIntro />
      <Deck />
      <Gallery
        id="interiors"
        eyebrow="Inside the residences"
        tone="dark"
        shots={INTERIORS}
        title={
          <>
            {"Rooms that "}
            <em>face the water.</em>
          </>
        }
      />
      <Curtain />
    </main>
  );
}
