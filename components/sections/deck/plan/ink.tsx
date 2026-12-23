"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useCopy } from "@/components/copy/copy-provider";
import { type View, ViewCone } from "@/components/sections/deck/plan/view-cone";
import type { Position, Unit, ZoneId } from "@/lib/building";
import { duration, ease } from "@/lib/motion";
import { plateOf } from "@/lib/plan/plates";
import { AXES, DIMENSIONS, MARINA, VIEW_BOX } from "@/lib/plan/sheet";
import { aimed } from "@/lib/pointer";

type InkProps = {
  zone: ZoneId;
  units: readonly Unit[];
  lit: Position | null;
  view: View;
  reach: number;
  onPoint: (position: Position | null) => void;
  onPick: (position: Position) => void;
};

/** The drawing itself, back to front: sea, light, grid, slab, rooms, walls. */
export function Ink({ zone, units, lit, view, reach, onPoint, onPick }: InkProps) {
  const { sea } = useCopy("plan");
  return (
    <svg className="ink" viewBox={VIEW_BOX} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="grid-metre" width="1" height="1" patternUnits="userSpaceOnUse">
          <path d="M0 0H1M0 0V1" className="ink-grid" />
        </pattern>
        <pattern id="grid-five" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 0H5M0 0V5" className="ink-grid" data-grid="five" />
        </pattern>
        <pattern id="hatch-reserved" width="0.7" height="0.7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V0.7" className="hatch" />
        </pattern>
        <pattern id="hatch-sold" width="0.9" height="0.9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V0.9M0 0H0.9" className="hatch" />
        </pattern>
        <linearGradient id="tide" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="64">
          <stop offset="0" stopColor="var(--plan-sea)" stopOpacity="0" />
          <stop offset="0.16" stopColor="var(--plan-sea)" stopOpacity="0.62" />
          <stop offset="1" stopColor="var(--plan-sea)" stopOpacity="0.12" />
        </linearGradient>
        {/* Light comes in from the terrace and thins toward the corridor. */}
        <linearGradient id="lamplight" gradientUnits="userSpaceOnUse" x1="0" y1="23" x2="0" y2="0">
          <stop offset="0" stopColor="var(--plan-lamp)" stopOpacity="0.62" />
          <stop offset="0.35" stopColor="var(--plan-lamp)" stopOpacity="0.34" />
          <stop offset="1" stopColor="var(--plan-lamp)" stopOpacity="0.14" />
        </linearGradient>
        <path id="sea-name" d="M2.5 33.2C9 35.6 14 34.4 19 33.4S29 32.4 34 34.4" />
      </defs>

      <rect x="-60" y="-60" width="155" height="160" fill="url(#grid-metre)" />
      <rect x="-60" y="-60" width="155" height="160" fill="url(#grid-five)" />

      <AnimatePresence initial={false}>
        <m.g key={zone} {...fade}>
          {plateOf(zone).ripples.map((d) => (
            <path key={d} d={d} className="ink-ripple" />
          ))}
        </m.g>
      </AnimatePresence>
      <g className="ink-marina">
        <path d={MARINA.quays} />
        <path d={MARINA.boats} />
      </g>
      <text className="ink-sea">
        <textPath href="#sea-name" startOffset="50%" textAnchor="middle">
          {sea}
        </textPath>
      </text>

      <ViewCone view={view} lit={lit !== null} reach={reach} />
      <Axes />

      <AnimatePresence initial={false}>
        <m.g key={zone} {...fade}>
          <Plate zone={zone} units={units} lit={lit} onPoint={onPoint} onPick={onPick} />
        </m.g>
      </AnimatePresence>
    </svg>
  );
}

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: duration.panelExit, ease: ease.silkExit },
};

function Axes() {
  return (
    <g className="ink-axes">
      <path className="ink-axis" d={AXES.lines} />
      <path className="ink-dimension" d={DIMENSIONS.lines} />
      <g className="ink-lettering">
        {[...AXES.columns, ...AXES.rows].map(({ at: [x, y], name }) => (
          <g key={name} transform={`translate(${x} ${y})`}>
            <circle r={AXES.radius} />
            <text dominantBaseline="central" textAnchor="middle">
              {name}
            </text>
          </g>
        ))}
        {DIMENSIONS.figures.map(({ at: [x, y], text, upright }) => (
          <text
            key={`${x}-${y}`}
            transform={`translate(${x} ${y})${upright ? " rotate(-90)" : ""}`}
            textAnchor="middle"
          >
            {text}
          </text>
        ))}
      </g>
    </g>
  );
}

type PlateProps = Omit<InkProps, "view" | "reach">;

function Plate({ zone, units, lit, onPoint, onPick }: PlateProps) {
  const { rooms } = useCopy("plan");
  const plate = plateOf(zone);
  const plans = plate.units.flatMap((plan) => {
    const unit = units.find(({ position }) => position === plan.position);
    return unit ? [{ plan, unit }] : [];
  });

  return (
    <>
      <g className="ink-halo">
        <path d={plate.slab} strokeWidth="4.2" />
        <path d={plate.slab} strokeWidth="2.7" />
        <path d={plate.slab} strokeWidth="1.3" />
      </g>
      <path className="ink-slab" d={plate.slab} />
      {plans.map(({ plan, unit }) =>
        unit.status === "available" ? (
          <path
            key={unit.code}
            className="ink-wash"
            d={plan.outline}
            fill="url(#lamplight)"
            data-lit={lit === unit.position}
          />
        ) : null,
      )}
      <path className="ink-water" d={plate.water} />
      <g className="ink-fine">
        <path d={plate.garden} opacity="0.62" />
        <path d={plate.loose} opacity="0.66" />
        <path d={plate.fixed} opacity="0.6" />
      </g>
      <path className="ink-door" d={plate.door} />
      {plans.map(({ plan, unit }) =>
        unit.status === "available" ? null : (
          <g key={unit.code} className="ink-taken" data-status={unit.status} data-lit={lit === unit.position}>
            <path d={plan.outline} className="ink-veil" />
            <path d={plan.outline} fill={`url(#hatch-${unit.status})`} />
          </g>
        ),
      )}
      <path className="ink-edge" d={plate.part} />
      <path className="ink-edge ink-edge-wall" d={plate.wall} />
      <path className="ink-part" d={plate.part} />
      <path className="ink-wall" d={plate.wall} />
      <path className="ink-glass" d={plate.glass} />
      <path className="ink-glass" d={plate.posts} />
      <path className="ink-glass ink-balustrade" d={plate.balustrade} />
      <g className="ink-rooms">
        {plate.rooms.map(({ name, at: [x, y] }) => (
          <text key={`${x}-${y}`} x={x} y={y} textAnchor="middle" dominantBaseline="middle">
            {rooms[name]}
          </text>
        ))}
      </g>
      {plans.map(({ plan, unit }) => (
        <g key={unit.position} className="ink-glow" data-lit={lit === unit.position}>
          <path d={plan.outline} data-glow="wide" />
          <path d={plan.outline} data-glow="soft" />
          <path d={plan.outline} data-glow="line" />
        </g>
      ))}
      {plans.map(({ plan, unit }) => (
        <path
          key={unit.position}
          className="ink-hit"
          d={plan.outline}
          data-cursor="link"
          onPointerMove={(event) => {
            if (aimed(event)) onPoint(unit.position);
          }}
          onPointerLeave={() => onPoint(null)}
          onClick={() => onPick(unit.position)}
        />
      ))}
    </>
  );
}
