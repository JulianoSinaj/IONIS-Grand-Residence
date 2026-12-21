import { Contact } from "@/components/sections/contact";
import { Curtain } from "@/components/sections/curtain";
import { FaqTeaser } from "@/components/sections/faq-teaser";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { ResidencesTeaser } from "@/components/sections/residences-teaser";
import { Story } from "@/components/sections/story";
import { World } from "@/components/sections/world/world";
import { AMENITIES } from "@/lib/gallery";

export default function Page() {
  return (
    <div className="relative">
      <main id="content">
        <Hero />
        <Story />
        <ResidencesTeaser />
        <World />
        <Gallery
          id="amenities"
          eyebrow="Amenities"
          tone="light"
          shots={AMENITIES}
          title={
            <>
              {"Everything, "}
              <em>under one roof.</em>
            </>
          }
        />
        <Contact />
        <FaqTeaser />
        <Curtain />
      </main>
    </div>
  );
}
