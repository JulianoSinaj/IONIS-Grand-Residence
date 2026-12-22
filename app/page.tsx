import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { FaqTeaser } from "@/components/sections/faq-teaser";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { ResidencesTeaser } from "@/components/sections/residences-teaser";
import { Story } from "@/components/sections/story";
import { Vista } from "@/components/sections/vista";
import { World } from "@/components/sections/world/world";
import { AMENITIES } from "@/lib/gallery";

export default function Page() {
  return (
    <Fresh>
      <div className="relative">
        <main id="content">
          <Hero />
          <Story />
          <ResidencesTeaser />
          <Gallery
            id="amenities"
            eyebrow="Amenities"
            tone="light"
            side="left"
            shots={AMENITIES}
            more={{ href: "/amenities", label: "Spend a day here" }}
            lead="Swim, train, dine and unwind without leaving the building. The shared spaces run from a spa below ground to a lounge in the open air of the roof."
            title={
              <>
                {"Everything, "}
                <em>under one roof.</em>
              </>
            }
          />
          {/* The frames are as tall as the screen, so on phones height sets the width drawn. */}
        <Vista
          src="/images/renders/shore-dusk-tall.webp"
          sizes="max(100vw, 49vh)"
          wide={{ src: "/images/renders/shore-dusk-centre.webp", sizes: "max(100vw, 189vh)" }}
          alt="The Ionis Grand above the beach at dusk, its lights reflected in the bay"
        />
          <World />
          <FaqTeaser />
          <Curtain />
        </main>
      </div>
    </Fresh>
  );
}
