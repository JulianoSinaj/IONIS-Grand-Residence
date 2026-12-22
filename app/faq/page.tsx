import type { Metadata } from "next";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { HeroLoop } from "@/components/sections/hero-loop";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Where The Ionis Grand stands, what is on each of its 29 floors, which residences there are and how to ask for a private dossier.",
};

/** The film's two cuts and its first frame line up at this position only. */
const BAY = "54% 72%";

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
            src: "/images/renders/bay-dusk.webp",
            alt: "The Ionis Grand on the Vlora waterfront at dusk, the last sun caught in its windows and gold on the water",
            position: BAY,
          }}
          film={
            <HeroLoop
              tall="/video/bay-tall.mp4"
              wide="/video/bay-wide.mp4"
              wideFrom="(min-aspect-ratio: 9/16)"
              position={BAY}
            />
          }
        />
        <Faq heading={false} />
        <Curtain />
      </main>
    </Fresh>
  );
}
