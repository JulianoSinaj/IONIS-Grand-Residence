import { ArrowRight } from "lucide-react";
import { LocalLink } from "@/components/ui/local-link";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { currentCopy } from "@/lib/copy";
import { Title } from "@/lib/copy/words";

/** The home page's pointer to /faq: one line, one way through. */
export async function FaqTeaser() {
  const { faqTeaser: copy } = await currentCopy();
  return (
    <section
      id="questions"
      className="faq-teaser"
      data-chapter
      data-tone="light"
      aria-labelledby="faq-teaser-title"
    >
      <div className="faq-teaser-head">
        <p className="faq-teaser-eyebrow data">{copy.eyebrow}</p>
        <MaskedHeading id="faq-teaser-title" className="faq-teaser-title" start="top 90%">
          <Title of={copy.title} />
        </MaskedHeading>
      </div>
      <div className="faq-teaser-side">
        <p>{copy.copy}</p>
        <Magnetic pull={0.25}>
          <LocalLink
            href="/faq"
            className="pill pill-solid faq-teaser-pill"
            aria-label={`${copy.more}: ${copy.eyebrow}`}
          >
            {copy.more}
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
          </LocalLink>
        </Magnetic>
      </div>
    </section>
  );
}
