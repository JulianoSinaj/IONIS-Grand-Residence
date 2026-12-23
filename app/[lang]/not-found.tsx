import { Hero } from "@/components/sections/hero";
import { currentCopy } from "@/lib/copy";
import { Title } from "@/lib/copy/words";

/** An address that leads nowhere. The bar above and the footer below are the ways out. */
export default async function NotFound() {
  const { missing, towers } = await currentCopy();
  return (
    <main id="content" tabIndex={-1}>
      <Hero
        id="missing-top"
        eyebrow="404"
        title={<Title of={missing} />}
        photo={{ src: "/images/renders/shore-dusk.webp", alt: towers.alt }}
      />
    </main>
  );
}
