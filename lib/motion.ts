/**
 * The motion vocabulary. Every ease, duration and spring on the site comes from
 * here; `lib/gsap.ts` registers the same curves as named CustomEases and
 * `styles/tokens.css` mirrors them for CSS transitions.
 */
import type { Transition } from "motion/react";

type Bezier = [number, number, number, number];

export const ease = {
  /** Entrances, line reveals, image masks. */
  architecturalReveal: [0.16, 1, 0.3, 1] as Bezier,
  /** Moves between two on-screen states, such as the veil. */
  curtainLift: [0.77, 0, 0.175, 1] as Bezier,
  /** Day ⇄ night. A circle's area grows with the square of its radius, so it
      needs a softer middle than a straight edge does. */
  duskfall: [0.45, 0.02, 0.3, 1] as Bezier,
  /** Sheets, panels and exits. */
  silkExit: [0.32, 0.72, 0, 1] as Bezier,
  /** Hover and press feedback. */
  touch: [0.23, 1, 0.32, 1] as Bezier,
};

/** Seconds. Exits run at about 70% of their entrance. */
export const duration = {
  press: 0.14,
  hover: 0.22,
  panel: 0.42,
  panelExit: 0.3,
  /** Day ⇄ night: nine louvres, each a beat behind the last. */
  light: 1.7,
  reveal: 1.1,
  /** How long the gallery card rests on one render, dissolve included. */
  shot: 2.5,
};

export const spring = {
  /** Gold slice, sea, numerals. Critically damped: an instrument does not bounce. */
  glide: { type: "spring", stiffness: 170, damping: 26, mass: 0.9 },
  /** Keyboard steps settle sooner than pointer moves. */
  step: { type: "spring", stiffness: 420, damping: 42, mass: 0.9 },
  /** Closes the gap to a pointer that has just grabbed the slice. */
  catch: { type: "spring", stiffness: 900, damping: 60, mass: 0.9 },
  /** Slice → blueprint sheet. The one move allowed to take its time. */
  morph: { type: "spring", stiffness: 78, damping: 18 },
  /** Sheet → slice. Leaving is quicker than arriving. */
  fold: { type: "spring", stiffness: 150, damping: 25 },
  /** Blueprint pan and zoom. */
  camera: { type: "spring", stiffness: 170, damping: 26 },
  /** Pills, knobs, magnetic buttons. */
  tactile: { type: "spring", stiffness: 420, damping: 32 },
} satisfies Record<string, Transition>;

/** Scroll-linked tweens trail the scroll by this many seconds. */
export const scrub = 0.8;

export const query = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 64rem)",
  /** Where the deck gains its rail, its readings and its side panel. */
  deck: "(min-width: 72rem)",
  hover: "(hover: hover) and (pointer: fine)",
} as const;
