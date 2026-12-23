"use client";

import { type MotionValue, useMotionValueEvent, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useLayoutEffect, useRef } from "react";
import { useDeckWords } from "@/components/sections/deck/words";
import { type Altimeter, levelForKey } from "@/hooks/use-altimeter";
import { LEVELS, twoDigits, ZONES } from "@/lib/building";
import { ALL_LEVELS } from "@/lib/elevation";

/** Distance between two floors on the wheel, in CSS pixels. */
const PITCH = 48;
const BOUNDARY = new Set(ZONES.map((zone) => zone.to));

type WheelProps = {
  altimeter: Altimeter;
  /** Enter or Space opens the floor under the needle. */
  onEnter: () => void;
};

/**
 * The phone's altimeter: a native scroller, so momentum and snapping are the
 * platform's own. While a finger drives it, its position *is* the level; when
 * anything else moves the slice, the wheel follows.
 */
export function Wheel({ altimeter, onEnter }: WheelProps) {
  const { level, active, byWheel, scrub } = altimeter;
  const { copy, describe } = useDeckWords();
  const ref = useRef<HTMLDivElement>(null);

  // Snapping would fight a programmatic glide, so it is off for its duration.
  const trail = (value: number) => {
    const track = ref.current;
    if (!track || byWheel()) return;
    track.style.scrollSnapType = "none";
    track.scrollLeft = (value - 1) * PITCH;
  };
  const rest = () => {
    if (ref.current) ref.current.style.scrollSnapType = "";
  };
  const take = () => {
    rest();
    scrub(level.get());
  };

  /* Placed whenever it gains a size: a wheel hidden beside the desktop rail
     cannot hold a position, and a tablet that turns brings it back. */
  useLayoutEffect(() => {
    const track = ref.current;
    if (!track) return;
    const place = () => {
      if (!byWheel()) track.scrollLeft = (level.get() - 1) * PITCH;
    };
    place();
    const size = new ResizeObserver(place);
    size.observe(track);
    return () => size.disconnect();
  }, [level, byWheel]);
  useMotionValueEvent(level, "change", trail);
  useMotionValueEvent(level, "animationComplete", rest);

  // A detent you can feel, where the device has one.
  const felt = useRef(active);
  useEffect(() => {
    if (felt.current !== active && byWheel()) navigator.vibrate?.(4);
    felt.current = active;
  }, [active, byWheel]);

  return (
    <div className="wheel">
      <div
        ref={ref}
        className="wheel-track"
        role="slider"
        tabIndex={0}
        aria-label={copy.level}
        aria-orientation="horizontal"
        aria-valuemin={1}
        aria-valuemax={LEVELS}
        aria-valuenow={active}
        aria-valuetext={describe(active)}
        onPointerDown={take}
        onWheel={take}
        onScroll={(event) => {
          if (byWheel()) scrub(1 + event.currentTarget.scrollLeft / PITCH);
        }}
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
      >
        {ALL_LEVELS.map((floor) => (
          <Notch key={floor} floor={floor} level={level} onPick={() => altimeter.goTo(floor)} />
        ))}
      </div>
      <span className="wheel-needle" aria-hidden="true" />
    </div>
  );
}

type NotchProps = { floor: number; level: MotionValue<number>; onPick: () => void };

/** Numbers swell as they reach the needle, like a lens over a scale. */
function Notch({ floor, level, onPick }: NotchProps) {
  const away = useTransform(level, (value) => Math.min(1, Math.abs(value - floor) / 2.6));
  const scale = useTransform(away, [0, 0.38, 1], [1, 0.62, 0.5]);
  const opacity = useTransform(away, [0, 0.38, 1], [1, 0.72, 0.54]);
  return (
    <span
      className="wheel-notch"
      data-boundary={BOUNDARY.has(floor)}
      onClick={onPick}
      aria-hidden="true"
    >
      <m.b style={{ scale, opacity }}>{twoDigits(floor)}</m.b>
      <i />
    </span>
  );
}
