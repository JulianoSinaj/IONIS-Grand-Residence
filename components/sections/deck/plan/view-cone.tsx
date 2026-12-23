"use client";

import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { compassIndex } from "@/lib/building";
import { spring } from "@/lib/motion";
import { onBearing, type Point } from "@/lib/plan/geometry";
import { PROTRACTOR } from "@/lib/plan/sheet";

export type View = { eye: Point; bearing: number; spread: number };

type ViewConeProps = {
  view: View;
  lit: boolean;
  /** How far down the sheet the protractor reaches, in metres. */
  reach: number;
};

/**
 * What the sea side sees. The wedge is two turning half-planes, one inside the
 * other, so bearing, spread and position are plain transforms: the cone swings
 * from terrace to terrace and can be interrupted anywhere on the way.
 */
export function ViewCone({ view, lit, reach }: ViewConeProps) {
  const { eye, bearing, spread } = view;
  const [toX, toY] = eye;
  const still = useReducedMotion();
  const { compass } = useCopy("deck");
  const x = useMotionValue(toX);
  const y = useMotionValue(toY);
  const turn = useMotionValue(bearing - 225);
  const open = useMotionValue(0);
  const reached = useMotionValue(reach);
  const arm = useRef<SVGGElement>(null);
  const near = useRef<SVGGElement>(null);
  const far = useRef<SVGGElement>(null);
  const dial = useRef<SVGGElement>(null);
  const ring = useRef<SVGGElement>(null);
  const first = useRef<SVGLineElement>(null);
  const last = useRef<SVGLineElement>(null);

  const draw = () => {
    const half = open.get() / 2;
    const angle = turn.get();
    arm.current?.setAttribute("transform", `translate(${x.get()} ${y.get()}) rotate(${angle})`);
    near.current?.setAttribute("transform", `rotate(${-half})`);
    far.current?.setAttribute("transform", `rotate(${half * 2})`);
    dial.current?.setAttribute("transform", `rotate(${-half - angle})`);
    ring.current?.setAttribute("transform", `scale(${reached.get() - y.get()})`);
    first.current?.setAttribute("transform", `rotate(${-half})`);
    last.current?.setAttribute("transform", `rotate(${half})`);
  };
  useMotionValueEvent(x, "change", draw);
  useMotionValueEvent(y, "change", draw);
  useMotionValueEvent(turn, "change", draw);
  useMotionValueEvent(open, "change", draw);
  useMotionValueEvent(reached, "change", draw);

  /* It opens last, once the sheet has unfolded. */
  useEffect(() => {
    if (still) {
      x.jump(toX);
      y.jump(toY);
      turn.jump(bearing - 225);
      open.jump(spread);
      return;
    }
    const wait = open.get() === 0 ? 0.5 : 0;
    animate(x, toX, spring.camera);
    animate(y, toY, spring.camera);
    animate(turn, bearing - 225, spring.camera);
    animate(open, spread, { ...spring.camera, delay: wait });
  }, [toX, toY, bearing, spread, still, x, y, turn, open]);

  useEffect(() => {
    if (still) reached.jump(reach);
    else animate(reached, reach, spring.camera);
  }, [reach, still, reached]);

  const radius = reach - toY;
  /* The two limits are read inside the ring, a step in from their sightlines:
     outside it they would lie across the residence letters. */
  const inner = radius - 1.35;
  const inset = (1.25 / inner) * (180 / Math.PI);
  const marks = [
    { bearing: bearing - spread / 2, at: inner, turn: inset, text: "" },
    { bearing, at: radius + 1.25, turn: 0, text: ` ${compass.split(" ")[compassIndex(bearing)]}` },
    { bearing: bearing + spread / 2, at: inner, turn: -inset, text: "" },
  ];

  return (
    <g className="cone" data-lit={lit}>
      <defs>
        <clipPath id="cone-near">
          <rect x="-90" y="-90" width="90" height="180" />
        </clipPath>
        <clipPath id="cone-far">
          <rect x="0" y="-90" width="90" height="180" />
        </clipPath>
        <radialGradient id="cone-light" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46">
          <stop offset="0" stopColor="var(--plan-lamp)" stopOpacity="0.78" />
          <stop offset="0.1" stopColor="var(--plan-lamp)" stopOpacity="0.46" />
          <stop offset="0.24" stopColor="var(--plan-lamp)" stopOpacity="0.2" />
          <stop offset="0.42" stopColor="var(--plan-sea)" stopOpacity="0.15" />
          <stop offset="0.72" stopColor="var(--plan-sea)" stopOpacity="0.06" />
          <stop offset="1" stopColor="var(--plan-sea)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cone-edge" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="30">
          <stop offset="0" stopColor="var(--champagne-200)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--champagne-300)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g ref={arm} transform={`translate(${toX} ${toY}) rotate(${bearing - 225})`}>
        <g ref={near} clipPath="url(#cone-near)">
          <g ref={far} clipPath="url(#cone-far)">
            <g ref={dial}>
              <circle r="46" fill="url(#cone-light)" />
              <g ref={ring} transform={`scale(${radius})`}>
                <circle className="cone-ring" r="1" />
                <path className="cone-ticks" d={PROTRACTOR} />
              </g>
            </g>
          </g>
        </g>
        {/* A hair of slope: a perfectly vertical line has no box for its gradient. */}
        <line ref={first} className="cone-edge" x2="0.001" y2="30" stroke="url(#cone-edge)" />
        <line ref={last} className="cone-edge" x2="0.001" y2="30" stroke="url(#cone-edge)" />
      </g>
      <g key={`${bearing}-${toX}`} className="cone-marks">
        {marks.map((mark) => {
          const [mx, my] = onBearing(eye, mark.at, mark.bearing + mark.turn);
          return (
            <text key={mark.bearing} x={mx} y={my} dominantBaseline="middle" textAnchor="middle">
              {((mark.bearing % 360) + 360) % 360}°{mark.text}
            </text>
          );
        })}
      </g>
    </g>
  );
}
