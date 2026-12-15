"use client";

import { animate, type MotionValue, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import { type RefObject, useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { duration, ease, spring } from "@/lib/motion";

export type Light = {
  /** 0 is daylight, 1 is midnight. Everything in the chapter reads this. */
  value: MotionValue<number>;
  night: boolean;
  toggle: () => void;
  /** Follows a hand exactly. */
  follow: (to: number) => void;
  /** Lets go: the light finishes in the direction it was turned. */
  settle: () => void;
  /** Call when a night layer moved against the dial, such as on a swipe. */
  realign: () => void;
};

type Layer = { el: HTMLElement; x: number; y: number };

/** Clips each layer to its share of the circle; without motion, fades it. */
function cut(layers: readonly Layer[], radius: number, p: number, still: boolean) {
  for (const { el, x, y } of layers) {
    el.style.opacity = still ? String(p) : "";
    el.style.clipPath =
      still || p >= 1
        ? "none"
        : `circle(${radius.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
  }
}

/**
 * Night spreads from the dial as one circle. Each `[data-night]` layer inside
 * `sceneRef` is clipped by its own share of that circle, so the edge runs unbroken
 * across the ground, the heading and both photographs.
 */
export function useLight(
  sceneRef: RefObject<HTMLElement | null>,
  dialRef: RefObject<HTMLElement | null>,
): Light {
  const value = useMotionValue(0);
  const still = useReducedMotion() ?? false;
  const [night, setNight] = useState(false);
  const layers = useRef<readonly Layer[]>([]);
  const reach = useRef(0);
  /** Where the light is heading, so a second tap mid-change turns it back. */
  const aim = useRef(0);

  const measure = useCallback(() => {
    const scene = sceneRef.current;
    const hub = dialRef.current?.getBoundingClientRect();
    if (!scene || !hub) return;
    const box = scene.getBoundingClientRect();
    const [cx, cy] = [hub.left + hub.width / 2, hub.top + hub.height / 2];
    layers.current = [...scene.querySelectorAll<HTMLElement>("[data-night]")].map((el) => {
      const rect = el.getBoundingClientRect();
      return { el, x: cx - rect.left, y: cy - rect.top };
    });
    reach.current = Math.hypot(
      Math.max(cx - box.left, box.right - cx),
      Math.max(cy - box.top, box.bottom - cy),
    );
  }, [sceneRef, dialRef]);

  const paint = useCallback(
    (p: number) => cut(layers.current, p * reach.current, p, still),
    [still],
  );

  const realign = useCallback(() => {
    const p = value.get();
    if (p <= 0 || p >= 1) return;
    measure();
    paint(p);
  }, [measure, paint, value]);

  useMotionValueEvent(value, "change", (p) => {
    const before = value.getPrevious() ?? 0;
    if (before <= 0 || before >= 1 || layers.current.length === 0) measure();
    paint(p);
    setNight(p >= 0.5);
  });

  /* A change of size moves every layer; a change of preference repaints them. */
  const refresh = useEffectEvent(() => {
    measure();
    paint(value.get());
  });
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const watch = new ResizeObserver(() => refresh());
    watch.observe(el);
    return () => watch.disconnect();
  }, [sceneRef, still]);

  const toggle = useCallback(() => {
    const to = aim.current === 1 ? 0 : 1;
    aim.current = to;
    const way = Math.abs(to - value.get());
    animate(
      value,
      to,
      still
        ? { duration: 0.2, ease: ease.touch }
        : { duration: duration.light * Math.max(0.6, way), ease: ease.duskfall },
    );
  }, [still, value]);

  const follow = useCallback(
    (to: number) => {
      value.stop();
      value.set(Math.min(1, Math.max(0, to)));
    },
    [value],
  );

  const settle = useCallback(() => {
    const velocity = value.getVelocity();
    const to = value.get() + velocity * 0.18 >= 0.5 ? 1 : 0;
    aim.current = to;
    if (still) animate(value, to, { duration: 0.2, ease: ease.touch });
    else animate(value, to, { ...spring.glide, velocity, restDelta: 0.001, restSpeed: 0.01 });
  }, [still, value]);

  return { value, night, toggle, follow, settle, realign };
}
