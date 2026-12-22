"use client";

import { useTransform } from "motion/react";
import type { ReactNode } from "react";
import { Reel } from "@/components/ui/reel";
import { StatusMark } from "@/components/ui/status-mark";
import type { Altimeter } from "@/hooks/use-altimeter";
import {
  altitudeOf,
  availabilityText,
  availableOn,
  twoDigits,
  unitsOn,
  zoneOf,
} from "@/lib/building";

/** Desktop: the floor in four facts, and the way in. */
export function Telemetry({ altimeter, action }: { altimeter: Altimeter; action: ReactNode }) {
  const { level, active } = altimeter;
  const altitude = useTransform(level, altitudeOf);
  const homes = unitsOn(active).length;

  return (
    <div className="hud glass backdrop-blur-xl" role="group" aria-label="Chosen level">
      <p className="hud-level">
        <span>Level </span>
        <Reel value={level} digits={2} />
        <span className="sr-only">{active}</span>
      </p>
      <p className="hud-zone">{zoneOf(active).short}</p>

      <dl className="hud-rows">
        <div>
          <dt>Height</dt>
          <dd>
            <span className="sr-only">{altitudeOf(active).toFixed(1)}</span>
            <Reel value={altitude} digits={2} decimals={1} trim />
            <span> m</span>
          </dd>
        </div>
        <div>
          <dt>View</dt>
          <dd>Marina and Ionian Sea</dd>
        </div>
        <div>
          <dt>Homes</dt>
          <dd>{homes > 0 ? `${availableOn(active)} of ${homes} available` : "None, public level"}</dd>
        </div>
      </dl>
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
  return (
    <div className="hud-bar data glass backdrop-blur-xl">
      <p>
        <span className="sr-only">
          Level {twoDigits(active)}, {altitudeOf(active).toFixed(1)} meters,{" "}
        </span>
        <span aria-hidden="true">FL </span>
        <Reel value={level} digits={2} />
        <Dot />
        <Reel value={altitude} digits={2} decimals={1} trim />
        <span aria-hidden="true">m</span>
        <Dot />
        <span className="hud-bar-count">{availabilityText(active)}</span>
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

