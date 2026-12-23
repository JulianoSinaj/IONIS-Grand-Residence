import { Chapters } from "@/components/copy/chapters";
import { Fresh } from "@/components/providers/fresh";
import { Day } from "@/components/sections/amenities/day";
import { Directory } from "@/components/sections/amenities/directory";
import { PoolWater } from "@/components/sections/amenities/pool-water";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { Vista } from "@/components/sections/vista";
import { currentCopy } from "@/lib/copy";
import { Title } from "@/lib/copy/words";
import { pageMetadata } from "@/src/lib/metadata";

export const generateMetadata = () => pageMetadata("/amenities", "amenities");

export default async function AmenitiesPage() {
  const copy = await currentCopy();
  return (
    <Chapters of={["day"]}>
      <Fresh>
        <main id="content" tabIndex={-1}>
          <Hero
            id="amenities-top"
            eyebrow={copy.amenities.eyebrow}
            titlePrefix=""
            title={<Title of={copy.amenities.title} />}
            photo={{
              src: "/images/renders/pool-sunset.webp",
              alt: copy.amenities.alt,
            }}
            film={<PoolWater />}
          />
          <Day />
          <Directory />
          <Vista
            title={<Title of={copy.amenities.end} />}
            src="/images/renders/pool-deck-wide.webp"
            sizes="max(100vw, 133vh)"
            position="56% 70%"
            alt={copy.amenities.endAlt}
          />
          <Curtain />
        </main>
      </Fresh>
    </Chapters>
  );
}
