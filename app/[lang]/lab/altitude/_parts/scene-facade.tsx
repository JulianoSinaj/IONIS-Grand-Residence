"use client";

/**
 * Version 2: the deck as it is today, with three towers in it. A flat front
 * elevation, so every level is one height across all three: one rail, one gold
 * line from edge to edge of the stage, and the water under it.
 */
import { animate, type MotionValue, useMotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { Fragment, type PointerEvent, useMemo, useRef, useState } from "react";
import { Reel } from "@/components/ui/reel";
import { duration, ease } from "@/lib/motion";
import {
  CAPS,
  describe,
  type Frame,
  heightOf,
  hides,
  type Hit,
  LEVELS,
  PAINTED,
  path,
  type Pt,
  share,
  STOREY,
  TOP,
  TOWERS,
  type TowerId,
  twoDigits,
  viewBox,
} from "./complex";
import { type BandState, bandState, Ghost, Tag, usePicker } from "./scene-oblique";
import { levelForKey, type Altitude } from "./use-altitude";

export const FACADE: Frame = { x: -3, y: -109, w: 68, h: 111 };

/** Front elevation: x across, height up. */
const front = (x: number, z: number): Pt => [x, -z];

function rect(id: TowerId, z0: number, z1: number): readonly Pt[] {
  const {
    x: [x0, x1],
  } = TOWERS[id];
  return [front(x0, z0), front(x1, z0), front(x1, z1), front(x0, z1)];
}

/** The top edge of a level, as a share of the frame: rail ticks, the handle and the gold line sit on it. */
const edgeOf = (value: number) => share.y(FACADE, -(value + 1) * STOREY);

function hitFacade([x, y]: Pt): Hit | null {
  for (const id of [...PAINTED].reverse()) {
    const {
      x: [x0, x1],
      top,
    } = TOWERS[id];
    const z = -y;
    if (x >= x0 && x <= x1 && z >= 0 && z <= heightOf(id)) {
      return { id, level: Math.min(top, Math.max(0, Math.floor(z / STOREY))) };
    }
  }
  return null;
}

function FacadeBody({ id, faded }: { id: TowerId; faded: boolean }) {
  const d = useMemo(() => {
    const floors: string[] = [];
    for (let floor = 1; floor <= TOWERS[id].top; floor += 1) {
      const [, , right, left] = rect(id, 0, floor * STOREY);
      floors.push(path([left, right], false));
    }
    return { face: path(rect(id, 0, heightOf(id))), floors: floors.join("") };
  }, [id]);
  return (
    <>
      <svg
        className="alt-layer alt-mass"
        data-tower={id}
        data-faded={faded}
        viewBox={viewBox(FACADE)}
        aria-hidden="true"
        focusable="false"
      >
        <path className="alt-front" d={d.face} />
        <path className="alt-floors" d={d.floors} />
      </svg>
      <svg className="alt-layer alt-lines" viewBox={viewBox(FACADE)} aria-hidden="true" focusable="false">
        <path className="alt-edges" d={d.face} />
      </svg>
    </>
  );
}

function FacadeBand({ id, level, state }: { id: TowerId; level: MotionValue<number>; state: BandState }) {
  const top = TOWERS[id].top;
  const y = useTransform(
    level,
    (value) => `${-share.h(FACADE, Math.min(top, Math.max(0, value)) * STOREY)}%`,
  );
  const d = useMemo(() => path(rect(id, 0, STOREY)), [id]);
  return (
    <m.div className="alt-rider alt-band" data-state={state} style={{ y }} aria-hidden="true">
      <svg className="alt-layer" viewBox={viewBox(FACADE)} focusable="false">
        <g className="alt-band-peer">
          <path d={d} />
        </g>
        <g className="alt-band-on">
          <path className="alt-band-halo" d={d} />
          <path className="alt-band-fill" d={d} />
          <path className="alt-band-edge" d={d} />
        </g>
      </svg>
    </m.div>
  );
}

const TAGS_FACADE: Record<TowerId, Pt> = {
  A: [28, -(heightOf("A") + 3.4)],
  B: [-1.7, -25.5],
  C: [63.7, -11.9],
};

const outlineAt = ({ id }: Hit) => path(rect(id, 0, STOREY));
const flagAt = ({ id }: Hit): Pt => [TOWERS[id].x[0] - 1.4, -STOREY / 2];

export function FacadeScene({ altitude }: { altitude: Altitude }) {
  const { level, active, tower } = altitude;
  const picker = usePicker(FACADE, hitFacade);
  const hover = picker.hover;
  const same = hover?.id === tower && hover.level === active;

  return (
    <>
      <Water />
      <div className="alt-frame" data-frame="facade">
        {PAINTED.map((id) => (
          <Fragment key={id}>
            <FacadeBody id={id} faded={hides(id, tower, active)} />
            <FacadeBand id={id} level={level} state={bandState(id, tower, active)} />
          </Fragment>
        ))}
        {PAINTED.map((id) => (
          <Tag key={id} id={id} frame={FACADE} at={TAGS_FACADE[id]} on={id === tower} />
        ))}
        <Ghost frame={FACADE} hit={same ? null : hover} outline={outlineAt} flagAt={flagAt} />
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
        <Rail altitude={altitude} />
      </div>
      <GoldLine level={level} />
    </>
  );
}

/** From one edge of the stage to the other, on the chosen level. */
function GoldLine({ level }: { level: MotionValue<number> }) {
  const y = useTransform(level, (value) => `${edgeOf(value)}%`);
  return (
    <div className="horizon alt-horizon" aria-hidden="true">
      <m.div className="rider" style={{ y }}>
        <span className="slice-line" />
      </m.div>
    </div>
  );
}

/** Still water below the ground line, carrying the building's reflection. */
function Water() {
  return (
    <div className="alt-water" aria-hidden="true">
      <div className="alt-mirror">
        {PAINTED.map((id) => (
          <svg key={id} className="alt-layer alt-mass" data-tower={id} viewBox={viewBox(FACADE)} focusable="false">
            <path className="alt-front" d={path(rect(id, 0, heightOf(id)))} />
          </svg>
        ))}
      </div>
    </div>
  );
}

/* ── Rail ──────────────────────────────────────────────────────── */

const NAMED = new Set([0, 5, 10, 15, 20, 25, TOP]);

/**
 * The elevation rail, as on the deck: its ticks share the floor lines, they
 * lean out toward the pointer, and a drag tracks it 1:1, then settles.
 */
function Rail({ altitude }: { altitude: Altitude }) {
  const { level, active, tower } = altitude;
  const [hover, setHover] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const press = useRef<{ y: number; dragging: boolean } | null>(null);
  const pointer = useMotionValue(0);
  const pull = useMotionValue(0);

  /** Height under the pointer, in levels: continuous for a drag, the storey itself for a click. */
  const under = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const z = -(FACADE.y + ((event.clientY - rect.top) / rect.height) * FACADE.h);
    return z / STOREY;
  };
  const storey = (value: number) => Math.min(TOP, Math.max(0, Math.floor(value)));
  const lean = (to: 0 | 1) => animate(pull, to, { duration: duration.hover, ease: ease.touch });
  const end = () => {
    if (press.current?.dragging) altitude.settle();
    press.current = null;
    setHeld(false);
  };

  return (
    <div
      className="alt-rail"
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
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") lean(1);
      }}
      onPointerLeave={() => {
        lean(0);
        setHover(null);
      }}
      onPointerDown={(event) => {
        if (press.current || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        press.current = { y: event.clientY, dragging: false };
        setHeld(true);
        setHover(null);
        altitude.goTo(storey(under(event)));
      }}
      onPointerMove={(event) => {
        const value = under(event);
        pointer.set(value - 1);
        const grip = press.current;
        if (!grip) {
          if (event.pointerType === "mouse") setHover(storey(value));
          return;
        }
        if (!grip.dragging && Math.abs(event.clientY - grip.y) < 4) return;
        grip.dragging = true;
        altitude.follow(value - 1);
      }}
      onPointerUp={end}
      onPointerCancel={end}
    >
      {LEVELS.map((floor) => (
        <Tick key={floor} floor={floor} reached={floor <= active} pointer={pointer} pull={pull} />
      ))}
      <Handle level={level} />
      <RailGhost floor={hover === active ? null : hover} />
    </div>
  );
}

type TickProps = {
  floor: number;
  reached: boolean;
  pointer: MotionValue<number>;
  pull: MotionValue<number>;
};

function Tick({ floor, reached, pointer, pull }: TickProps) {
  const scaleX = useTransform(() => {
    const away = (pointer.get() - floor) / 2.1;
    return 1 + pull.get() * 1.25 * Math.exp(-away * away);
  });
  const cap = CAPS.get(floor);
  return (
    <span
      className="rail-tick alt-rail-tick"
      data-reached={reached}
      data-boundary={cap !== undefined}
      style={{ top: `${edgeOf(floor)}%` }}
    >
      <m.i style={{ scaleX }} />
      {NAMED.has(floor) ? <span className="rail-number data">{twoDigits(floor)}</span> : null}
      {cap ? <span className="alt-rail-cap data">{cap}</span> : null}
    </span>
  );
}

function Handle({ level }: { level: MotionValue<number> }) {
  const y = useTransform(level, (value) => `${edgeOf(value)}%`);
  return (
    <m.div className="rider rail-rider" style={{ y }}>
      <span className="rail-handle">
        <i />
        <Reel value={level} digits={2} className="rail-level" />
      </span>
    </m.div>
  );
}

function RailGhost({ floor }: { floor: number | null }) {
  const [last, setLast] = useState(0);
  if (floor !== null && floor !== last) setLast(floor);
  return (
    <div
      className="rider ghost"
      data-shown={floor !== null}
      style={{ transform: `translateY(${edgeOf(last)}%)` }}
      aria-hidden="true"
    >
      <span className="ghost-line" />
      <span className="ghost-flag data glass backdrop-blur-xl">
        {`Level ${twoDigits(last)} `}
        <b>{(last * STOREY).toFixed(1)} m</b>
      </span>
    </div>
  );
}
