"use client";

/**
 * Lab only. The deck's altimeter (`hooks/use-altimeter.ts`), widened to levels
 * 0–29 and given a second fact: which tower. The level is the one physical
 * quantity; the tower is chosen, and a level a tower does not reach is shown on
 * the next taller one until the climb comes back down.
 */
import {
  animate,
  type AnimationPlaybackControls,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ease, spring } from "@/lib/motion";
import { clampLevel, reaches, resolve, TOP, TOWERS, type TowerId } from "./complex";

export type Altitude = {
  level: MotionValue<number>;
  /** The floor the selection is on. */
  active: number;
  /** The tower that was picked. */
  preferred: TowerId;
  /** The tower the selection is on: the picked one, or the next taller. */
  tower: TowerId;
  goTo: (target: number, how?: "glide" | "step") => void;
  /** The floor it is gliding to, or is on, so quick presses add up. */
  heading: () => number;
  ascend: (target: number) => void;
  /** Pointer is down: close any gap quickly, then track it 1:1. */
  follow: (target: number) => void;
  /** Pointer is up: settle on a floor, carrying the pointer's speed. */
  settle: () => void;
  /** The phone's wheel is turning: its scroll position is the level. */
  scrub: (target: number) => void;
  byWheel: () => boolean;
  place: (target: number) => void;
  /** A tower, keeping the level if it reaches it, else its top floor. */
  pick: (id: TowerId) => void;
  /** A floor of a tower, from the drawing or the ladder. */
  choose: (id: TowerId, level: number) => void;
};

/** Past either end the selection gives a little, then holds. */
function resist(target: number) {
  const inside = clampLevel(target);
  const past = target - inside;
  return inside + Math.sign(past) * 0.9 * (1 - 1 / (Math.abs(past) * 0.4 + 1));
}

export function useAltitude(initial: number, initialTower: TowerId): Altitude {
  const level = useMotionValue(initial);
  const [active, setActive] = useState(initial);
  const [preferred, setPreferred] = useState(initialTower);
  const still = useReducedMotion();
  const playing = useRef<AnimationPlaybackControls | null>(null);
  const caught = useRef(false);
  const wheel = useRef(false);
  const target = useRef<number | null>(null);
  /** Where the pointer last asked to be, while the catch-up is still closing the gap. */
  const aim = useRef<number | null>(null);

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
      aim.current = null;
      place(clampLevel(to));
    },
    [place],
  );
  const byWheel = useCallback(() => wheel.current, []);

  const goTo = useCallback(
    (to: number, how: "glide" | "step" = "glide") => {
      wheel.current = false;
      aim.current = null;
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
      wheel.current = false;
      aim.current = null;
      if (still) return place(to);
      target.current = to;
      playing.current = animate(level, to, { duration: 2.3, ease: ease.curtainLift });
    },
    [level, place, still],
  );

  const follow = useCallback(
    (to: number) => {
      wheel.current = false;
      const value = resist(to);
      aim.current = value;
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
    // Tracking 1:1, the pointer's speed carries on. A flick that ends before the
    // catch-up has closed the gap lands where the pointer let go.
    const from = caught.current ? level.get() + speed * 0.1 : (aim.current ?? level.get());
    caught.current = false;
    aim.current = null;
    const floor = Math.round(clampLevel(from));
    if (still) return place(floor);
    target.current = floor;
    playing.current = animate(level, floor, { ...spring.glide, velocity: speed });
  }, [level, place, still]);

  const pick = useCallback(
    (id: TowerId) => {
      setPreferred(id);
      if (!reaches(id, heading())) goTo(TOWERS[id].top);
    },
    [goTo, heading],
  );

  const choose = useCallback(
    (id: TowerId, to: number) => {
      setPreferred(id);
      goTo(to);
    },
    [goTo],
  );

  const tower = resolve(preferred, active);

  return useMemo(
    () => ({
      level,
      active,
      preferred,
      tower,
      goTo,
      heading,
      ascend,
      follow,
      settle,
      scrub,
      byWheel,
      place,
      pick,
      choose,
    }),
    [level, active, preferred, tower, goTo, heading, ascend, follow, settle, scrub, byWheel, place, pick, choose],
  );
}

/** Arrow keys and friends, for every control that behaves as a slider. */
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
      return 0;
    case "End":
      return TOP;
    default:
      return null;
  }
}
