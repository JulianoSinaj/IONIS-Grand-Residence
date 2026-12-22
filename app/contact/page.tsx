import type { Metadata } from "next";
import Image from "next/image";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { HeroLoop } from "@/components/sections/hero-loop";
import { Vista } from "@/components/sections/vista";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactChannels } from "@/components/ui/contact-channels";
import { LocalTime } from "@/components/ui/local-time";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { contactChannels, siteConfig } from "@/src/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ask the residence team of The Ionis Grand for a private viewing in Vlora, a call, or the dossier of a residence.",
  alternates: { canonical: "/contact" },
};

/** The film's two cuts and its first frame line up at this position only. */
const LOBBY = "76% 74%";

export default function ContactPage() {
  return (
    <Fresh>
      <main id="content" className="contact-page">
        <Hero
          id="contact-top"
          eyebrow="Contact · Vlora Waterfront"
          title={
            <>
              {"Request a "}
              <em>private viewing</em>
            </>
          }
          photo={{
            src: "/images/renders/lobby-hall.webp",
            alt: "The lobby of The Ionis Grand: guests crossing the marble hall and a guest at the reception desk, under the house name on a walnut wall",
            position: LOBBY,
          }}
          film={
            <HeroLoop
              tall="/video/lobby-tall.mp4"
              wide="/video/lobby-wide.mp4"
              wideFrom="(min-aspect-ratio: 9/16)"
              position={LOBBY}
            />
          }
        />

        <section
          className="contact-sheet"
          data-chapter
          data-tone="light"
          aria-labelledby="contact-form-title"
        >
          <figure className="contact-photo">
            <Image
              src="/images/renders/entrance-arrival.webp"
              alt="A guest arriving at the entrance of The Ionis Grand, its name above the glass doors"
              fill
              quality={92}
              sizes="(min-width: 64rem) 60vw, 100vw"
            />
          </figure>

          <div className="contact-sheet-body">
            <MaskedHeading id="contact-form-title" className="contact-title">
              {"Tell us what you "}
              <em>have in mind.</em>
            </MaskedHeading>
            <p className="contact-lead">
              A floor, a view, a size, or the dates you could visit. Name, email and one choice are
              enough to start.
            </p>
            <ContactForm />
          </div>
        </section>

        <Vista
          className="vista-band"
          src="/images/renders/bar-host.webp"
          position="67% 20%"
          sizes="max(100vw, 134vh)"
          alt="Two guests at a marble bar in the evening with a host from The Ionis Grand, the bay and the lights of the city behind them"
        />

        <section
          className="contact-info"
          data-chapter
          data-tone="dark"
          aria-labelledby="contact-info-title"
        >
          <div>
            <MaskedHeading id="contact-info-title" className="contact-title">
              {"Talk to the "}
              <em>residence team.</em>
            </MaskedHeading>
            <p className="contact-lead">They reply personally, the way you prefer.</p>
          </div>

          <div className="contact-directory">
            <ContactChannels channels={contactChannels()} />

            <div className="contact-visit">
              <address>
                <span>Sales gallery</span>
                {siteConfig.location.streetAddress}, {siteConfig.location.country}
              </address>
              <p>
                <span>Time in Vlora</span>
                <LocalTime className="contact-time" />
              </p>
            </div>
          </div>
        </section>
        <Curtain />
      </main>
    </Fresh>
  );
}
