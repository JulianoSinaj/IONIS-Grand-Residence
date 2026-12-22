import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";
import type { MomentId } from "./moments";

type Entry = { name: string; place: string; about: string; moment?: MomentId };

/** Only what the renders, the FAQ or the client confirm. */
const ENTRIES: readonly Entry[] = [
  { name: "Infinity pool", place: "Facing the sea", about: "Cabanas along the water", moment: "evening" },
  { name: "Bar", place: "Open air", about: "Evening drinks over the city", moment: "evening" },
  { name: "Roof lounge", place: "Open air", about: "Sofas between planted terraces", moment: "noon" },
  { name: "Restaurant", place: "Over the marina", about: "Window tables above the yachts", moment: "noon" },
  { name: "Fitness room", place: "Over the marina", about: "Machines along a glass wall", moment: "morning" },
  { name: "Yachting", place: "Vlora Marina", about: "To sea from beside the tower", moment: "morning" },
  { name: "Lobby", place: "Ground floor", about: "Reception in walnut and marble", moment: "arrival" },
  { name: "Covered parking", place: "Levels −1 to −3", about: "Lifts from the car to your floor", moment: "arrival" },
  { name: "Spa", place: "Level −4", about: "Pool, steam rooms, massages", moment: "afternoon" },
  { name: "Housekeeping", place: "Your home", about: "Cleaning and upkeep", moment: "arrival" },
  { name: "Security", place: "Whole building", about: "On duty day and night" },
];

/** The board in the lobby: what there is, and where. */
export function Directory() {
  return (
    <section
      id="directory"
      className="directory"
      data-chapter
      data-tone="light"
      aria-labelledby="directory-title"
    >
      <MaskedHeading id="directory-title" className="day-title directory-title" start="top 85%">
        {"Everything here, "}
        <em>and where.</em>
      </MaskedHeading>

      <ul className="directory-list">
        {ENTRIES.map(({ name, place, about, moment }) => (
          <li key={name}>
            <h3>{moment ? <a href={`#${moment}`}>{name}</a> : name}</h3>
            <p className="directory-place">{place}</p>
            <p className="directory-about">{about}</p>
          </li>
        ))}
      </ul>

      <div className="directory-foot">
        <p>
          See it in person. Viewings are by appointment, at the sales gallery on the Vlora
          waterfront.
        </p>
        <Magnetic pull={0.25}>
          <Link href="/contact" className="pill pill-solid">
            Arrange a viewing
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
