import { ArrowRight } from "lucide-react";
import { LocalLink } from "@/components/ui/local-link";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { RefundLink } from "@/components/ui/refund-link";
import { currentCopy } from "@/lib/copy";
import type { Copy } from "@/lib/copy/en";
import { Title } from "@/lib/copy/words";
import type { MomentId } from "./moments";

type Entry = { id: keyof Copy["directory"]["items"]; moment?: MomentId };

/** Only what the renders, the FAQ or the client confirm. */
const ENTRIES: readonly Entry[] = [
  { id: "pool", moment: "evening" },
  { id: "bar", moment: "evening" },
  { id: "roof", moment: "noon" },
  { id: "restaurant", moment: "noon" },
  { id: "fitness", moment: "morning" },
  { id: "yachting", moment: "morning" },
  { id: "hotel" },
  { id: "lobby", moment: "arrival" },
  { id: "parking", moment: "arrival" },
  { id: "spa", moment: "afternoon" },
  { id: "housekeeping", moment: "arrival" },
  { id: "security" },
];

/** The board in the lobby: what there is, and where. */
export async function Directory() {
  const { directory: copy } = await currentCopy();
  return (
    <section
      id="directory"
      className="directory"
      data-chapter
      data-tone="light"
      aria-labelledby="directory-title"
    >
      <MaskedHeading id="directory-title" className="day-title directory-title" start="top 85%">
        <Title of={copy.title} />
      </MaskedHeading>

      <ul className="directory-list">
        {ENTRIES.map(({ id, moment }) => {
          const { name, place, about } = copy.items[id];
          return (
            <li key={id}>
              <h3>{moment ? <a href={`#${moment}`}>{name}</a> : name}</h3>
              <p className="directory-place">{place}</p>
              <p className="directory-about">{about}</p>
            </li>
          );
        })}
      </ul>

      <div className="directory-foot">
        <p>{copy.foot}</p>
        <Magnetic pull={0.25}>
          <LocalLink href="/contact" className="pill pill-solid">
            {copy.more}
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
          </LocalLink>
        </Magnetic>
        <RefundLink />
      </div>
    </section>
  );
}
