"use client";

import * as m from "motion/react-m";
import { useDeckWords } from "@/components/sections/deck/words";
import type { Altimeter } from "@/hooks/use-altimeter";
import { ZONES, zoneOf } from "@/lib/building";
import { spring } from "@/lib/motion";

/** Quick jumps, stacked in the order the building is. */
export function ZonePills({ altimeter }: { altimeter: Altimeter }) {
  const { copy } = useDeckWords();
  const current = zoneOf(altimeter.active).id;
  return (
    <div className="zones" role="group" aria-label={copy.zonesLabel}>
      {ZONES.map((zone) => {
        const on = zone.id === current;
        return (
          <button
            key={zone.id}
            type="button"
            className="zone-pill"
            aria-pressed={on}
            aria-label={`${copy.zones[zone.id].pill}, ${copy.zones[zone.id].about}, ${copy.level} ${zone.from}–${zone.to}`}
            onClick={() => altimeter.goTo(on ? altimeter.active : zone.visit)}
          >
            {on ? (
              <m.span className="zone-fill" layoutId="zone-fill" transition={spring.tactile} />
            ) : null}
            <span className="zone-name">{copy.zones[zone.id].pill}</span>{" "}
            <span className="zone-about">{copy.zones[zone.id].about}</span>{" "}
            <span className="zone-range data" aria-hidden="true">
              {zone.from}–{zone.to}
            </span>
          </button>
        );
      })}
    </div>
  );
}
