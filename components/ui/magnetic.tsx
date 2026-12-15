"use client";

/**
 * Adapted from Motion Primitives "Magnetic". Changes: measures a still wrapper
 * instead of the moving child (the original feeds back into itself), listens on
 * the element rather than the document, uses the house `tactile` spring, and
 * does nothing on touch or under reduced motion.
 */
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { type PointerEvent, type ReactNode, useRef } from "react";
import { spring } from "@/lib/motion";

type MagneticProps = {
  children: ReactNode;
  /** Share of the pointer's offset from center that the child follows. */
  pull?: number;
  className?: string;
};

export function Magnetic({ children, pull = 0.26, className }: MagneticProps) {
  const still = useReducedMotion();
  const box = useRef<DOMRect | null>(null);
  const x = useSpring(useMotionValue(0), spring.tactile);
  const y = useSpring(useMotionValue(0), spring.tactile);

  function follow(event: PointerEvent<HTMLSpanElement>) {
    if (still || event.pointerType !== "mouse") return;
    const rect = (box.current ??= event.currentTarget.getBoundingClientRect());
    x.set((event.clientX - rect.left - rect.width / 2) * pull);
    y.set((event.clientY - rect.top - rect.height / 2) * pull);
  }

  function release() {
    box.current = null;
    x.set(0);
    y.set(0);
  }

  return (
    <span
      className={`inline-flex ${className ?? ""}`}
      onPointerMove={follow}
      onPointerLeave={release}
    >
      <m.span className="inline-flex w-full" style={{ x, y }}>
        {children}
      </m.span>
    </span>
  );
}
