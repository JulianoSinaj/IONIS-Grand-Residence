"use client";

import { useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useDeckWords } from "@/components/sections/deck/words";
import { Reel } from "@/components/ui/reel";
import { StatusMark } from "@/components/ui/status-mark";
import type { Altimeter } from "@/hooks/use-altimeter";
import { altitudeOf, unitsOn, zoneOf } from "@/lib/building";

/** Desktop: the floor in four facts, and the way in. */
export function Telemetry({ altimeter, action }: { altimeter: Altimeter; action: ReactNode }) {
  const { level, active } = altimeter;
  const altitude = useTransform(level, altitudeOf);
  const { copy, altitude: read, homes } = useDeckWords();

  return (
    <div className="hud glass backdrop-blur-xl" role="group" aria-label={copy.chosen}>
      <p className="hud-level">
        <span>{copy.level} </span>
        <Reel value={level} digits={2} />
        <span className="sr-only">{active}</span>
      </p>
      <p className="hud-zone">{copy.zones[zoneOf(active).id].short}</p>

      <dl className="hud-rows">
        <div>
          <dt>{copy.height}</dt>
          <dd>
            <span className="sr-only">{read(active)}</span>
            <Reel value={altitude} digits={2} decimals={1} trim />
            <span> m</span>
          </dd>
        </div>
        <div>
          <dt>{copy.view}</dt>
          <dd>{copy.viewOf}</dd>
        </div>
        <div>
          <dt>{copy.homes}</dt>
          <dd>{homes(active)}</dd>
        </div>
      </dl>
      <p className="hud-sample">{copy.sample}</p>
      {action}
    </div>
  );
}

type TelemetryBarProps = {
  altimeter: Altimeter;
  /** What sits at the far end. Availability marks, unless the stage needs controls there. */
  children?: ReactNode;
};

/** Phone: the same readings in one line of glass. */
export function TelemetryBar({ altimeter, children }: TelemetryBarProps) {
  const { level, active } = altimeter;
  const altitude = useTransform(level, altitudeOf);
  const { copy, describe, availability } = useDeckWords();
  return (
    <div className="hud-bar data glass backdrop-blur-xl">
      <p>
        <span className="sr-only">
          {describe(active)},{" "}
        </span>
        <span aria-hidden="true">{copy.fl} </span>
        <Reel value={level} digits={2} />
        <Dot />
        <Reel value={altitude} digits={2} decimals={1} trim />
        <span aria-hidden="true">m</span>
        <Dot />
        <span className="hud-bar-count">{availability(active)}</span>
      </p>
      {children ?? <BarMarks level={active} />}
    </div>
  );
}

const Dot = () => (
  <span className="hud-dot" aria-hidden="true">
    ·
  </span>
);

function BarMarks({ level }: { level: number }) {
  const units = unitsOn(level);
  return (
    <span className="bar-marks" aria-hidden="true">
      {units.map((unit) => (
        <StatusMark key={unit.position} status={unit.status} />
      ))}
    </span>
  );
}

