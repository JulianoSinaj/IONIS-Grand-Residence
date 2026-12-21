"use client";

/**
 * The three towers seen from the marina at three-quarters: shared by the
 * ladder (version 1) and the cut (version 3). Static drawings sit in layers of
 * one frame; whatever moves is a rider, a layer as tall as the frame moved by a
 * share of that height, so motion is transform only.
 */
import { type MotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { Fragment, type MouseEvent, type PointerEvent, useMemo, useRef, useState } from "react";
import {
  altitudeOf,
  box,
  type Frame,
  heightOf,
  hides,
  type Hit,
  hitOblique,
  oblique,
  PAINTED,
  path,
  type Pt,
  reaches,
  share,
  STOREY,
  toDrawing,
  TOWERS,
  type TowerId,
  twoDigits,
  viewBox,
} from "./complex";
import type { Altitude } from "./use-altitude";

export const OBLIQUE: Frame = { x: -4, y: -118, w: 78, h: 122 };

/* ── Paths ─────────────────────────────────────────────────────── */

export function bodyPaths(id: TowerId) {
  const top = TOWERS[id].top;
  const H = heightOf(id);
  const faces = box(id, 0, H);
  const floors: string[] = [];
  for (let floor = 1; floor <= top; floor += 1) {
    const { front, side } = box(id, 0, floor * STOREY);
    floors.push(path([front[3], front[2], side[2]], false));
  }
  const [f0, f1, k1, k1h, f1h, f0h] = faces.outline;
  const k0h = faces.top[3];
  return {
    front: path(faces.front),
    side: path(faces.side),
    top: path(faces.top),
    floors: floors.join(""),
    edges:
      path([f0, f1, k1, k1h, k0h, f0h]) + path([f1, f1h], false) + path([f0h, f1h, k1h], false),
  };
}

export function bandPaths(id: TowerId) {
  const faces = box(id, 0, STOREY);
  return {
    outline: path(faces.outline),
    faces: path(faces.front) + path(faces.side),
    edges: path(faces.outline) + path(faces.corner, false),
  };
}

/* ── Layers ────────────────────────────────────────────────────── */

type Layer = { frame: Frame };

/** A tower's mass and its lines, apart: an x-ray fades the mass and keeps the lines. */
export function Body({ id, frame, faded = false }: Layer & { id: TowerId; faded?: boolean }) {
  const d = useMemo(() => bodyPaths(id), [id]);
  return (
    <>
      <svg
        className="alt-layer alt-mass"
        data-tower={id}
        data-faded={faded}
        viewBox={viewBox(frame)}
        aria-hidden="true"
        focusable="false"
      >
        <path className="alt-front" d={d.front} />
        <path className="alt-side" d={d.side} />
        <path className="alt-roof" d={d.top} />
        <path className="alt-floors" d={d.floors} />
      </svg>
      <svg className="alt-layer alt-lines" viewBox={viewBox(frame)} aria-hidden="true" focusable="false">
        <path className="alt-edges" d={d.edges} />
      </svg>
    </>
  );
}

export type BandState = "on" | "peer" | "off";

export function bandState(id: TowerId, tower: TowerId, active: number): BandState {
  if (id === tower) return "on";
  return reaches(id, active) ? "peer" : "off";
}

/** How far up a tower's band rides: it stops at the tower's top floor and fades there. */
export function useRise(level: MotionValue<number>, frame: Frame, id: TowerId, extra = 0) {
  const top = TOWERS[id].top;
  return useTransform(
    level,
    (value) => `${-share.h(frame, Math.min(top, Math.max(0, value)) * STOREY + extra)}%`,
  );
}

/** The chosen floor in gold; the same level on the other towers, dashed. */
export function Band({
  id,
  frame,
  level,
  state,
}: Layer & { id: TowerId; level: MotionValue<number>; state: BandState }) {
  const y = useRise(level, frame, id);
  const d = useMemo(() => bandPaths(id), [id]);
  return (
    <m.div className="alt-rider alt-band" data-state={state} style={{ y }} aria-hidden="true">
      <svg className="alt-layer" viewBox={viewBox(frame)} focusable="false">
        <g className="alt-band-peer">
          <path d={d.outline} />
        </g>
        <g className="alt-band-on">
          <path className="alt-band-halo" d={d.outline} />
          <path className="alt-band-fill" d={d.faces} />
          <path className="alt-band-edge" d={d.edges} />
        </g>
      </svg>
    </m.div>
  );
}

/** Where each tower's letter sits: beside it, never over the drawing's lines. */
export const TAGS_OBLIQUE: Record<TowerId, Pt> = {
  A: [oblique(28, 33, heightOf("A"))[0], oblique(28, 33, heightOf("A"))[1] - 3.4],
  B: [-1.6, -26],
  C: [oblique(62, 17, 0)[0] + 2.4, -14],
};

export function Tag({ id, frame, at, on }: Layer & { id: TowerId; at: Pt; on: boolean }) {
  return (
    <span
      className="alt-tag data"
      data-on={on}
      style={{ left: `${share.x(frame, at[0])}%`, top: `${share.y(frame, at[1])}%` }}
      aria-hidden="true"
    >
      {id}
    </span>
  );
}

/* ── Hover and pick ────────────────────────────────────────────── */

/** The floor you would go to, dashed, with its reading. */
export function Ghost({
  frame,
  hit,
  outline,
  flagAt,
}: Layer & { hit: Hit | null; outline: (hit: Hit) => string; flagAt: (hit: Hit) => Pt }) {
  const [last, setLast] = useState<Hit>({ id: "B", level: 0 });
  if (hit && (hit.id !== last.id || hit.level !== last.level)) setLast(hit);
  const flag = flagAt(last);

  return (
    <div
      className="alt-rider alt-ghost"
      data-shown={hit !== null}
      style={{ transform: `translateY(${-share.h(frame, last.level * STOREY)}%)` }}
      aria-hidden="true"
    >
      <svg className="alt-layer" viewBox={viewBox(frame)} focusable="false">
        <path className="alt-ghost-line" d={outline(last)} />
      </svg>
      <span
        className="ghost-flag data glass backdrop-blur-xl alt-ghost-flag"
        style={{ left: `${share.x(frame, flag[0])}%`, top: `${share.y(frame, flag[1])}%` }}
      >
        {`${last.id} · ${twoDigits(last.level)} `}
        <b>{altitudeOf(last.level).toFixed(1)} m</b>
      </span>
    </div>
  );
}

/** Pointer over the drawing → a floor of a tower. The rail or the ladder is its keyboard twin. */
export function usePicker(frame: Frame, find: (point: Pt) => Hit | null) {
  const rect = useRef<DOMRect | null>(null);
  const [hover, setHover] = useState<Hit | null>(null);
  const at = (event: MouseEvent<HTMLElement>) => {
    rect.current ??= event.currentTarget.getBoundingClientRect();
    return find(toDrawing(frame, rect.current, event.clientX, event.clientY));
  };
  return {
    hover,
    at,
    clear: () => setHover(null),
    handlers: {
      onPointerEnter: () => {
        rect.current = null;
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== "mouse") return;
        const hit = at(event);
        setHover((last) =>
          last?.id === hit?.id && last?.level === hit?.level ? last : hit,
        );
      },
      onPointerLeave: () => {
        rect.current = null;
        setHover(null);
      },
    },
  };
}

/** The flag sits left of the floor's front face, clear of the readings on the right. */
export const flagObliqueAt = ({ id }: Hit): Pt => {
  const {
    x: [x0],
    y: [y0],
  } = TOWERS[id];
  const [x, y] = oblique(x0, y0, STOREY / 2);
  return [x - 1.4, y];
};
const outlineObliqueAt = ({ id }: Hit) => bandPaths(id).outline;

/* ── Version 1: the drawing beside the ladder ──────────────────── */

export function ObliqueScene({ altitude }: { altitude: Altitude }) {
  const { level, active, tower } = altitude;
  const frame = OBLIQUE;
  const picker = usePicker(frame, hitOblique);
  const hover = picker.hover;
  const same = hover?.id === tower && hover.level === active;

  return (
    <div className="alt-frame" data-frame="oblique">
      {PAINTED.map((id) => (
        <Fragment key={id}>
          <Body id={id} frame={frame} faded={hides(id, tower, active)} />
          <Band id={id} frame={frame} level={level} state={bandState(id, tower, active)} />
        </Fragment>
      ))}
      {PAINTED.map((id) => (
        <Tag key={id} id={id} frame={frame} at={TAGS_OBLIQUE[id]} on={id === tower} />
      ))}
      <Ghost
        frame={frame}
        hit={same ? null : hover}
        outline={outlineObliqueAt}
        flagAt={flagObliqueAt}
      />
      <div
        className="alt-picker"
        data-hit={hover !== null}
        aria-hidden="true"
        {...picker.handlers}
        onClick={(event) => {
          const hit = picker.at(event);
          if (hit) altitude.choose(hit.id, hit.level);
        }}
      />
    </div>
  );
}
