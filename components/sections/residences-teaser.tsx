import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { STORIES, ZONES } from "@/lib/building";

const residences = ZONES.find((zone) => zone.id === "residences");
const penthouses = ZONES.find((zone) => zone.id === "penthouse");

const facts = [
  { value: `${residences?.from}–${residences?.to}`, label: "Residence levels" },
  { value: `${penthouses?.from}–${penthouses?.to}`, label: "Sky penthouses" },
  { value: String(STORIES), label: "Stories over the marina" },
];

/** The home page's pointer to /residences: the tower deck lives there now. */
export function ResidencesTeaser() {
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
          alt="The three towers of The Ionis Grand above a garden of pines, agaves and flowers beside the promenade"
          width={1086}
          height={1448}
          quality={92}
          sizes="(min-width: 64rem) 46vw, 100vw"
        />
      </figure>

      <div className="residences-teaser-copy">
        <p className="residences-teaser-eyebrow">Residences for sale</p>
        <MaskedHeading
          id="residences-teaser-title"
          className="residences-teaser-title"
          start="top 85%"
        >
          {"Choose a floor, "}
          <em>then the view.</em>
        </MaskedHeading>
        <p className="residences-teaser-lead">
          One-bedroom residences with a study, three-bedroom corners and four-bedroom sky
          penthouses. Walk all {STORIES} stories, open each plan and ask for its dossier.
        </p>

        <dl className="residences-teaser-facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <Magnetic pull={0.25} className="justify-self-start">
          <Link href="/residences" className="pill pill-solid residences-teaser-pill">
            Explore the residences
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
