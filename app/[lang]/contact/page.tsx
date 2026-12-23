import Image from "next/image";
import { Chapters } from "@/components/copy/chapters";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { HeroLoop } from "@/components/sections/hero-loop";
import { Vista } from "@/components/sections/vista";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactChannels } from "@/components/ui/contact-channels";
import { LocalTime } from "@/components/ui/local-time";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { RenderNote } from "@/components/ui/render-note";
import { contactChannels } from "@/src/lib/site-config";
import { currentCopy, currentLang } from "@/lib/copy";
import { COUNTRY_NAMES } from "@/lib/copy/countries";
import { Title } from "@/lib/copy/words";
import { pageMetadata } from "@/src/lib/metadata";

export const generateMetadata = () => pageMetadata("/contact", "contact");

/** The film's two cuts and its first frame line up at this position only. */
const LOBBY = "76% 74%";

export default async function ContactPage() {
  const copy = await currentCopy();
  const words = copy.contact;
  const lang = await currentLang();
  return (
    <Chapters of={["form"]}>
      <Fresh>
        <main id="content" className="contact-page" tabIndex={-1}>
          <Hero
            id="contact-top"
            eyebrow={words.eyebrow}
            title={<Title of={copy.contact.title} />}
            photo={{
              src: "/images/renders/lobby-hall.webp",
              alt: words.alt,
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
                alt={words.formAlt}
                fill
                quality={92}
                sizes="(min-width: 64rem) 60vw, 100vw"
              />
              <RenderNote />
            </figure>

            <div className="contact-sheet-body">
              <MaskedHeading id="contact-form-title" className="contact-title">
                <Title of={words.formTitle} />
              </MaskedHeading>
              <p className="contact-lead">{words.formLead}</p>
              <ContactForm countries={COUNTRY_NAMES[lang]} />
            </div>
          </section>

          <Vista
            title={<Title of={copy.contact.meet} />}
            className="vista-band"
            src="/images/renders/bar-host.webp"
            position="67% 20%"
            sizes="max(100vw, 134vh)"
            alt={words.meetAlt}
          />

          <section
            className="contact-info"
            data-chapter
            data-tone="dark"
            aria-labelledby="contact-info-title"
          >
            <div className="contact-info-head">
              <MaskedHeading id="contact-info-title" className="contact-title">
                <Title of={words.infoTitle} />
              </MaskedHeading>
              <p className="contact-lead">{words.infoLead}</p>
            </div>

            <ContactChannels channels={contactChannels(copy)} />

            <div className="contact-visit">
              <address>
                <span>{words.gallery}</span>
                {words.address}
              </address>
              <p>
                <span>{words.time}</span>
                <LocalTime label={words.localTime} className="contact-time" />
              </p>
            </div>
          </section>
          <Curtain />
        </main>
      </Fresh>
    </Chapters>
  );
}
