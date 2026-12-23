import { Chapters } from "@/components/copy/chapters";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { FaqTeaser } from "@/components/sections/faq-teaser";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { ResidencesTeaser } from "@/components/sections/residences-teaser";
import { Story } from "@/components/sections/story";
import { Vista } from "@/components/sections/vista";
import { World } from "@/components/sections/world/world";
import { AMENITIES, shotsOf } from "@/lib/gallery";
import { currentCopy } from "@/lib/copy";
import { Title } from "@/lib/copy/words";
import { pageMetadata } from "@/src/lib/metadata";

export const generateMetadata = () => pageMetadata("/");

export default async function Page() {
  const copy = await currentCopy();
  return (
    <Chapters of={["story", "strip", "gallery", "world"]}>
      <Fresh>
        <div className="relative">
          <main id="content" tabIndex={-1}>
            <Hero />
            <Story />
            <ResidencesTeaser />
            <Gallery
              id="amenities"
              eyebrow={copy.gallery.amenities.eyebrow}
              tone="light"
              side="left"
              shots={shotsOf(AMENITIES, copy.shots)}
              more={{ href: "/amenities", label: copy.gallery.amenities.more }}
              lead={copy.gallery.amenities.lead}
              title={<Title of={copy.gallery.amenities.title} />}
            />
            {/* The frames are as tall as the screen, so on phones height sets the width drawn. */}
          <Vista
            title={<Title of={copy.towers.title} />}
            src="/images/renders/shore-dusk-tall.webp"
            sizes="max(100vw, 49vh)"
            wide={{ src: "/images/renders/shore-dusk-centre.webp", sizes: "max(100vw, 189vh)" }}
            alt={copy.towers.alt}
          />
            <World />
            <FaqTeaser />
            <Curtain />
          </main>
        </div>
      </Fresh>
    </Chapters>
  );
}
