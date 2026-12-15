"use client";

/**
 * Odometer digits. Adapted from Motion Primitives "Sliding Number". Changes: all
 * digits derive from one motion value with true carry, so a number never shows a
 * reading the instrument did not pass through; the original springs each digit
 * on its own and lets them disagree mid-flight. It is painted by CSS, so it
 * adds no stray digits to the page's text: write the reading beside it, `sr-only`.
 */
import { type MotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";

type ReelProps = {
  value: MotionValue<number>;
  /** Digits before the decimal point. */
  digits: number;
  decimals?: number;
  /** "3.4" rather than "03.4". */
  trim?: boolean;
  className?: string;
};

const FACE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

export function Reel({ value, digits, decimals = 0, trim = false, className }: ReelProps) {
  const finest = 10 ** -decimals;
  const whole = Array.from({ length: digits }, (_, i) => 10 ** (digits - 1 - i));
  const parts = Array.from({ length: decimals }, (_, i) => 10 ** -(i + 1));

  return (
    <span className={`reel ${className ?? ""}`} aria-hidden="true">
      {whole.map((place) => (
        <Digit key={place} value={value} place={place} finest={finest} trim={trim && place > 1} />
      ))}
      {decimals > 0 ? <span className="reel-point" /> : null}
      {parts.map((place) => (
        <Digit key={place} value={value} place={place} finest={finest} trim={false} />
      ))}
    </span>
  );
}

type DigitProps = { value: MotionValue<number>; place: number; finest: number; trim: boolean };

function Digit({ value, place, finest, trim }: DigitProps) {
  const y = useTransform(value, (v) => {
    const scaled = v / place;
    if (place === finest) return `${(-(((scaled % 10) + 10) % 10) * 100) / FACE.length}%`;
    const turned = Math.floor(scaled);
    const window = finest / place;
    const carry = Math.max(0, (scaled - turned - (1 - window)) / window);
    return `${(-((turned % 10) + Math.min(1, carry)) * 100) / FACE.length}%`;
  });
  const opacity = useTransform(value, (v) => (trim && v < place - finest / 2 ? 0 : 1));

  return (
    <span className="reel-window">
      <m.span className="reel-strip" style={{ y, opacity }}>
        {FACE.map((face, index) => (
          <span key={index} data-face={face} />
        ))}
      </m.span>
    </span>
  );
}
