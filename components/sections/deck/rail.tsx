"use client";

import { animate, type MotionValue, useMotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type PointerEvent, useRef, useState } from "react";
import { Ghost } from "@/components/sections/deck/tower";
import { Reel } from "@/components/ui/reel";
import { type Altimeter, levelForKey } from "@/hooks/use-altimeter";
import { describeLevel, LEVELS, twoDigits, ZONES } from "@/lib/building";
import { ALL_LEVELS, levelAt, levelUnder, sliceAt } from "@/lib/elevation";
import { duration, ease } from "@/lib/motion";

const NAMED = new Set([1, 5, 10, 15, 20, 25, 28]);
const BOUNDARY = new Set(ZONES.map((zone) => zone.to));

/**
 * The elevation rail: an altimeter whose ticks share the tower's floor lines.
 * Ticks lean out toward the pointer; drag tracks it 1:1 and settles on a floor.
 */
export function Rail({ altimeter }: { altimeter: Altimeter }) {
  const { level, active } = altimeter;
  const [hover, setHover] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const press = useRef<{ y: number; dragging: boolean } | null>(null);
  const pointer = useMotionValue(0);
  const pull = useMotionValue(0);

  const ratioAt = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return (event.clientY - rect.top) / rect.height;
  };
  const lean = (to: 0 | 1) => animate(pull, to, { duration: duration.hover, ease: ease.touch });

  return (
    <div
      className="rail"
      role="slider"
      tabIndex={0}
      aria-label="Level"
      aria-orientation="vertical"
      aria-valuemin={1}
      aria-valuemax={LEVELS}
      aria-valuenow={active}
      aria-valuetext={describeLevel(active)}
      data-cursor="level"
      data-held={held}
      onKeyDown={(event) => {
        const next = levelForKey(event.key, altimeter.heading());
        if (next === null) return;
        event.preventDefault();
        altimeter.goTo(next, "step");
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
        altimeter.goTo(levelAt(ratioAt(event)));
      }}
      onPointerMove={(event) => {
        const ratio = ratioAt(event);
        pointer.set(levelUnder(ratio));
        const grip = press.current;
        if (!grip) {
          if (event.pointerType === "mouse") setHover(levelAt(ratio));
          return;
        }
        if (!grip.dragging && Math.abs(event.clientY - grip.y) < 4) return;
        grip.dragging = true;
        altimeter.follow(levelUnder(ratio));
      }}
      onPointerUp={() => {
        if (press.current?.dragging) altimeter.settle();
        press.current = null;
        setHeld(false);
      }}
      onPointerCancel={() => {
        if (press.current?.dragging) altimeter.settle();
        press.current = null;
        setHeld(false);
      }}
    >
      {ALL_LEVELS.map((floor) => (
        <Tick key={floor} floor={floor} reached={floor <= active} pointer={pointer} pull={pull} />
      ))}
      <Handle level={level} />
      <Ghost floor={hover === active ? null : hover} />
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
  return (
    <span
      className="rail-tick"
      data-reached={reached}
      data-boundary={BOUNDARY.has(floor)}
      style={{ top: `${sliceAt(floor) * 100}%` }}
    >
      <m.i style={{ scaleX }} />
      {NAMED.has(floor) ? <span className="rail-number data">{twoDigits(floor)}</span> : null}
    </span>
  );
}

function Handle({ level }: { level: MotionValue<number> }) {
  const y = useTransform(level, (value) => `${sliceAt(value) * 100}%`);
  return (
    <m.div className="rider rail-rider" style={{ y }}>
      <span className="rail-handle">
        <i />
        <Reel value={level} digits={2} className="rail-level" />
      </span>
    </m.div>
  );
}
