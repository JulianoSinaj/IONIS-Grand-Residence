"use client";

import { type MotionValue, useMotionValueEvent, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useLayoutEffect, useRef } from "react";
import { CAPS, describe, LEVELS, TOP, type TowerId, twoDigits } from "./complex";
import { levelForKey, type Altitude } from "./use-altitude";

/** Distance between two floors on the wheel, in CSS pixels. */
const PITCH = 48;

/**
 * The phone's altimeter, as on the deck: a native scroller, so momentum and
 * snapping are the platform's own. Levels 0–29 for every tower; the last floor
 * of each tower carries its letter.
 */
export function LevelWheel({ altitude }: { altitude: Altitude }) {
  const { level, active, tower, byWheel, scrub } = altitude;
  const ref = useRef<HTMLDivElement>(null);

  // Snapping would fight a programmatic glide, so it is off for its duration.
  const trail = (value: number) => {
    const track = ref.current;
    if (!track || byWheel()) return;
    track.style.scrollSnapType = "none";
    track.scrollLeft = value * PITCH;
  };
  const rest = () => {
    if (ref.current) ref.current.style.scrollSnapType = "";
  };
  const take = () => {
    rest();
    scrub(level.get());
  };

  useLayoutEffect(() => {
    const track = ref.current;
    if (!track) return;
    const place = () => {
      if (!byWheel()) track.scrollLeft = level.get() * PITCH;
    };
    place();
    const size = new ResizeObserver(place);
    size.observe(track);
    return () => size.disconnect();
  }, [level, byWheel]);
  useMotionValueEvent(level, "change", trail);
  useMotionValueEvent(level, "animationComplete", rest);

  // A detent you can feel, where the device has one; a firmer one at a tower's top.
  const felt = useRef(active);
  useEffect(() => {
    // Only after a touch: browsers refuse (and log) a vibration nobody asked for.
    const touched = navigator.userActivation?.hasBeenActive ?? true;
    if (felt.current !== active && byWheel() && touched) navigator.vibrate?.(CAPS.has(active) ? 9 : 4);
    felt.current = active;
  }, [active, byWheel]);

  return (
    <div className="wheel alt-wheel">
      <div
        ref={ref}
        className="wheel-track"
        role="slider"
        tabIndex={0}
        aria-label="Level"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={TOP}
        aria-valuenow={active}
        aria-valuetext={describe(tower, active)}
        onPointerDown={take}
        onWheel={take}
        onScroll={(event) => {
          if (byWheel()) scrub(event.currentTarget.scrollLeft / PITCH);
        }}
        onKeyDown={(event) => {
          const next = levelForKey(event.key, altitude.heading());
          if (next === null) return;
          event.preventDefault();
          altitude.goTo(next, "step");
        }}
      >
        {LEVELS.map((floor) => (
          <Notch key={floor} floor={floor} level={level} onPick={() => altitude.goTo(floor)} />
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
  const opacity = useTransform(away, [0, 0.38, 1], [1, 0.72, 0.42]);
  const cap = CAPS.get(floor);
  return (
    <span className="wheel-notch" data-boundary={cap !== undefined} onClick={onPick} aria-hidden="true">
      <m.b style={{ scale, opacity }}>
        {cap ? <Cap letter={cap} scale={scale} /> : null}
        {twoDigits(floor)}
      </m.b>
      <i />
    </span>
  );
}

/** A tower's last level wears its letter on the number's shoulder, at one size whatever the number's. */
function Cap({ letter, scale }: { letter: TowerId; scale: MotionValue<number> }) {
  const size = useTransform(scale, (value) => 1 / value);
  return (
    <m.small className="alt-cap data" style={{ scale: size }}>
      {letter}
    </m.small>
  );
}
