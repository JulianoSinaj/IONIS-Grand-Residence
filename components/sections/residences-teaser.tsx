import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { LocalLink } from "@/components/ui/local-link";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { RenderNote } from "@/components/ui/render-note";
import { STORIES, ZONES } from "@/lib/building";
import { currentCopy } from "@/lib/copy";
import { Title } from "@/lib/copy/words";

const residences = ZONES.find((zone) => zone.id === "residences");
const penthouses = ZONES.find((zone) => zone.id === "penthouse");

/** The home page's pointer to /residences: the tower deck lives there now. */
export async function ResidencesTeaser() {
  const { teaser: copy } = await currentCopy();
  const facts = [
    { value: `${residences?.from}–${residences?.to}`, label: copy.residences },
    { value: `${penthouses?.from}–${penthouses?.to}`, label: copy.penthouses },
    { value: String(STORIES), label: copy.stories },
  ];

  return (
    <section
      id="residences"
      className="residences-teaser"
      data-chapter
      data-tone="dark"
      aria-labelledby="residences-teaser-title"
    >
      <figure className="residences-teaser-media">
        <Image
          src="/images/renders/tower-garden.webp"
          alt={copy.alt}
          width={1086}
          height={1448}
          quality={92}
          sizes="(min-width: 64rem) 46vw, 100vw"
        />
        <RenderNote />
      </figure>

      <div className="residences-teaser-copy">
        <p className="residences-teaser-eyebrow">{copy.eyebrow}</p>
        <MaskedHeading
          id="residences-teaser-title"
          className="residences-teaser-title"
          start="top 85%"
        >
          <Title of={copy.title} />
        </MaskedHeading>
        <p className="residences-teaser-lead">{copy.lead}</p>

        <dl className="residences-teaser-facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <Magnetic pull={0.25} className="justify-self-start">
          <LocalLink href="/residences" className="pill pill-solid residences-teaser-pill">
            {copy.more}
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
          </LocalLink>
        </Magnetic>
      </div>
    </section>
  );
}
