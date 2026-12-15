"use client";

import type { MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { Reel } from "@/components/ui/reel";
import { StatusMark } from "@/components/ui/status-mark";
import { type Position, STATUS_LABEL, type Unit } from "@/lib/building";
import { spring } from "@/lib/motion";

type UnitPillsProps = {
  level: MotionValue<number>;
  units: readonly Unit[];
  lit: Position | null;
  picked: Position | null;
  onPoint: (position: Position | null) => void;
  onPick: (position: Position) => void;
};

/** The residences on this floor. Hover or focus lights one on the plan; press opens it. */
export function UnitPills({ level, units, lit, picked, onPoint, onPick }: UnitPillsProps) {
  if (units.length === 0) {
    return <p className="unit-none glass backdrop-blur-xl">No residences on this floor</p>;
  }
  return (
    <div className="units glass backdrop-blur-xl" role="group" aria-label="Residences on this floor">
      {units.map((unit) => (
        <button
          key={unit.position}
          type="button"
          className="unit-pill"
          data-unit={unit.position}
          data-lit={lit === unit.position}
          aria-pressed={picked === unit.position}
          aria-label={`${unit.code}, ${STATUS_LABEL[unit.status]}, ${unit.typology}`}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") onPoint(unit.position);
          }}
          onPointerLeave={() => onPoint(null)}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) onPoint(unit.position);
          }}
          onBlur={() => onPoint(null)}
          onClick={() => onPick(unit.position)}
        >
          {lit === unit.position ? (
            <m.span className="unit-fill" layoutId="unit-fill" transition={spring.tactile} />
          ) : null}
          <StatusMark key={unit.code} status={unit.status} className="unit-mark" />
          <span className="unit-code">
            <Reel value={level} digits={2} />
            {unit.position}
          </span>
          <span key={`${unit.code}-state`} className="unit-state">
            {STATUS_LABEL[unit.status]}
          </span>
        </button>
      ))}
    </div>
  );
}
