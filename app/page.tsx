import { Curtain } from "@/components/sections/curtain";
import { Deck } from "@/components/sections/deck/deck";
import { Hero } from "@/components/sections/hero";
import { Story } from "@/components/sections/story";
import { World } from "@/components/sections/world/world";

export default function Page() {
  return (
    <main id="content">
      <Hero />
      <Story />
      <Deck />
      <World />
      <Curtain />
    </main>
  );
}
