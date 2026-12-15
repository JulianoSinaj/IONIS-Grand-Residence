import type { CSSProperties } from "react";

const TICKS = Array.from({ length: 24 }, (_, i) => i * 15)
  .map((degrees) => {
    const angle = (degrees * Math.PI) / 180;
    const inner = degrees % 90 === 0 ? 37 : 41;
    const at = (radius: number) =>
      `${(50 + radius * Math.sin(angle)).toFixed(1)} ${(50 - radius * Math.cos(angle)).toFixed(1)}`;
    return `M${at(inner)}L${at(45)}`;
  })
  .join("");

/** A small rose: north is up, the needle points along the terrace. */
export function Compass({ bearing, className }: { bearing: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`compass ${className ?? ""}`}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="50" cy="50" r="45" opacity="0.4" />
      <path d={TICKS} opacity="0.7" />
      <path d="M47.2 27.5v-8l5.6 8v-8" strokeWidth="1.5" />
      <g className="compass-needle" style={{ "--bearing": `${bearing}deg` } as CSSProperties}>
        <path className="compass-ray" d="M50 50V12" strokeWidth="2" />
        <path className="compass-ray" d="M45.6 20 50 11l4.4 9" strokeWidth="2" />
        <path d="M50 50v18" opacity="0.5" />
      </g>
      <circle cx="50" cy="50" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}
