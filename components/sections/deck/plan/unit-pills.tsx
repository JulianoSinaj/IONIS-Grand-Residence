"use client";

import type { MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useCopy } from "@/components/copy/copy-provider";
import { Reel } from "@/components/ui/reel";
import { StatusMark } from "@/components/ui/status-mark";
import { type Position, type Unit } from "@/lib/building";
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
  const copy = useCopy("plan");
  const { status, typology, sample, level: levelWord } = useCopy("deck");
  if (units.length === 0) {
    return <p className="unit-none glass backdrop-blur-xl">{copy.none}</p>;
  }
  return (
    <div className="units glass backdrop-blur-xl" role="group" aria-label={`${copy.onFloor}. ${sample}.`}>
      <p className="units-sample" aria-hidden="true">
        {sample}
      </p>
      {units.map((unit) => (
        <button
          key={unit.position}
          type="button"
          className="unit-pill"
          data-unit={unit.position}
          data-lit={lit === unit.position}
          aria-pressed={picked === unit.position}
          aria-label={`${unit.code}, ${status[unit.status]}, ${typology[unit.typology]}, ${levelWord} ${unit.level}`}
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
            {status[unit.status]}
          </span>
        </button>
      ))}
    </div>
  );
}
