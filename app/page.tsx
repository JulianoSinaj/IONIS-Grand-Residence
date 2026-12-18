import { Contact } from "@/components/sections/contact";
import { Curtain } from "@/components/sections/curtain";
import { FaqTeaser } from "@/components/sections/faq-teaser";
import { Hero } from "@/components/sections/hero";
import { ResidencesTeaser } from "@/components/sections/residences-teaser";
import { Story } from "@/components/sections/story";
import { World } from "@/components/sections/world/world";

export default function Page() {
  return (
    <div className="relative">
      <main id="content">
        <Hero />
        <Story />
        <ResidencesTeaser />
        <World />
        <Contact />
        <FaqTeaser />
        <Curtain />
      </main>
    </div>
  );
}
