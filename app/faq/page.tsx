import type { Metadata } from "next";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Where The Ionis Grand stands, what is on each of its 28 levels, which residences there are and how to ask for a private dossier.",
};

export default function FaqPage() {
  return (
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
        poster={{
          src: "/images/lobby.webp",
          alt: "The lobby of The Ionis Grand",
        }}
      />
      <Faq heading={false} />
      <Curtain />
    </main>
  );
}
