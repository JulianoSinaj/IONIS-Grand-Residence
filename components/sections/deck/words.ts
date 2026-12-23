"use client";

import { useCopy, useLang } from "@/components/copy/copy-provider";
import { altitudeOf, availableOn, unitsOn, zoneOf } from "@/lib/building";
import { count, figure, say } from "@/lib/copy/words";

/** The deck's words, and the sentences it builds from the floor in hand. */
export function useDeckWords() {
  const lang = useLang();
  const copy = useCopy("deck");
  const altitude = (level: number) => figure(lang, altitudeOf(level));

  return {
    copy,
    /** "74.8", or "74,8". */
    altitude,
    /** One sentence for screen readers: the same facts the HUD shows. */
    describe: (level: number) =>
      say(copy.spoken, { level, altitude: altitude(level), zone: copy.zones[zoneOf(level).id].name }),
    /** "3 available", "None available", "Public level". */
    availability: (level: number) =>
      zoneOf(level).id === "podium" ? copy.publicLevel : count(copy.available, availableOn(level)),
    /** "3 of 4 available". */
    homes: (level: number) => {
      const total = unitsOn(level).length;
      return total > 0 ? count(copy.availableOf, availableOn(level), { total }) : copy.noHomes;
    },
  };
}
