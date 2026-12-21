"use client";

import { AnimatePresence, useTransform } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { Reel } from "@/components/ui/reel";
import { StatusMark } from "@/components/ui/status-mark";
import { duration, ease } from "@/lib/motion";
import {
  altitudeOf,
  availabilityText,
  horizonOf,
  STATUS_LABEL,
  TOWERS,
  type TowerId,
  twoDigits,
  unitsOn,
} from "./complex";
import { TowerSwitch } from "./tower-switch";
import type { Altitude } from "./use-altitude";

/** Desktop: the readings beside the building, on the deck's glass. */
export function Readings({ altitude, action }: { altitude: Altitude; action: ReactNode }) {
  const { level, active, tower } = altitude;
  const metres = useTransform(level, altitudeOf);
  const horizon = useTransform(level, horizonOf);

  return (
    <div className="hud glass backdrop-blur-xl alt-hud" role="group" aria-label="Selected floor">
      <div className="hud-level">
        <span className="hud-label">Level</span>{" "}
        <Reel value={level} digits={2} className="hud-numeral" />
        <span className="sr-only">{active}</span>
        <TowerMark tower={tower} />
      </div>

      <TowerSwitch altitude={altitude} scope="hud" className="alt-hud-switch" />

      <dl className="hud-rows data">
        <Row label="Altitude" reading={altitudeOf(active).toFixed(1)}>
          <Reel value={metres} digits={2} decimals={1} trim />
          <span> m</span>
        </Row>
        <Row label="Horizon" reading={horizonOf(active).toFixed(1)}>
          <Reel value={horizon} digits={2} decimals={1} trim />
          <span> km</span>
        </Row>
        <Row label="Tower">
          {tower} · levels 00–{twoDigits(TOWERS[tower].top)}
        </Row>
      </dl>

      <div className="hud-stock">
        <UnitMarks tower={tower} level={active} />
        <p className="hud-count">{availabilityText(tower, active)}</p>
      </div>
      <p className="alt-sample data">Sample availability</p>
      {action}
    </div>
  );
}

/** The tower's letter beside the level, turning over when the tower changes. */
function TowerMark({ tower }: { tower: TowerId }) {
  return (
    <span className="alt-hud-tower" aria-hidden="true">
      <AnimatePresence initial={false}>
        <m.span
          key={tower}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-60%", opacity: 0, transition: { duration: duration.panelExit, ease: ease.silkExit } }}
          transition={{ duration: duration.panel, ease: ease.architecturalReveal }}
        >
          {tower}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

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

function UnitMarks({ tower, level }: { tower: TowerId; level: number }) {
  const units = unitsOn(tower, level);
  if (units.length === 0) return <span />;
  return (
    <ul className="unit-marks alt-unit-marks data">
      {units.map((unit) => (
        <li key={unit.code} title={`${unit.code}: ${STATUS_LABEL[unit.status]}`}>
          <StatusMark status={unit.status} />
          <span className="sr-only">
            {unit.code} {STATUS_LABEL[unit.status]}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Phone: the same readings in one line of glass. */
export function ReadingsBar({ altitude }: { altitude: Altitude }) {
  const { level, active, tower } = altitude;
  const metres = useTransform(level, altitudeOf);
  return (
    <div className="hud-bar data glass backdrop-blur-xl alt-bar">
      <p>
        <span className="sr-only">
          Tower {tower}, level {active}, {altitudeOf(active).toFixed(1)} meters,{" "}
        </span>
        <span className="alt-bar-tower" aria-hidden="true">
          {tower}
        </span>
        <Dot />
        <span className="alt-bar-fl" aria-hidden="true">
          FL{" "}
        </span>
        <Reel value={level} digits={2} />
        <Dot />
        <Reel value={metres} digits={2} decimals={1} trim />
        <span aria-hidden="true">m</span>
        <Dot />
        <span className="hud-bar-count">{availabilityText(tower, active)}</span>
      </p>
      <span className="bar-marks" aria-hidden="true">
        {unitsOn(tower, active).map((unit) => (
          <StatusMark key={unit.code} status={unit.status} />
        ))}
      </span>
    </div>
  );
}

const Dot = () => (
  <span className="hud-dot" aria-hidden="true">
    ·
  </span>
);
