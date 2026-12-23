"use client";

import {
  animate,
  type AnimationPlaybackControls,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { clampLevel, LEVELS } from "@/lib/building";
import { ease, spring } from "@/lib/motion";

export type Altimeter = {
  /** The one physical quantity: height, in floors. Everything derives from it. */
  level: MotionValue<number>;
  /** The floor the slice is on. */
  active: number;
  /** Glide to a floor. Keyboard steps settle sooner, and a drag stays under the pointer. */
  goTo: (target: number, how?: keyof typeof GAIT) => void;
  /** The floor it is gliding to, or is on. Steps count from here, so quick
      presses add up instead of being lost mid-glide. */
  heading: () => number;
  /** One slow climb, used for the entrance. */
  ascend: (target: number) => void;
  /** The phone's wheel is turning: its scroll position is the level. */
  scrub: (target: number) => void;
  /** True while the wheel drives the slice, rather than the other way round. */
  byWheel: () => boolean;
  /** Put the slice somewhere without animating. */
  place: (target: number) => void;
};

const GAIT = { glide: spring.glide, step: spring.step, drag: spring.catch };

export function useAltimeter(initial: number): Altimeter {
  const level = useMotionValue(initial);
  const [active, setActive] = useState(initial);
  const still = useReducedMotion();
  const playing = useRef<AnimationPlaybackControls | null>(null);
  const wheel = useRef(false);
  const target = useRef<number | null>(null);

  useMotionValueEvent(level, "change", (value) => {
    setActive(Math.round(clampLevel(value)));
  });
  useEffect(() => () => playing.current?.stop(), []);

  const place = useCallback(
    (to: number) => {
      target.current = null;
      playing.current?.stop();
      level.set(to);
    },
    [level],
  );

  const scrub = useCallback(
    (to: number) => {
      wheel.current = true;
      place(to);
    },
    [place],
  );
  const byWheel = useCallback(() => wheel.current, []);

  const goTo = useCallback(
    (to: number, how: keyof typeof GAIT = "glide") => {
      wheel.current = false;
      const floor = Math.round(clampLevel(to));
      if (still) return place(floor);
      target.current = floor;
      playing.current = animate(level, floor, GAIT[how]);
    },
    [level, place, still],
  );

  const heading = useCallback(
    () => target.current ?? Math.round(clampLevel(level.get())),
    [level],
  );

  const ascend = useCallback(
    (to: number) => {
      if (still) return place(to);
      // A key pressed on the way up counts from the floor it is climbing to.
      target.current = to;
      playing.current = animate(level, to, { duration: 2.3, ease: ease.curtainLift });
    },
    [level, place, still],
  );

  return useMemo(
    () => ({ level, active, goTo, heading, ascend, scrub, byWheel, place }),
    [level, active, goTo, heading, ascend, scrub, byWheel, place],
  );
}

/** Arrow keys and friends, shared by every control that behaves as a slider. */
export function levelForKey(key: string, from: number): number | null {
  switch (key) {
    case "ArrowUp":
    case "ArrowRight":
      return from + 1;
    case "ArrowDown":
    case "ArrowLeft":
      return from - 1;
    case "PageUp":
      return from + 5;
    case "PageDown":
      return from - 5;
    case "Home":
      return 1;
    case "End":
      return LEVELS;
    default:
      return null;
  }
}
