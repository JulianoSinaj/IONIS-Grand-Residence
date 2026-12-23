"use client";

import { animate, type MotionValue, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import { type RefObject, useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { duration, ease } from "@/lib/motion";

export type Light = {
  /** 0 is daylight, 1 is midnight. Everything in the chapter reads this. */
  value: MotionValue<number>;
  night: boolean;
  toggle: () => void;
};

/** Horizontal louvres across the whole chapter, closing top to bottom. */
const BANDS = 9;
/** Each louvre starts this much of the change after the one above it. */
const LAG = 0.06;
const SPAN = 1 - (BANDS - 1) * LAG;

type Layer = { el: HTMLElement; zoom: HTMLElement | null; top: number; height: number };
type Ink = { el: HTMLElement; mid: number };
/** Everything the light falls on, as last measured. `pitch` is the height of one louvre. */
type Scene = { layers: readonly Layer[]; inks: readonly Ink[]; pitch: number };

const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** How far louvre `i` has closed at overall progress `p`, 0 to 1. */
function fill(i: number, p: number) {
  const t = Math.min(1, Math.max(0, (p - i * LAG) / SPAN));
  return inOut(t);
}

/** One polygon tracing every closed part of every louvre that crosses this layer. */
function louvres(layer: Layer, pitch: number, p: number) {
  if (p <= 0) return "inset(0 0 100% 0)";
  if (p >= 1) return "none";
  const { top, height } = layer;
  const points: string[] = [];
  for (let i = 0; i < BANDS; i++) {
    const b0 = i * pitch;
    const b1 = b0 + fill(i, p) * pitch;
    const y0 = Math.max(b0, top) - top;
    const y1 = Math.min(b1, top + height) - top;
    if (y1 <= y0) continue;
    points.push(`0 ${y0.toFixed(1)}px`, `100% ${y0.toFixed(1)}px`, `100% ${y1.toFixed(1)}px`, `0 ${y1.toFixed(1)}px`);
  }
  return points.length ? `polygon(${points.join(",")})` : "inset(0 0 100% 0)";
}

/** Shows the scene at progress `p`. `still` fades the night in instead of closing the louvres. */
function draw({ layers, inks, pitch }: Scene, p: number, still: boolean) {
  for (const layer of layers) {
    const { el, zoom } = layer;
    if (still) {
      el.style.clipPath = "none";
      el.style.opacity = String(p);
      continue;
    }
    el.style.opacity = "";
    el.style.clipPath = louvres(layer, pitch, p);
    /* The night settles into place as it arrives. */
    if (zoom) zoom.style.transform = p > 0 && p < 1 ? `scale(${(1 + 0.06 * (1 - p)).toFixed(4)})` : "";
  }
  for (const { el, mid } of inks) {
    const band = Math.min(BANDS - 1, Math.floor(mid / pitch));
    const reached = still ? p >= 0.5 : fill(band, p) * pitch >= mid - band * pitch;
    const tone = reached ? "night" : "day";
    if (el.dataset.ink !== tone) el.dataset.ink = tone;
  }
}

/**
 * Night closes over the chapter like louvres on the tower: nine horizontal
 * bands, each a beat behind the one above. Every `[data-night]` layer inside
 * `sceneRef` shows its own share of the same bands, so the edges run unbroken
 * across the ground, the heading and both photographs. `[data-ink]` text turns
 * light only once the night has actually reached it.
 */
export function useLight(sceneRef: RefObject<HTMLElement | null>): Light {
  const value = useMotionValue(0);
  const still = useReducedMotion() ?? false;
  const [night, setNight] = useState(false);
  const layers = useRef<readonly Layer[]>([]);
  const inks = useRef<readonly Ink[]>([]);
  const pitch = useRef(1);
  /** Where the light is heading, so a second tap mid-change turns it back. */
  const aim = useRef(0);

  const measure = useCallback(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const box = scene.getBoundingClientRect();
    pitch.current = box.height / BANDS;
    layers.current = [...scene.querySelectorAll<HTMLElement>("[data-night]")].map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        el,
        zoom: el.querySelector<HTMLElement>(".plate"),
        top: rect.top - box.top,
        height: rect.height,
      };
    });
    inks.current = [...scene.querySelectorAll<HTMLElement>("[data-ink]")].map((el) => {
      const rect = el.getBoundingClientRect();
      return { el, mid: rect.top - box.top + rect.height / 2 };
    });
  }, [sceneRef]);

  const paint = useCallback(
    (p: number) => draw({ layers: layers.current, inks: inks.current, pitch: pitch.current }, p, still),
    [still],
  );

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
        ? { duration: 0.3, ease: ease.touch }
        : { duration: duration.light * Math.max(0.5, way), ease: ease.duskfall },
    );
  }, [still, value]);

  return { value, night, toggle };
}
