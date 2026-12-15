"use client";

import { useTransform } from "motion/react";
import type { ReactNode } from "react";
import { Compass } from "@/components/sections/deck/compass";
import { Reel } from "@/components/ui/reel";
import { StatusMark } from "@/components/ui/status-mark";
import type { Altimeter } from "@/hooks/use-altimeter";
import {
  altitudeOf,
  availabilityText,
  horizonOf,
  STATUS_LABEL,
  twoDigits,
  unitsOn,
  zoneOf,
} from "@/lib/building";

/** Desktop: the readings beside the tower, on glass the horizon passes behind. */
export function Telemetry({ altimeter, action }: { altimeter: Altimeter; action: ReactNode }) {
  const { level, active } = altimeter;
  const altitude = useTransform(level, altitudeOf);
  const horizon = useTransform(level, horizonOf);
  const zone = zoneOf(active);

  return (
    <div className="hud glass backdrop-blur-xl" role="group" aria-label="Level telemetry">
      <div className="hud-level">
        <span className="hud-label">Level</span>{" "}
        <Reel value={level} digits={2} className="hud-numeral" />
        <span className="sr-only">{active}</span>
        <Compass bearing={225} className="hud-compass" />
      </div>

      <dl className="hud-rows data">
        <Row label="Altitude" reading={altitudeOf(active).toFixed(1)}>
          <Reel value={altitude} digits={2} decimals={1} trim />
          <span> m</span>
        </Row>
        <Row label="Zone">{zone.short}</Row>
        <Row label="Orientation">
          225° SW
          <br />
          Marina &amp; Ionian Sea
        </Row>
        <Row label="Horizon" reading={horizonOf(active).toFixed(1)}>
          <Reel value={horizon} digits={2} decimals={1} trim />
          <span> km</span>
        </Row>
      </dl>

      <div className="hud-stock">
        <UnitMarks level={active} />
        <p className="hud-count">{availabilityText(active)}</p>
      </div>
      {action}
    </div>
  );
}

/** `reading` is the number a reel in `children` shows, as text. */
type RowProps = { label: string; children: ReactNode; reading?: string };

function Row({ label, children, reading }: RowProps) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {reading ? <span className="sr-only">{reading}</span> : null}
        {children}
      </dd>
    </div>
  );
}

function UnitMarks({ level }: { level: number }) {
  const units = unitsOn(level);
  if (units.length === 0) return null;
  return (
    <ul className="unit-marks data">
      {units.map((unit) => (
        <li key={unit.position} title={`${unit.code}: ${STATUS_LABEL[unit.status]}`}>
          <StatusMark status={unit.status} />
          {unit.position}
          <span className="sr-only"> {STATUS_LABEL[unit.status]}</span>
        </li>
      ))}
    </ul>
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

