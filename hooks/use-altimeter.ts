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
  /** Glide to a floor. Keyboard steps settle sooner than pointer moves. */
  goTo: (target: number, how?: "glide" | "step") => void;
  /** The floor it is gliding to, or is on. Steps count from here, so quick
      presses add up instead of being lost mid-glide. */
  heading: () => number;
  /** One slow climb, used for the entrance. */
  ascend: (target: number) => void;
  /** Pointer is down: close any gap quickly, then track it 1:1. */
  follow: (target: number) => void;
  /** Pointer is up: settle on a floor, carrying the pointer's speed. */
  settle: () => void;
  /** The phone's wheel is turning: its scroll position is the level. */
  scrub: (target: number) => void;
  /** True while the wheel drives the slice, rather than the other way round. */
  byWheel: () => boolean;
  /** Put the slice somewhere without animating. */
  place: (target: number) => void;
};

/** Past either end the slice gives a little, then holds. */
function resist(target: number) {
  const inside = clampLevel(target);
  const past = target - inside;
  return inside + Math.sign(past) * 0.9 * (1 - 1 / (Math.abs(past) * 0.4 + 1));
}

export function useAltimeter(initial: number): Altimeter {
  const level = useMotionValue(initial);
  const [active, setActive] = useState(initial);
  const still = useReducedMotion();
  const playing = useRef<AnimationPlaybackControls | null>(null);
  const caught = useRef(false);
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
    (to: number, how: "glide" | "step" = "glide") => {
      wheel.current = false;
      const floor = Math.round(clampLevel(to));
      caught.current = false;
      if (still) return place(floor);
      target.current = floor;
      playing.current = animate(level, floor, spring[how]);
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
      playing.current = animate(level, to, { duration: 2.3, ease: ease.curtainLift });
    },
    [level, place, still],
  );

  const follow = useCallback(
    (to: number) => {
      wheel.current = false;
      const value = resist(to);
      if (still || caught.current || Math.abs(level.get() - value) < 0.25) {
        caught.current = true;
        place(value);
        return;
      }
      target.current = null;
      playing.current = animate(level, value, spring.catch);
    },
    [level, place, still],
  );

  const settle = useCallback(() => {
    const speed = level.getVelocity();
    caught.current = false;
    const floor = Math.round(clampLevel(level.get() + speed * 0.1));
    if (still) return place(floor);
    target.current = floor;
    playing.current = animate(level, floor, { ...spring.glide, velocity: speed });
  }, [level, place, still]);

  return useMemo(
    () => ({ level, active, goTo, heading, ascend, follow, settle, scrub, byWheel, place }),
    [level, active, goTo, heading, ascend, follow, settle, scrub, byWheel, place],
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
