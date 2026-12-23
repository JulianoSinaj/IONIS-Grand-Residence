"use client";

import * as m from "motion/react-m";
import { type KeyboardEvent, useRef } from "react";
import { spring } from "@/lib/motion";
import { OFFERED, TOWERS, type TowerId, twoDigits } from "./complex";
import type { Altitude } from "./use-altitude";

type TowerSwitchProps = {
  altitude: Altitude;
  /** Two switches can be on the page (phone and desktop); each keeps its own fill. */
  scope: string;
  className?: string;
};

/**
 * One choice among three, with the floors each tower spans. A tower that does
 * not reach the current level can still be picked: the selection glides down
 * to its top floor.
 */
export function TowerSwitch({ altitude, scope, className }: TowerSwitchProps) {
  const { tower, pick } = altitude;
  const options = useRef<(HTMLButtonElement | null)[]>([]);

  function move(event: KeyboardEvent<HTMLButtonElement>, from: number) {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    const index = (from + step + OFFERED.length) % OFFERED.length;
    options.current[index]?.focus();
    pick(OFFERED[index]);
  }

  return (
    <div className={`alt-switch ${className ?? ""}`} role="radiogroup" aria-label="Tower">
      {OFFERED.map((id: TowerId, index) => {
        const on = id === tower;
        const top = TOWERS[id].top;
        return (
          <button
            key={id}
            ref={(node) => {
              options.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={`Tower ${id}, levels 0 to ${top}`}
            tabIndex={on ? 0 : -1}
            className="alt-switch-option"
            onClick={() => pick(id)}
            onKeyDown={(event) => move(event, index)}
          >
            {on ? (
              <m.span
                className="alt-switch-fill"
                layoutId={`alt-switch-${scope}`}
                transition={spring.tactile}
              />
            ) : null}
            <span className="alt-switch-name">{id}</span>
            <span className="alt-switch-range data" aria-hidden="true">
              00–{twoDigits(top)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
