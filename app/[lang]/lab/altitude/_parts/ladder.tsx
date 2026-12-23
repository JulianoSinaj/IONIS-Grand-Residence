"use client";

/**
 * Version 1's control: a stacking plan. One column per tower, as they stand
 * left to right, one row per level across all three, so a row is an altitude
 * and a column is a choice. Press a cell to go there; drag to climb; the gold
 * cell is the selection, the outlined ones the same level on the other towers.
 */
import { type MotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type PointerEvent, useRef, useState } from "react";
import {
  availableOn,
  describe,
  STANDING,
  TOP,
  TOWERS,
  type TowerId,
  twoDigits,
} from "./complex";
import { bandState, type BandState } from "./scene-oblique";
import { levelForKey, type Altitude } from "./use-altitude";

const ROWS = TOP + 1;
const NAMED = [0, 5, 10, 15, 20, 25, TOP];
const rowShare = (row: number) => (row / ROWS) * 100;

type Spot = { id: TowerId; row: number };

export function Ladder({ altitude }: { altitude: Altitude }) {
  const { level, active, tower } = altitude;
  const rows = useRef<HTMLDivElement>(null);
  const columns = useRef<Partial<Record<TowerId, HTMLDivElement | null>>>({});
  const press = useRef<{ y: number; dragging: boolean } | null>(null);
  const [hover, setHover] = useState<Spot | null>(null);
  const [held, setHeld] = useState(false);

  /** Column nearest the pointer, and the height under it, in rows. */
  const read = (event: PointerEvent<HTMLDivElement>) => {
    const box = rows.current?.getBoundingClientRect();
    const height = box ? ((box.bottom - event.clientY) / box.height) * ROWS : 0;
    let id: TowerId = tower;
    let nearest = Number.POSITIVE_INFINITY;
    for (const candidate of STANDING) {
      const column = columns.current[candidate]?.getBoundingClientRect();
      if (!column) continue;
      const distance = Math.max(column.left - event.clientX, event.clientX - column.right, 0);
      if (distance < nearest) {
        nearest = distance;
        id = candidate;
      }
    }
    return { id, value: height - 0.5, row: Math.min(TOP, Math.max(0, Math.floor(height))) };
  };
  const end = () => {
    if (press.current?.dragging) altitude.settle();
    press.current = null;
    setHeld(false);
  };

  return (
    <div
      className="alt-ladder"
      role="slider"
      tabIndex={0}
      aria-label="Level"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={TOP}
      aria-valuenow={active}
      aria-valuetext={describe(tower, active)}
      data-held={held}
      onKeyDown={(event) => {
        const next = levelForKey(event.key, altitude.heading());
        if (next === null) return;
        event.preventDefault();
        altitude.goTo(next, "step");
      }}
      onPointerDown={(event) => {
        if (press.current || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        press.current = { y: event.clientY, dragging: false };
        setHeld(true);
        setHover(null);
        const spot = read(event);
        altitude.choose(spot.id, spot.row);
      }}
      onPointerMove={(event) => {
        const spot = read(event);
        const grip = press.current;
        if (!grip) {
          if (event.pointerType === "mouse") {
            setHover((last) => (last?.id === spot.id && last.row === spot.row ? last : spot));
          }
          return;
        }
        if (!grip.dragging && Math.abs(event.clientY - grip.y) < 4) return;
        grip.dragging = true;
        altitude.follow(spot.value);
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onPointerLeave={() => setHover(null)}
    >
      <div ref={rows} className="alt-ladder-rows">
        <div className="alt-ladder-scale data" aria-hidden="true">
          {NAMED.map((row) => (
            <span key={row} style={{ bottom: `${rowShare(row + 0.5)}%` }} data-on={row === active}>
              {twoDigits(row)}
            </span>
          ))}
        </div>
        {STANDING.map((id) => (
          <div
            key={id}
            ref={(node) => {
              columns.current[id] = node;
            }}
            className="alt-ladder-column"
            data-tower={id}
            aria-hidden="true"
          >
            {Array.from({ length: TOWERS[id].top + 1 }, (_, row) => (
              <i
                key={row}
                className="alt-cell"
                data-free={row > 0 && availableOn(id, row) > 0}
                data-hover={hover?.id === id && hover.row === row}
                style={{ bottom: `${rowShare(row)}%` }}
              />
            ))}
            <Pick id={id} level={level} state={bandState(id, tower, active)} />
          </div>
        ))}
        <Altimeter level={level} />
      </div>
      <div className="alt-ladder-names data" aria-hidden="true">
        <span />
        {STANDING.map((id) => (
          <span key={id} data-on={id === tower}>
            {id}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The selection's cell in each column: gold where it is, outlined where the level also exists. */
function Pick({ id, level, state }: { id: TowerId; level: MotionValue<number>; state: BandState }) {
  const top = TOWERS[id].top;
  const y = useTransform(level, (value) => `${-rowShare(Math.min(top, Math.max(0, value)))}%`);
  return (
    <m.div className="alt-rider" style={{ y }}>
      <span className="alt-ladder-pick" data-state={state} />
    </m.div>
  );
}

/** One line across every column: the altitude itself. */
function Altimeter({ level }: { level: MotionValue<number> }) {
  const y = useTransform(level, (value) => `${-rowShare(value)}%`);
  return (
    <m.div className="alt-rider alt-ladder-ride" style={{ y }} aria-hidden="true">
      <span className="alt-ladder-line" />
    </m.div>
  );
}
