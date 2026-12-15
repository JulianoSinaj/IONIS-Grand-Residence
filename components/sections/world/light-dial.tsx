"use client";

import { useMotionValueEvent } from "motion/react";
import { type PointerEvent, type RefObject, useRef } from "react";
import type { Light } from "@/hooks/use-light";

const TICKS = Array.from({ length: 48 }, (_, index) => index * 7.5);

type Grip = { angle: number; from: number; turned: boolean };

/** Degrees of the pointer around the dial, or null where the hub is too close to tell. */
function angleAt(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  return Math.hypot(x, y) < 16 ? null : (Math.atan2(y, x) * 180) / Math.PI;
}

const shortest = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;

/**
 * A sky on a disc. Half a turn sets the sun under the horizon and lifts the
 * moon. Tap to switch, or turn it by hand and the whole chapter follows.
 */
export function LightDial({ light, ref }: { light: Light; ref: RefObject<HTMLButtonElement | null> }) {
  const { value, night, toggle, follow, settle } = light;
  const sky = useRef<SVGGElement>(null);
  const grip = useRef<Grip | null>(null);
  const turned = useRef(false);

  useMotionValueEvent(value, "change", (p) => {
    sky.current?.setAttribute("transform", `rotate(${(p * 180).toFixed(2)})`);
  });

  function release() {
    if (grip.current?.turned) settle();
    grip.current = null;
  }

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={night}
      // Both words on the dial, so either can be spoken to press it.
      aria-label="Daylight, Midnight light"
      className="light-dial glass glass-dense backdrop-blur-xl"
      onClick={() => {
        if (!turned.current) toggle();
        turned.current = false;
      }}
      onPointerDown={(event) => {
        turned.current = false;
        const angle = angleAt(event);
        if (event.button !== 0 || grip.current || angle === null) return;
        grip.current = { angle, from: value.get() * 180, turned: false };
      }}
      onPointerMove={(event) => {
        const hold = grip.current;
        const angle = hold && angleAt(event);
        if (!hold || angle === null) return;
        const by = shortest(angle - hold.angle);
        if (!hold.turned) {
          if (Math.abs(by) < 6) return;
          hold.turned = true;
          turned.current = true;
          hold.angle = angle;
          hold.from = value.get() * 180;
          event.currentTarget.setPointerCapture(event.pointerId);
          return;
        }
        // Counted from the last position, so a long turn never wraps around.
        hold.from += by;
        hold.angle = angle;
        follow(hold.from / 180);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={() => {
        if (!grip.current?.turned) grip.current = null;
      }}
    >
      <svg viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
        <clipPath id="above-horizon">
          <rect x="-100" y="-100" width="200" height="104" />
        </clipPath>
        <g clipPath="url(#above-horizon)">
          <g ref={sky}>
            <circle className="dial-halo" cy="-48" r="30" />
            <circle className="dial-sun" cy="-48" r="13" />
            <path className="dial-moon" d="M5.5 37.2A13 13 0 1 0 5.5 58.8A10.4 10.4 0 0 1 5.5 37.2Z" />
            {TICKS.map((degrees) => (
              <path
                key={degrees}
                className="dial-tick"
                d={degrees % 45 === 0 ? "M0-92V-83" : "M0-92V-87.5"}
                transform={`rotate(${degrees})`}
              />
            ))}
          </g>
        </g>
        <path className="dial-horizon" d="M-92 4H92" />
      </svg>
      <span className="dial-words" aria-hidden="true">
        <span data-on={!night}>Daylight</span>{" "}
        <span data-on={night}>Midnight</span>
      </span>
    </button>
  );
}
