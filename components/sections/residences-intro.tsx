import { LevelLink } from "@/components/ui/level-link";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { type Position, ZONES } from "@/lib/building";
import { plateOf } from "@/lib/plan/plates";

type HomeZone = "residences" | "penthouse";
type Home = {
  name: string;
  zone: HomeZone;
  position: Position;
  /** The floor its link opens. */
  level: number;
};

/** Smallest first. */
const HOMES: readonly Home[] = [
  { name: "One bedroom and a study", zone: "residences", position: "B", level: 17 },
  { name: "Three-bedroom corner", zone: "residences", position: "A", level: 22 },
  { name: "Four-bedroom sky penthouse", zone: "penthouse", position: "A", level: 28 },
];

const levelsOf = (id: HomeZone) => {
  const zone = ZONES.find((entry) => entry.id === id);
  return zone ? `Levels ${zone.from}–${zone.to}` : "";
};

/** Slides up over the /residences film: three sizes of home, each a way into the tower. */
export function ResidencesIntro() {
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
          {"The home you want, "}
          <em>we have it.</em>
        </MaskedHeading>
        <p className="residences-intro-note">Illustrative areas, terrace not included.</p>
      </header>

      <ul className="homes">
        {HOMES.map((home) => {
          const plan = plateOf(home.zone).units.find(({ position }) => position === home.position);
          if (!plan) return null;
          return (
            <li key={home.name} className="home">
              <p className="home-size">
                {plan.interior} <span>m²</span>
              </p>
              <h3>{home.name}</h3>
              <LevelLink level={home.level}>{levelsOf(home.zone)}</LevelLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
