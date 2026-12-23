import { LevelLink } from "@/components/ui/level-link";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { currentCopy } from "@/lib/copy";
import type { Copy } from "@/lib/copy/en";
import { say, Title } from "@/lib/copy/words";
import { type Position, ZONES } from "@/lib/building";
import { plateOf } from "@/lib/plan/plates";

type HomeZone = "residences" | "penthouse";
type Home = {
  name: keyof Pick<Copy["residences"], "oneBedroom" | "threeBedrooms" | "fourBedrooms">;
  zone: HomeZone;
  position: Position;
  /** The floor its link opens. */
  level: number;
};

/** Smallest first. */
const HOMES: readonly Home[] = [
  { name: "oneBedroom", zone: "residences", position: "B", level: 17 },
  { name: "threeBedrooms", zone: "residences", position: "A", level: 22 },
  { name: "fourBedrooms", zone: "penthouse", position: "A", level: 28 },
];

const levelsOf = (id: HomeZone, words: string) => {
  const zone = ZONES.find((entry) => entry.id === id);
  return zone ? say(words, { from: zone.from, to: zone.to }) : "";
};

/** Slides up over the /residences film: three sizes of home, each a way into the tower. */
export async function ResidencesIntro() {
  const { residences: copy } = await currentCopy();
  return (
    <section
      id="top"
      className="residences-intro"
      data-chapter
      data-tone="light"
      aria-labelledby="homes-title"
    >
      <header>
        <MaskedHeading id="homes-title" className="residences-intro-title" start="top 88%">
          <Title of={copy.homes} />
        </MaskedHeading>
        <p className="residences-intro-note">{copy.note}</p>
      </header>

      <ul className="homes">
        {HOMES.map((home) => {
          const plan = plateOf(home.zone).units.find(({ position }) => position === home.position);
          if (!plan) return null;
          const levels = levelsOf(home.zone, copy.levels);
          return (
            <li key={home.name} className="home">
              <p className="home-size">
                {plan.interior} <span>m²</span>
              </p>
              <h3>{copy[home.name]}</h3>
              <LevelLink level={home.level} label={say(copy.levelLink, { levels, level: home.level })}>
                {levels}
              </LevelLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
