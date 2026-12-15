/** The sheet the plans are drawn on: its frame, its grid, its sea. */
import { yacht } from "./furniture";
import { box, dimensionX, dimensionY, f, onBearing, type Point, put } from "./geometry";
import { GRID, PLATE } from "./plates";

/** The part of the drawing that must always fit, in metres. Sea runs on beyond it. */
export const SHEET = { x: -5.6, y: -5.4, width: 44.8, height: 31.4 } as const;
export const VIEW_BOX = `${SHEET.x} ${SHEET.y} ${SHEET.width} ${SHEET.height}`;

/** A point on the sheet as shares of its width and height. */
export const shareOf = ([x, y]: Point) => ({
  left: `${(((x - SHEET.x) / SHEET.width) * 100).toFixed(3)}%`,
  top: `${(((y - SHEET.y) / SHEET.height) * 100).toFixed(3)}%`,
});

/* ── Grid lines and dimensions ──────────────────────────────────────── */

const BUBBLE = 0.62;
export const AXES = {
  columns: GRID.x.map((x, i) => ({ at: [x, -4.55] as Point, name: String(i + 1) })),
  rows: GRID.y.map((y, i) => ({ at: [-4.75, y] as Point, name: "JKL"[i] })),
  radius: BUBBLE,
  lines:
    GRID.x.map((x) => `M${f(x)} ${f(-4.55 + BUBBLE)}V${f(PLATE.depth + 0.6)}`).join("") +
    GRID.y.map((y) => `M${f(-4.75 + BUBBLE)} ${f(y)}H${f(PLATE.width + 0.6)}`).join(""),
} as const;

const metres = (value: number) => value.toFixed(2);
export const DIMENSIONS = {
  lines: dimensionX(-1.5, GRID.x) + dimensionX(-2.75, [0, PLATE.width]) + dimensionY(-3.25, GRID.y),
  figures: [
    ...GRID.x.slice(1).map((x, i) => ({
      at: [(x + GRID.x[i]) / 2, -1.72] as Point,
      text: metres(x - GRID.x[i]),
      upright: false,
    })),
    { at: [PLATE.width / 2, -2.97] as Point, text: metres(PLATE.width), upright: false },
    ...GRID.y.slice(1).map((y, i) => ({
      at: [-3.47, (y + GRID.y[i]) / 2] as Point,
      text: metres(y - GRID.y[i]),
      upright: true,
    })),
  ],
} as const;

/* ── The marina, where the sheet runs out to sea ────────────────────── */

const berths = [26.5, 30.2, 33.9, 37.6, 41.3, 45];
export const MARINA = {
  quays:
    box(23.6, 41.4, 30, 1) +
    berths.map((x) => box(x - 0.25, 36.2, 0.5, 5.2)).join("") +
    "M23.6 42.4C21.6 45 20.8 49 21.4 54",
  boats: berths
    .flatMap((x, i) => [
      put(yacht(4 + (i % 3) * 0.6), x + 1.25, 41.1, "n"),
      ...(i % 2 ? [put(yacht(3.6), x + 2.6, 41.1, "n")] : []),
      ...(i % 3 === 1 ? [put(yacht(6.4), x - 2, 44.6, "e")] : []),
    ])
    .join(""),
} as const;

/* ── Sightlines ─────────────────────────────────────────────────────── */

/** A protractor: a tick every five degrees, longer every fifteen. */
export const PROTRACTOR = Array.from({ length: 72 }, (_, i) => {
  const bearing = i * 5;
  const long = bearing % 15 === 0;
  const [x0, y0] = onBearing([0, 0], long ? 0.93 : 0.965, bearing);
  const [x1, y1] = onBearing([0, 0], 1, bearing);
  return `M${x0.toFixed(4)} ${y0.toFixed(4)}L${x1.toFixed(4)} ${y1.toFixed(4)}`;
}).join("");
