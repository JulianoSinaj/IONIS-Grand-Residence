"use client";

/**
 * Version 3: the building opens at the chosen level. Everything above it lifts
 * by three storeys, and the floor plates at that level lie open: one per tower
 * that reaches it, the chosen one in gold. Drag the building to move the cut, or
 * focus it and use the arrow keys.
 *
 * Each tower is drawn twice, below and above the cut. A copy is clipped by a
 * fixed polygon on a rider that climbs with the cut, while its drawing rides
 * back down by the same amount: the cut moves, the drawing stays, and both
 * moves are transforms.
 */
import { type MotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type PointerEvent, useMemo, useRef } from "react";
import {
  availableOn,
  box,
  describe,
  type Frame,
  heightOf,
  type Hit,
  hitBox,
  oblique,
  PAINTED,
  path,
  type Pt,
  reaches,
  share,
  STOREY,
  TOP,
  TOWERS,
  type TowerId,
  unitsOn,
  viewBox,
} from "./complex";
import { Body, flagObliqueAt, Ghost, TAGS_OBLIQUE, Tag, usePicker } from "./scene-oblique";
import { type Altitude, levelForKey } from "./use-altitude";

/** How far the upper part lifts, in metres: three storeys. */
const GAP = STOREY * 3;
export const CUT: Frame = { x: -4, y: -128, w: 78, h: 132 };

/** Height of a tower's cut: the ceiling of the chosen level, or its roof. */
const cutOf = (id: TowerId, value: number) =>
  (Math.min(TOWERS[id].top, Math.max(0, value)) + 1) * STOREY;

/** What lies under a point, given where the cut is. Nearest first, the lifted part before the rest. */
function hitCut(point: Pt, value: number): Hit | null {
  for (const id of [...PAINTED].reverse()) {
    const top = TOWERS[id].top;
    const at = Math.round(Math.min(top, Math.max(0, value)));
    const cut = cutOf(id, at);
    if (cut < heightOf(id)) {
      const upper = hitBox([point[0], point[1] + GAP], id, cut, heightOf(id));
      if (upper !== null) return { id, level: Math.max(upper, at + 1) };
    }
    const lower = hitBox(point, id, 0, cut);
    if (lower !== null) return { id, level: Math.min(lower, at) };
  }
  return null;
}

function clips(id: TowerId, frame: Frame) {
  const {
    x: [, x1],
    y: [y0, y1],
  } = TOWERS[id];
  const [fx, fy] = oblique(x1, y0, 0);
  const [kx, ky] = oblique(x1, y1, 0);
  const X = (x: number) => `${share.x(frame, x).toFixed(3)}%`;
  const Y = (y: number) => `${share.y(frame, y).toFixed(3)}%`;
  return {
    below: `polygon(-60% ${Y(fy)}, ${X(fx)} ${Y(fy)}, ${X(kx)} ${Y(ky)}, 160% ${Y(ky)}, 160% 500%, -60% 500%)`,
    above: `polygon(-60% -500%, 160% -500%, 160% ${Y(ky)}, ${X(kx)} ${Y(ky)}, ${X(fx)} ${Y(fy)}, -60% ${Y(fy)})`,
  };
}

type PlateState = "on" | "peer" | "roof";

function CutTower({
  id,
  frame,
  level,
  state,
  active,
  hovered,
}: {
  id: TowerId;
  frame: Frame;
  level: MotionValue<number>;
  state: PlateState;
  active: number;
  hovered: boolean;
}) {
  const top = TOWERS[id].top;
  const rise = useTransform(level, (value) => `${-share.h(frame, cutOf(id, value))}%`);
  const back = useTransform(level, (value) => `${share.h(frame, cutOf(id, value))}%`);
  const lifted = useTransform(level, (value) => `${-share.h(frame, cutOf(id, value) + GAP)}%`);
  const above = useTransform(level, (value) => Math.min(1, Math.max(0, top - value)));
  const clip = useMemo(() => clips(id, frame), [id, frame]);

  return (
    <>
      <m.div className="alt-rider" style={{ y: rise, clipPath: clip.below }}>
        <m.div className="alt-rider" style={{ y: back }}>
          <Body id={id} frame={frame} />
        </m.div>
      </m.div>
      <m.div className="alt-rider" style={{ y: rise }}>
        <Plate id={id} frame={frame} state={state} level={active} hovered={hovered} />
      </m.div>
      <m.div className="alt-rider" style={{ y: lifted, clipPath: clip.above, opacity: above }}>
        <m.div className="alt-rider" style={{ y: back }}>
          <Body id={id} frame={frame} />
        </m.div>
      </m.div>
      <m.div className="alt-rider" style={{ y: lifted, opacity: above }}>
        <Rim id={id} frame={frame} />
      </m.div>
    </>
  );
}

/** The floor plate at the cut: the chosen one in gold with its residences, the others open to a tap. */
function Plate({
  id,
  frame,
  state,
  level,
  hovered,
}: {
  id: TowerId;
  frame: Frame;
  state: PlateState;
  level: number;
  hovered: boolean;
}) {
  const {
    x: [x0, x1],
    y: [y0, y1],
  } = TOWERS[id];
  const face = useMemo(() => path(box(id, 0, 0).top), [id]);
  const count = TOWERS[id].units;
  const width = (x1 - x0) / count;
  const units = state === "on" ? unitsOn(id, level) : [];
  const dividers = useMemo(
    () =>
      Array.from({ length: count - 1 }, (_, index) => {
        const x = x0 + width * (index + 1);
        return path([oblique(x, y0 + 1.2, 0), oblique(x, y1 - 1.2, 0)], false);
      }).join(""),
    [count, width, x0, y0, y1],
  );

  return (
    <svg
      className="alt-layer alt-plate"
      data-tower={id}
      data-state={state}
      data-hover={hovered}
      data-free={state === "peer" && availableOn(id, level) > 0}
      viewBox={viewBox(frame)}
      aria-hidden="true"
      focusable="false"
    >
      <path className="alt-plate-roof" d={face} />
      <g className="alt-plate-peer">
        <path d={face} />
      </g>
      <g className="alt-plate-on">
        <path className="alt-band-halo" d={face} />
        <path className="alt-plate-fill" d={face} />
        <path className="alt-plate-walls" d={dividers} />
        {units.map((unit, index) => {
          const [cx, cy] = oblique(x0 + width * (index + 0.5), (y0 + y1) / 2, 0);
          return (
            <circle
              key={unit.code}
              className="alt-plate-unit"
              data-status={unit.status}
              cx={cx}
              cy={cy}
              r={0.85}
            />
          );
        })}
        <path className="alt-band-edge" d={face} />
      </g>
    </svg>
  );
}

/** The lifted part's lower edge: the drawing above the cut has no floor of its own. */
function Rim({ id, frame }: { id: TowerId; frame: Frame }) {
  const d = useMemo(() => {
    const { front, side } = box(id, 0, 0);
    return path([front[0], front[1], side[1]], false);
  }, [id]);
  return (
    <svg className="alt-layer" viewBox={viewBox(frame)} aria-hidden="true" focusable="false">
      <path className="alt-edges" d={d} />
    </svg>
  );
}

/** A tower's letter rides with its roof. */
function CutTag({
  id,
  frame,
  level,
  on,
}: {
  id: TowerId;
  frame: Frame;
  level: MotionValue<number>;
  on: boolean;
}) {
  const top = TOWERS[id].top;
  const y = useTransform(
    level,
    (value) => `${-share.h(frame, GAP * Math.min(1, Math.max(0, top - value)))}%`,
  );
  return (
    <m.div className="alt-rider" style={{ y: id === "A" ? y : 0 }}>
      <Tag id={id} frame={frame} at={TAGS_OBLIQUE[id]} on={on} />
    </m.div>
  );
}

export function CutScene({ altitude }: { altitude: Altitude }) {
  const { level, active, tower } = altitude;
  const frame = CUT;
  const find = (point: Pt) => hitCut(point, level.get());
  const picker = usePicker(frame, find);
  const press = useRef<{ y: number; from: number; dragging: boolean } | null>(null);
  const dragged = useRef(false);
  const hover = picker.hover;
  // A plate hovered at the chosen level is a tower choice; anywhere else, a floor to go to.
  const onPlate = hover !== null && hover.level === active;

  function release(event: PointerEvent<HTMLDivElement>) {
    const grip = press.current;
    press.current = null;
    event.currentTarget.dataset.held = "false";
    if (grip?.dragging) {
      dragged.current = true;
      altitude.settle();
    }
  }

  return (
    <div className="alt-frame" data-frame="cut">
      {PAINTED.map((id) => (
        <CutTower
          key={id}
          id={id}
          frame={frame}
          level={level}
          active={active}
          state={id === tower ? "on" : reaches(id, active) ? "peer" : "roof"}
          hovered={onPlate && hover.id === id}
        />
      ))}
      {PAINTED.map((id) => (
        <CutTag key={id} id={id} frame={frame} level={level} on={id === tower} />
      ))}
      <Ghost
        frame={frame}
        hit={hover && !onPlate ? hover : null}
        outline={(hit) => cutOutline(hit, active)}
        flagAt={(hit) => {
          const [x, y] = flagObliqueAt(hit);
          return [x, y - liftOf(hit, active)];
        }}
      />
      <div
        className="alt-picker alt-surface"
        data-hit={hover !== null}
        data-held="false"
        aria-hidden="true"
        {...picker.handlers}
        onPointerDown={(event) => {
          if (event.pointerType === "touch" || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.dataset.held = "true";
          dragged.current = false;
          picker.clear();
          press.current = { y: event.clientY, from: level.get(), dragging: false };
        }}
        onPointerMove={(event) => {
          const grip = press.current;
          if (!grip) {
            picker.handlers.onPointerMove(event);
            return;
          }
          const moved = event.clientY - grip.y;
          if (!grip.dragging && Math.abs(moved) < 4) return;
          grip.dragging = true;
          const rect = event.currentTarget.getBoundingClientRect();
          altitude.follow(grip.from - moved / ((rect.height * STOREY) / frame.h));
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onClick={(event) => {
          if (dragged.current) {
            dragged.current = false;
            return;
          }
          const hit = picker.at(event);
          if (!hit) return;
          if (hit.level === active) altitude.pick(hit.id);
          else altitude.choose(hit.id, hit.level);
        }}
      />
      {/* On phones the level wheel does this job, so this one is not shown there. */}
      <div
        className="alt-cut-slider"
        role="slider"
        tabIndex={0}
        aria-label="Level"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={TOP}
        aria-valuenow={active}
        aria-valuetext={describe(tower, active)}
        onKeyDown={(event) => {
          const next = levelForKey(event.key, altitude.heading());
          if (next === null) return;
          event.preventDefault();
          altitude.goTo(next, "step");
        }}
      />
    </div>
  );
}

/** Floors above the cut stand three storeys higher while the building is open. */
const liftOf = ({ id, level }: Hit, active: number) =>
  level > active && reaches(id, active + 1) ? GAP : 0;

/** The outline of a floor as it stands with the building open. */
function cutOutline(hit: Hit, active: number): string {
  const lift = liftOf(hit, active);
  return path(box(hit.id, 0, STOREY).outline.map(([x, y]) => [x, y - lift] as const));
}
