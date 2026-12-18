/**
 * The seam into the contact chapter: one small breaking wave rising from the
 * horizon at the left edge. Drawn at a fixed 5:1 so the curl never stretches
 * or crops; the horizon carries on as a hairline beside it (contact.css).
 */

/* The surface, left to right. Under the lip the path runs back on itself, so
   the barrel stays open and the white above shows through it. */
const SURFACE =
  "M0 120 C60 120 110 112 160 90 C210 68 245 30 300 18 C345 8 388 18 404 42 " +
  "C410 52 408 62 400 64 C394 52 380 46 366 48 C344 52 334 72 340 88 " +
  "C346 104 364 110 382 106 C404 101 420 108 440 114 C470 120 520 120 600 120";

/* Foam spiral inside the barrel. */
const CURL = "M400 64 C384 58 364 64 362 82 C361 96 376 100 384 92 C390 86 386 78 378 79";

export function WaveCrest({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 120"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="wave-body" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="120">
          <stop offset="0" style={{ stopColor: "var(--navy-700)" }} />
          <stop offset="1" style={{ stopColor: "var(--navy-900)" }} />
        </linearGradient>
        {/* The crest line fades out where the wave lies down into the horizon. */}
        <linearGradient id="wave-crest" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="0">
          <stop offset="0" style={{ stopColor: "var(--champagne-300)" }} />
          <stop offset="0.7" style={{ stopColor: "var(--champagne-300)" }} />
          <stop offset="1" style={{ stopColor: "var(--champagne-300)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d={`${SURFACE} V121 H0 Z`} fill="url(#wave-body)" />
      <path d={SURFACE} className="wave-line" />
      <path d={CURL} className="wave-line" />
    </svg>
  );
}
