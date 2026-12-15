"use client";

import { animate, type MotionValue, useMotionValue, useReducedMotion } from "motion/react";
import {
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Edges } from "@/lib/elevation";
import { spring } from "@/lib/motion";
import type { Point } from "@/lib/plan/geometry";
import { SHEET } from "@/lib/plan/sheet";

const CLOSEST = 4.5;
/** Pixels per metre from which names and dimensions are readable. */
const READABLE = 15.5;
const STEP = 1.6;
/** Stops the spring once nothing visible is left of it, because the linework
    is only redrawn sharp when the sheet is at rest. */
const REST = {
  travel: { restDelta: 0.5, restSpeed: 12 },
  scale: { restDelta: 0.001, restSpeed: 0.02 },
};

type Flight = {
  /** Metres on the sheet. */
  at: Point;
  scale: number;
  /** Space taken by panels, so the subject lands in the part that is free. */
  clear?: Partial<Edges>;
};

export type Camera = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  /** True past 1×: from here a finger pans the plan instead of the page. */
  zoomed: boolean;
  /** True once the drawing is large enough to read its lettering. */
  near: boolean;
  zoom: (direction: 1 | -1) => void;
  reset: () => void;
  flyTo: (flight: Flight) => void;
  /** True right after a drag, so the click it ends with is not a choice. */
  dragged: () => boolean;
  gestures: {
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerUp: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerCancel: (event: ReactPointerEvent<HTMLElement>) => void;
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
  };
};

type Grip =
  | { kind: "pan"; from: { x: number; y: number }; origin: { x: number; y: number }; moved: boolean }
  | { kind: "pinch"; gap: number; mid: { x: number; y: number }; origin: { x: number; y: number }; scale: number };

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
/** Past a limit the plan keeps giving, less and less. */
const resist = (value: number, low: number, high: number, give: number) => {
  const inside = clamp(value, low, high);
  const past = value - inside;
  return inside + past / (1 + Math.abs(past) / give);
};

/**
 * Pan and zoom for the blueprint. `portRef` is the window, `paperRef` the sheet inside
 * it at 1×. A pointer moves the plan 1:1; buttons, keys and release use a spring.
 */
export function useCamera(
  portRef: RefObject<HTMLElement | null>,
  paperRef: RefObject<HTMLElement | null>,
): Camera {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const still = useReducedMotion();
  const [zoomed, setZoomed] = useState(false);
  const [near, setNear] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const grip = useRef<Grip | null>(null);
  const justDragged = useRef(false);

  /** Where the paper lies at 1×, inside the window. */
  const measure = useCallback(() => {
    const window = portRef.current;
    const sheet = paperRef.current;
    const fit = sheet?.offsetParent;
    if (!window || !sheet || !(fit instanceof HTMLElement)) return null;
    return {
      width: window.clientWidth,
      height: window.clientHeight,
      left: fit.offsetLeft + sheet.offsetLeft,
      top: fit.offsetTop + sheet.offsetTop,
      paperWidth: sheet.offsetWidth,
      paperHeight: sheet.offsetHeight,
    };
  }, [portRef, paperRef]);

  /** The middle of the window never leaves the paper. */
  const limits = useCallback(
    (s: number) => {
      const box = measure();
      if (!box) return { x: [0, 0] as const, y: [0, 0] as const };
      const [cx, cy] = [box.width / 2, box.height / 2];
      return {
        x: [cx - s * (box.left + box.paperWidth), cx - s * box.left] as const,
        y: [cy - s * (box.top + box.paperHeight), cy - s * box.top] as const,
      };
    },
    [measure],
  );

  const settle = useCallback(
    (to: { x: number; y: number; scale: number }, speed = { x: 0, y: 0 }) => {
      if (still) {
        x.set(to.x);
        y.set(to.y);
        scale.set(to.scale);
        return;
      }
      animate(x, to.x, { ...spring.camera, ...REST.travel, velocity: speed.x });
      animate(y, to.y, { ...spring.camera, ...REST.travel, velocity: speed.y });
      animate(scale, to.scale, { ...spring.camera, ...REST.scale });
    },
    [x, y, scale, still],
  );

  const reset = useCallback(() => settle({ x: 0, y: 0, scale: 1 }), [settle]);

  /** Scale about a point that stays put on screen. */
  const about = useCallback(
    (px: number, py: number, next: number) => {
      const ratio = next / scale.get();
      return { x: px - ratio * (px - x.get()), y: py - ratio * (py - y.get()) };
    },
    [x, y, scale],
  );

  const within = useCallback(
    (to: { x: number; y: number; scale: number }) => {
      const bounds = limits(to.scale);
      return { x: clamp(to.x, ...bounds.x), y: clamp(to.y, ...bounds.y), scale: to.scale };
    },
    [limits],
  );

  const zoom = useCallback(
    (direction: 1 | -1) => {
      const box = measure();
      if (!box) return;
      const next = clamp(scale.get() * (direction > 0 ? STEP : 1 / STEP), 1, CLOSEST);
      if (next < 1.05) return reset();
      settle(within({ ...about(box.width / 2, box.height / 2, next), scale: next }));
    },
    [about, measure, reset, scale, settle, within],
  );

  const flyTo = useCallback(
    ({ at, scale: next, clear = {} }: Flight) => {
      const box = measure();
      if (!box) return;
      const unit = box.paperWidth / SHEET.width;
      const px = box.left + (at[0] - SHEET.x) * unit;
      const py = box.top + (at[1] - SHEET.y) * unit;
      const cx = (box.width + (clear.left ?? 0) - (clear.right ?? 0)) / 2;
      const cy = (box.height + (clear.top ?? 0) - (clear.bottom ?? 0)) / 2;
      settle({ x: cx - next * px, y: cy - next * py, scale: next });
    },
    [measure, settle],
  );

  /* Lettering and touch behaviour follow the scale, as two booleans. */
  useEffect(() => {
    const read = () => {
      const s = scale.get();
      const box = measure();
      setZoomed(s > 1.04);
      if (box) setNear((box.paperWidth / SHEET.width) * s >= READABLE);
    };
    read();
    const off = scale.on("change", read);
    const window = portRef.current;
    const watch = window ? new ResizeObserver(read) : null;
    if (window) watch?.observe(window);
    return () => {
      off();
      watch?.disconnect();
    };
  }, [scale, measure, portRef]);

  /* Trackpad pinch and ctrl + wheel. A plain wheel still scrolls the page. */
  useEffect(() => {
    const window = portRef.current;
    if (!window) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const rect = window.getBoundingClientRect();
      const next = clamp(scale.get() * Math.exp(-event.deltaY * 0.012), 1, CLOSEST);
      const to = within({
        ...about(event.clientX - rect.left, event.clientY - rect.top, next),
        scale: next,
      });
      x.set(next === 1 ? 0 : to.x);
      y.set(next === 1 ? 0 : to.y);
      scale.set(next);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [about, portRef, scale, within, x, y]);

  const gestures = useMemo<Camera["gestures"]>(() => {
    const local = (event: ReactPointerEvent<HTMLElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const take = () => {
      const held = [...pointers.current.values()];
      const origin = { x: x.get(), y: y.get() };
      if (held.length >= 2) {
        const [a, b] = held;
        grip.current = {
          kind: "pinch",
          gap: Math.hypot(a.x - b.x, a.y - b.y),
          mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
          origin,
          scale: scale.get(),
        };
      } else if (held.length === 1) {
        grip.current = { kind: "pan", from: held[0], origin, moved: false };
      } else {
        grip.current = null;
      }
    };

    const release = (event: ReactPointerEvent<HTMLElement>) => {
      if (!pointers.current.delete(event.pointerId)) return;
      const was = grip.current;
      take();
      if (pointers.current.size > 0 || !was) return;
      if (was.kind === "pan" && !was.moved) return;
      const next = clamp(scale.get(), 1, CLOSEST);
      if (next < 1.05) return reset();
      const speed = { x: x.getVelocity(), y: y.getVelocity() };
      settle(
        within({ x: x.get() + speed.x * 0.16, y: y.get() + speed.y * 0.16, scale: next }),
        speed,
      );
    };

    return {
      onPointerDown(event) {
        if (event.button !== 0 || pointers.current.size >= 2) return;
        justDragged.current = false;
        pointers.current.set(event.pointerId, local(event));
        if (pointers.current.size === 2) justDragged.current = true;
        take();
      },
      onPointerMove(event) {
        if (!pointers.current.has(event.pointerId)) return;
        const here = local(event);
        pointers.current.set(event.pointerId, here);
        const hold = grip.current;
        if (!hold) return;

        if (hold.kind === "pinch") {
          const [a, b] = [...pointers.current.values()];
          const gap = Math.hypot(a.x - b.x, a.y - b.y);
          const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
          const next = resist((hold.scale * gap) / hold.gap, 1, CLOSEST, 0.4);
          const ratio = next / hold.scale;
          x.set(mid.x - ratio * (hold.mid.x - hold.origin.x));
          y.set(mid.y - ratio * (hold.mid.y - hold.origin.y));
          scale.set(next);
          return;
        }

        // At 1× a finger belongs to the page; a mouse may still nudge the plan.
        if (event.pointerType !== "mouse" && scale.get() <= 1.04) return;
        const [dx, dy] = [here.x - hold.from.x, here.y - hold.from.y];
        if (!hold.moved) {
          if (Math.hypot(dx, dy) < 5) return;
          hold.moved = true;
          justDragged.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          x.stop();
          y.stop();
          hold.origin = { x: x.get() - dx, y: y.get() - dy };
        }
        const bounds = limits(scale.get());
        x.set(resist(hold.origin.x + dx, ...bounds.x, 160));
        y.set(resist(hold.origin.y + dy, ...bounds.y, 160));
      },
      onPointerUp: release,
      onPointerCancel: release,
      onKeyDown(event) {
        const pan = (dx: number, dy: number) =>
          settle(within({ x: x.get() + dx, y: y.get() + dy, scale: scale.get() }));
        const keys: Record<string, () => void> = {
          "+": () => zoom(1),
          "=": () => zoom(1),
          "-": () => zoom(-1),
          "0": reset,
          ArrowLeft: () => pan(90, 0),
          ArrowRight: () => pan(-90, 0),
          ArrowUp: () => pan(0, 90),
          ArrowDown: () => pan(0, -90),
        };
        const act = keys[event.key];
        if (!act || event.target !== event.currentTarget) return;
        if (event.key.startsWith("Arrow") && scale.get() <= 1.04) return;
        event.preventDefault();
        act();
      },
    };
  }, [limits, reset, scale, settle, within, x, y, zoom]);

  const dragged = useCallback(() => justDragged.current, []);

  return useMemo(
    () => ({ x, y, scale, zoomed, near, zoom, reset, flyTo, dragged, gestures }),
    [x, y, scale, zoomed, near, zoom, reset, flyTo, dragged, gestures],
  );
}
