import { Chapters } from "@/components/copy/chapters";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { HeroLoop } from "@/components/sections/hero-loop";
import { Faq } from "@/components/sections/faq";
import { currentCopy } from "@/lib/copy";
import { Title } from "@/lib/copy/words";
import { pageMetadata } from "@/src/lib/metadata";

export const generateMetadata = () => pageMetadata("/faq", "faq");

/** The film's two cuts and its first frame line up at this position only. */
const BAY = "54% 72%";

export default async function FaqPage() {
  const copy = await currentCopy();
  return (
    <Chapters of={["faq", "deck"]}>
      <Fresh>
        <main id="content" className="faq-page" tabIndex={-1}>
          <Hero
            id="faq-top"
            eyebrow={copy.faq.eyebrow}
            title={<Title of={copy.faq.title} />}
            photo={{
              src: "/images/renders/bay-evening.webp",
              alt: copy.faq.alt,
              position: BAY,
            }}
            film={
              <HeroLoop
                tall="/video/bay-soft-tall.mp4"
                wide="/video/bay-soft-wide.mp4"
                wideFrom="(min-aspect-ratio: 9/16)"
                position={BAY}
              />
            }
          />
          <Faq heading={false} />
          <Curtain />
        </main>
      </Fresh>
    </Chapters>
  );
}
