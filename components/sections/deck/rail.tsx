"use client";

import { animate, type MotionValue, useMotionValue, useTransform } from "motion/react";
import { ChevronsUpDown } from "lucide-react";
import * as m from "motion/react-m";
import { type PointerEvent, useState } from "react";
import { Ghost } from "@/components/sections/deck/tower";
import { useDeckWords } from "@/components/sections/deck/words";
import { Reel } from "@/components/ui/reel";
import { type Altimeter, levelForKey } from "@/hooks/use-altimeter";
import { useFloorDrag } from "@/hooks/use-floor-drag";
import { LEVELS } from "@/lib/building";
import { ALL_LEVELS, levelAt, levelUnder, sliceAt } from "@/lib/elevation";
import { duration, ease } from "@/lib/motion";

const NAMED = new Set([1, 5, 10, 15, 20, 25, 28]);
/** Marks sit at mid-storey, half a floor under the line that tops it. */
const HALF = 0.5;

type RailProps = {
  altimeter: Altimeter;
  /** Enter or Space opens the floor the marker is on. */
  onEnter: () => void;
};

/**
 * The elevation rail: an altimeter whose ticks share the tower's floor lines.
 * Ticks lean out toward the pointer; a drag goes from floor to floor under it.
 */
export function Rail({ altimeter, onEnter }: RailProps) {
  const { level, active } = altimeter;
  const { copy, describe } = useDeckWords();
  const [hover, setHover] = useState<number | null>(null);
  const { held, grab } = useFloorDrag(altimeter);
  const pointer = useMotionValue(0);
  const pull = useMotionValue(0);

  const under = (ratio: number) => levelUnder(ratio) + HALF;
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
      aria-label={copy.level}
      aria-orientation="vertical"
      aria-valuemin={1}
      aria-valuemax={LEVELS}
      aria-valuenow={active}
      aria-valuetext={describe(active)}
      data-cursor="level"
      data-held={held}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          return onEnter();
        }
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
        setHover(null);
        grab(event);
      }}
      onPointerMove={(event) => {
        const ratio = ratioAt(event);
        pointer.set(under(ratio));
        if (!held && event.pointerType === "mouse") setHover(levelAt(ratio));
      }}
    >
      {ALL_LEVELS.map((floor) => (
        <Tick
          key={floor}
          floor={floor}
          covered={Math.abs(floor - active) < 2}
          pointer={pointer}
          pull={pull}
        />
      ))}
      <Handle level={level} />
      <Ghost floor={hover === active ? null : hover} />
    </div>
  );
}

type TickProps = {
  floor: number;
  /** The marker is over it, so its own number steps back. */
  covered: boolean;
  pointer: MotionValue<number>;
  pull: MotionValue<number>;
};

function Tick({ floor, covered, pointer, pull }: TickProps) {
  const scaleX = useTransform(() => {
    const away = (pointer.get() - floor) / 2.1;
    return 1 + pull.get() * 1.25 * Math.exp(-away * away);
  });
  return (
    <span
      className="rail-tick"
      data-covered={covered}
      style={{ top: `${sliceAt(floor) * 100}%` }}
    >
      <m.i style={{ scaleX }} />
      {NAMED.has(floor) ? <span className="rail-number data">{floor}</span> : null}
    </span>
  );
}

function Handle({ level }: { level: MotionValue<number> }) {
  const y = useTransform(level, (value) => `${sliceAt(value) * 100}%`);
  return (
    <m.div className="rider rail-rider" style={{ y }}>
      <span className="rail-handle">
        <span className="rail-flag">
          <Reel value={level} digits={2} />
          <ChevronsUpDown size={14} strokeWidth={2} aria-hidden />
        </span>
        <i />
      </span>
    </m.div>
  );
}
