import { Curtain } from "@/components/sections/curtain";
import { Deck } from "@/components/sections/deck/deck";
import { Hero } from "@/components/sections/hero";
import { Story } from "@/components/sections/story";
import { World } from "@/components/sections/world/world";

export default function Page() {
  return (
    <div className="relative">
      <main id="content">
        <Hero />
        <Story />
        <Deck />
        <World />
        <Curtain />
      </main>
      {/* Lies over the foot of the curtain, but belongs to the page, not to that chapter. */}
      <footer className="curtain-note">
        Layouts, areas and availability shown are illustrative. Film and renderings by AhA! Studios.
      </footer>
    </div>
  );
}
