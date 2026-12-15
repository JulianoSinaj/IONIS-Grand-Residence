"use client";

import {
  animate,
  type MotionValue,
  useMotionValue,
  usePresence,
  useReducedMotion,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useEffectEvent, useLayoutEffect, useRef } from "react";
import type { Edges } from "@/lib/elevation";
import { spring } from "@/lib/motion";

type FoldProps = {
  /** The floor's slice on the tower, measured inside the sheet's own box. */
  slice: (box: DOMRect) => Edges | null;
  children: ReactNode;
};

/** Nothing shows until the slice has been measured. */
const UNSEEN = 9999;

/**
 * The gold slice opening into a sheet. One value runs the whole move: it clips
 * the drawing and carries four hairlines along the clip, so the frame stays one
 * pixel thick at every size. Leaving runs the same value back to the slice.
 */
export function Fold({ slice, children }: FoldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [present, remove] = usePresence();
  const still = useReducedMotion();
  const open = useMotionValue(0);
  const top = useMotionValue(UNSEEN);
  const right = useMotionValue(UNSEEN);
  const bottom = useMotionValue(UNSEEN);
  const left = useMotionValue(UNSEEN);
  const width = useMotionValue(1);
  const height = useMotionValue(1);

  const measure = useEffectEvent(() => {
    const box = ref.current?.getBoundingClientRect();
    const from = box ? slice(box) : null;
    if (!box || !from) return;
    top.set(from.top);
    right.set(from.right);
    bottom.set(from.bottom);
    left.set(from.left);
    width.set(box.width);
    height.set(box.height);
  });

  useLayoutEffect(() => {
    measure();
    if (still) {
      open.set(present ? 1 : 0);
      if (!present) remove?.();
      return;
    }
    const run = animate(open, present ? 1 : 0, {
      ...(present ? spring.morph : spring.fold),
      onComplete: () => {
        if (!present) remove?.();
      },
    });
    return () => run.stop();
  }, [present, remove, still, open]);

  const t = useTransform(() => top.get() * (1 - open.get()));
  const r = useTransform(() => right.get() * (1 - open.get()));
  const b = useTransform(() => bottom.get() * (1 - open.get()));
  const l = useTransform(() => left.get() * (1 - open.get()));
  const clipPath = useTransform(
    () => `inset(${t.get()}px ${r.get()}px ${b.get()}px ${l.get()}px round 3px)`,
  );

  /* At the slice the drawing dissolves, so the tower's own gold line takes over. */
  const ink = useTransform(open, [0, 0.14], [0, 1]);

  return (
    <>
      <m.div ref={ref} className="fold" style={{ clipPath, opacity: ink }}>
        {children}
      </m.div>
      <Frame t={t} r={r} b={b} l={l} width={width} height={height} open={open} />
    </>
  );
}

type Value = MotionValue<number>;
type FrameProps = Record<"t" | "r" | "b" | "l" | "width" | "height" | "open", Value>;

function Frame({ t, r, b, l, width, height, open }: FrameProps) {
  const scaleX = useTransform(() => 1 - (l.get() + r.get()) / width.get());
  const scaleY = useTransform(() => 1 - (t.get() + b.get()) / height.get());
  const up = useTransform(() => -b.get());
  const back = useTransform(() => -r.get());
  const opacity = useTransform(open, [0, 1], [1, 0.42]);
  return (
    <m.div className="fold-frame" style={{ opacity }} aria-hidden="true">
      <m.i data-edge="top" style={{ x: l, y: t, scaleX, originX: 0 }} />
      <m.i data-edge="bottom" style={{ x: l, y: up, scaleX, originX: 0 }} />
      <m.i data-edge="left" style={{ x: l, y: t, scaleY, originY: 0 }} />
      <m.i data-edge="right" style={{ x: back, y: t, scaleY, originY: 0 }} />
    </m.div>
  );
}
