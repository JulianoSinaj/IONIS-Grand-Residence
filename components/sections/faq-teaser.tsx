import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";

/** The home page's pointer to /faq: one line, one way through. */
export function FaqTeaser() {
  return (
    <section
      id="questions"
      className="faq-teaser"
      data-chapter
      data-tone="light"
      aria-labelledby="faq-teaser-title"
    >
      <div className="faq-teaser-head">
        <p className="faq-teaser-eyebrow data">Questions</p>
        <MaskedHeading id="faq-teaser-title" className="faq-teaser-title" start="top 90%">
          {"More questions "}
          <em>about the tower?</em>
        </MaskedHeading>
      </div>
      <div className="faq-teaser-side">
        <p>
          Where it stands, what is on each level, how buying works. The answers are on one
          page.
        </p>
        <Magnetic pull={0.25}>
          <Link href="/faq" className="pill pill-solid faq-teaser-pill">
            Read the answers
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
