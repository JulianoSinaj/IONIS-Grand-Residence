import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactChannels } from "@/components/ui/contact-channels";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { WaveCrest } from "@/components/ui/wave-crest";
import { contactChannels, siteConfig } from "@/src/lib/site-config";

/** The homepage's contact chapter: every way in, and the door to the full form. */
export function Contact() {
  return (
    <section id="contact" className="contact" data-chapter data-tone="dark" aria-labelledby="contact-title">
      <WaveCrest className="contact-wave" />
      <div className="contact-grid">
        <div className="contact-head">
          <p className="contact-eyebrow data">Contact</p>
          <MaskedHeading id="contact-title" className="contact-title">
            {"Speak with the "}
            <em>residence team</em>
          </MaskedHeading>
          <p className="contact-lead">
            A private viewing in Vlora, or a call from wherever you are. Tell us what you are looking for
            and the team will take it from there.
          </p>
          <Magnetic pull={0.25} className="contact-pull">
            <Link href="/contact" className="pill pill-solid contact-cta">
              Request a private viewing
              <ArrowUpRight className="pill-arrow" size={15} strokeWidth={1.75} aria-hidden />
            </Link>
          </Magnetic>
        </div>

        <div className="contact-side">
          <ContactChannels channels={contactChannels()} />
          <address className="contact-place">
            <span className="data">Sales gallery</span>
            {siteConfig.location.streetAddress}, {siteConfig.location.country}
          </address>
        </div>
      </div>
    </section>
  );
}
