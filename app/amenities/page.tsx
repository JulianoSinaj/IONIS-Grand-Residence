import type { Metadata } from "next";
import { Fresh } from "@/components/providers/fresh";
import { Day } from "@/components/sections/amenities/day";
import { Directory } from "@/components/sections/amenities/directory";
import { PoolWater } from "@/components/sections/amenities/pool-water";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { Vista } from "@/components/sections/vista";

export const metadata: Metadata = {
  title: "Amenities and services",
  description:
    "One day at The Ionis Grand in Vlora: covered parking, a fitness room over the marina, a restaurant, a roof lounge, a spa and an infinity pool facing the sea.",
  alternates: { canonical: "/amenities" },
};

export default function AmenitiesPage() {
  return (
    <Fresh>
      <main id="content">
        <Hero
          id="amenities-top"
          eyebrow="Amenities and services"
          titlePrefix=""
          title={
            <>
              {"One day at "}
              <em>The Ionis Grand</em>
            </>
          }
          photo={{
            src: "/images/renders/pool-sunset.webp",
            alt: "The infinity pool at sunset, its curtained cabanas lit and the sea gone gold",
          }}
          film={<PoolWater />}
        />
        <Day />
        <Directory />
        <Vista
          src="/images/renders/pool-deck-wide.webp"
          sizes="max(100vw, 133vh)"
          position="56% 70%"
          alt="The pool deck at night: the bar, the tables, lit cabanas along the pool and the yachts of the marina behind"
        />
        <Curtain />
      </main>
    </Fresh>
  );
}
