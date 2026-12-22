import type { Metadata } from "next";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Where The Ionis Grand stands, what is on each of its 29 floors, which residences there are and how to ask for a private dossier.",
};

export default function FaqPage() {
  return (
    <Fresh>
      <main id="content" className="faq-page">
        <Hero
          id="faq-top"
          eyebrow="Questions"
          title={
            <>
              {"Before "}
              <em>you ask</em>
            </>
          }
          photo={{
            src: "/images/renders/vlora-night.webp",
            alt: "The bay of Vlora at nightfall, seen from the hills above the city",
          }}
        />
        <Faq heading={false} />
        <Curtain />
      </main>
    </Fresh>
  );
}
