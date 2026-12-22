import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactChannels } from "@/components/ui/contact-channels";
import { contactChannels, siteConfig } from "@/src/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ask the residence team of The Ionis Grand for a private viewing in Vlora, a call, or the dossier of a residence.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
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
          src: "/images/renders/arrival.webp",
          alt: "A guest arriving at the entrance of The Ionis Grand, its name above the glass doors",
          position: "85% 8%",
        }}
      />

      <section className="contact-sheet" data-chapter data-tone="dark" aria-label="Request a private viewing">
        <div className="contact-intro">
          <p className="contact-lead">
            Leave your details and what you are looking for. The residence team replies personally, the
            way you prefer.
          </p>

          <div className="contact-direct">
            <p className="contact-eyebrow data">Or reach us directly</p>
            <ContactChannels channels={contactChannels()} />
            <address className="contact-place">
              <span className="data">Sales gallery</span>
              {siteConfig.location.streetAddress}, {siteConfig.location.country}
            </address>
          </div>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}
