"use client";

import { Moon, Sun } from "lucide-react";
import { useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useCopy } from "@/components/copy/copy-provider";
import type { Light } from "@/hooks/use-light";

/**
 * A small sky on a rail. The orb rides the same value as the louvres, so it is
 * always exactly as far across as the night is down: a sun that turns into a
 * moon, over a sky that deepens and lets its stars out.
 */
export function LightSwitch({ light }: { light: Light }) {
  const { value, night, toggle } = light;
  const copy = useCopy("world");
  /* The orb travels 1.5 of its own widths (see .light-switch-track). */
  const x = useTransform(value, (p) => `${p * 150}%`);
  const sunTurn = useTransform(value, [0, 0.55], [0, 90]);
  const sunFade = useTransform(value, [0.15, 0.5], [1, 0]);
  const moonTurn = useTransform(value, [0.45, 1], [-70, 0]);
  const moonFade = useTransform(value, [0.5, 0.85], [0, 1]);
  const dusk = useTransform(value, [0, 1], [0, 1]);
  const stars = useTransform(value, [0.55, 1], [0, 1]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={night}
      aria-label={copy.switch}
      className="light-switch"
      onClick={toggle}
    >
      <span className="light-switch-word" data-on={!night} aria-hidden="true">
        {copy.day}
      </span>
      <span className="light-switch-track" aria-hidden="true">
        <m.span className="light-switch-sky light-switch-sky-night" style={{ opacity: dusk }} />
        <m.span className="light-switch-stars" style={{ opacity: stars }} />
        <m.span className="light-switch-orb" style={{ x }}>
          <m.span className="light-switch-glyph" style={{ rotate: sunTurn, opacity: sunFade }}>
            <Sun size={14} strokeWidth={1.75} />
          </m.span>
          <m.span className="light-switch-glyph" style={{ rotate: moonTurn, opacity: moonFade }}>
            <Moon size={13} strokeWidth={1.75} />
          </m.span>
        </m.span>
      </span>
      <span className="light-switch-word" data-on={night} aria-hidden="true">
        {copy.night}
      </span>
    </button>
  );
}

/** Noon to midnight in whole hours, turning with the louvres. */
export function LightClock({ light }: { light: Light }) {
  const time = useTransform(light.value, (p) => {
    const hour = Math.round(12 + 12 * p) % 24;
    return `${String(hour).padStart(2, "0")}:00`;
  });
  return <m.span className="world-clock-time">{time}</m.span>;
}
