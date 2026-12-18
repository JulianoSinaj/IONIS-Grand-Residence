import type { Metadata } from "next";
import { Curtain } from "@/components/sections/curtain";
import { Deck } from "@/components/sections/deck/deck";
import { Hero } from "@/components/sections/hero";
import { ResidencesIntro } from "@/components/sections/residences-intro";

export const metadata: Metadata = {
  title: "Residences for sale",
  description:
    "Walk all 28 stories of The Ionis Grand in Vlora, open the plan of each floor and ask for the dossier of a residence or sky penthouse.",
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
            {"28 stories. "}
            <em>Pick yours.</em>
          </>
        }
        poster={{
          src: "/images/pool-night.webp",
          alt: "The pool deck of The Ionis Grand lit at night",
        }}
      />
      <ResidencesIntro />
      <Deck />
      <Curtain />
    </main>
  );
}
