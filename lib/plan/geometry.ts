/**
 * Drawing primitives for the floorplates. Everything is in metres: x runs to the
 * south-east, y runs down the sheet toward the sea (south-west).
 */
export type Point = readonly [number, number];
export type Span = readonly [from: number, to: number];

/** Two decimals is a centimetre: finer than any line we draw. */
export const f = (value: number) => String(Math.round(value * 100) / 100);

const rect = (x0: number, y0: number, x1: number, y1: number) =>
  `M${f(x0)} ${f(y0)}H${f(x1)}V${f(y1)}H${f(x0)}Z`;

/** The solid stretches of a wall, once its openings are taken out. */
function solids(from: number, to: number, openings: readonly Span[]): Span[] {
  const runs: Span[] = [];
  let at = from;
  for (const [a, b] of [...openings].sort((p, q) => p[0] - q[0])) {
    if (a > at) runs.push([at, a]);
    at = b;
  }
  if (at < to) runs.push([at, to]);
  return runs;
}

/** A wall running left to right, centred on `y`. */
export const wallX = (y: number, from: number, to: number, t: number, openings: Span[] = []) =>
  solids(from, to, openings)
    .map(([a, b]) => rect(a, y - t / 2, b, y + t / 2))
    .join("");

/** A wall running down the sheet, centred on `x`. */
export const wallY = (x: number, from: number, to: number, t: number, openings: Span[] = []) =>
  solids(from, to, openings)
    .map(([a, b]) => rect(x - t / 2, a, x + t / 2, b))
    .join("");

export const box = (x: number, y: number, w: number, h: number) => rect(x, y, x + w, y + h);

/** Fixed glazing: both faces of the frame and the glass between them. */
export const glassX = (y: number, spans: readonly Span[], t: number) =>
  spans
    .map(([a, b]) => [-t / 2, 0, t / 2].map((o) => `M${f(a)} ${f(y + o)}H${f(b)}`).join(""))
    .join("");
export const glassY = (x: number, spans: readonly Span[], t: number) =>
  spans
    .map(([a, b]) => [-t / 2, 0, t / 2].map((o) => `M${f(x + o)} ${f(a)}V${f(b)}`).join(""))
    .join("");

/** Sliding doors: panels on two tracks, overlapping by a hand's width. */
export const slidersX = (y: number, spans: readonly Span[], panel = 1.5) =>
  spans
    .map(([a, b]) => {
      const count = Math.max(2, Math.round((b - a) / panel));
      const width = (b - a) / count;
      return Array.from({ length: count }, (_, i) => {
        const track = y + (i % 2 ? 0.07 : -0.07);
        const x = a + i * width;
        return `M${f(x - (i ? 0.08 : 0))} ${f(track)}H${f(x + width)}M${f(x)} ${f(y - 0.14)}V${f(y + 0.14)}`;
      }).join("");
    })
    .join("");

const COMPASS = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] } as const;
type Way = keyof typeof COMPASS;

/** A door leaf, standing open, and the arc it sweeps. */
export function door(x: number, y: number, shut: Way, open: Way, width = 0.9): string {
  const [sx, sy] = COMPASS[shut];
  const [ox, oy] = COMPASS[open];
  const sweep = ox * sy - oy * sx > 0 ? 1 : 0;
  return (
    `M${f(x)} ${f(y)}L${f(x + ox * width)} ${f(y + oy * width)}` +
    `A${f(width)} ${f(width)} 0 0 ${sweep} ${f(x + sx * width)} ${f(y + sy * width)}`
  );
}

/** Fitted cupboards: the carcass and its hanging rail. */
export const wardrobe = (x: number, y: number, w: number, h: number) =>
  box(x, y, w, h) +
  (w > h
    ? `M${f(x + 0.08)} ${f(y + h / 2)}H${f(x + w - 0.08)}`
    : `M${f(x + w / 2)} ${f(y + 0.08)}V${f(y + h - 0.08)}`);

/** A void through every floor, crossed the way drawings cross them. */
export const shaft = (x: number, y: number, w: number, h: number) =>
  `${box(x, y, w, h)}M${f(x)} ${f(y)}L${f(x + w)} ${f(y + h)}M${f(x + w)} ${f(y)}L${f(x)} ${f(y + h)}`;

/* ── Placing ────────────────────────────────────────────────────────── */

/** Rounded rectangle, disc and oval: most furniture is made of these. */
export function pane(x: number, y: number, w: number, h: number, r: number): string {
  const arc = (px: number, py: number) => `A${f(r)} ${f(r)} 0 0 1 ${f(px)} ${f(py)}`;
  return (
    `M${f(x + r)} ${f(y)}H${f(x + w - r)}${arc(x + w, y + r)}V${f(y + h - r)}${arc(x + w - r, y + h)}` +
    `H${f(x + r)}${arc(x, y + h - r)}V${f(y + r)}${arc(x + r, y)}Z`
  );
}
export const oval = (x: number, y: number, rx: number, ry: number) =>
  `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`;
export const disc = (x: number, y: number, r: number) => oval(x, y, r, r);

/** x' = ax + cy + e, y' = bx + dy + f, for quarter turns and mirrors only. */
type Matrix = readonly [a: number, b: number, c: number, d: number, e: number, f: number];

function carry(path: string, [a, b, c, d, e, g]: Matrix): string {
  const flips = a * d - b * c < 0;
  const turned = a === 0;
  let x = 0;
  let y = 0;
  const to = (px: number, py: number) => `${f(a * px + c * py + e)} ${f(b * px + d * py + g)}`;

  return path.replace(/([MLHVCAZ])([^MLHVCAZ]*)/g, (_, command: string, rest: string) => {
    const n = (rest.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "Z") return "Z";
    if (command === "H") x = n[0];
    else if (command === "V") y = n[0];
    else [x, y] = n.slice(-2);
    if (command === "M") return `M${to(x, y)}`;
    if (command === "C") return `C${to(n[0], n[1])} ${to(n[2], n[3])} ${to(x, y)}`;
    if (command === "A") {
      const [rx, ry] = turned ? [n[1], n[0]] : n;
      return `A${f(rx)} ${f(ry)} 0 ${n[3]} ${flips ? 1 - n[4] : n[4]} ${to(x, y)}`;
    }
    return `L${to(x, y)}`;
  });
}

/** The way a piece faces on the sheet: `s` looks at the sea. */
export type Facing = "n" | "e" | "s" | "w";
const FACING = { s: [1, 0, 0, 1], n: [-1, 0, 0, -1], e: [0, -1, 1, 0], w: [0, 1, -1, 0] } as const;

/** Pieces are drawn with the middle of their back edge at 0,0, facing the sea. */
export const put = (path: string, x: number, y: number, facing: Facing = "s") =>
  carry(path, [...FACING[facing], x, y]);

/** Slides a drawing sideways, or turns it over about `x = width / 2`. */
export const shift = (path: string, x: number) => carry(path, [1, 0, 0, 1, x, 0]);
export const mirror = (path: string, width: number) => carry(path, [-1, 0, 0, 1, width, 0]);

/**
 * Turning a drawing over also reverses its outlines, and two overlapping walls
 * wound in opposite directions would cancel out where they meet. This walks
 * straight-edged outlines the other way round again.
 */
export const rewound = (path: string) =>
  path.replace(/M([^MACZ]*)Z/g, (_, corners: string) => `M${corners.split("L").reverse().join("L")}Z`);

/* ── Curves ─────────────────────────────────────────────────────────── */

type Cubic = readonly [Point, Point, Point, Point];

/** A smooth line through every knot (centripetal enough for gentle terraces). */
export function smooth(knots: readonly Point[]): Cubic[] {
  const at = (i: number) => knots[Math.min(knots.length - 1, Math.max(0, i))];
  return knots.slice(0, -1).map((start, i) => {
    const end = at(i + 1);
    const before = at(i - 1);
    const after = at(i + 2);
    return [
      start,
      [start[0] + (end[0] - before[0]) / 6, start[1] + (end[1] - before[1]) / 6],
      [end[0] - (after[0] - start[0]) / 6, end[1] - (after[1] - start[1]) / 6],
      end,
    ];
  });
}

const pair = (p: Point) => `${f(p[0])} ${f(p[1])}`;

export const curve = (segments: readonly Cubic[], move = true) =>
  (move ? `M${pair(segments[0][0])}` : "") +
  segments.map(([, a, b, end]) => `C${pair(a)} ${pair(b)} ${pair(end)}`).join("");

/** The same curve walked the other way, to close an outline along it. */
export const reversed = (segments: readonly Cubic[]): Cubic[] =>
  [...segments].reverse().map(([a, b, c, d]) => [d, c, b, a]);

function sample(segments: readonly Cubic[], steps = 24): Point[] {
  return segments.flatMap(([a, b, c, d]) =>
    Array.from({ length: steps }, (_, i) => {
      const t = i / steps;
      const u = 1 - t;
      const mix = (k: 0 | 1) =>
        u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
      return [mix(0), mix(1)] as Point;
    }),
  );
}

/** Area enclosed by straight corners followed by a curve, in square metres. */
export function areaOf(corners: readonly Point[], edge: readonly Cubic[] = []): number {
  const points = [...corners, ...sample(edge), ...(edge.length ? [edge[edge.length - 1][3]] : [])];
  let sum = 0;
  points.forEach(([x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    sum += x * ny - nx * y;
  });
  return Math.abs(sum) / 2;
}

/* ── Sheet furniture ────────────────────────────────────────────────── */

/** A dimension string: extension ticks at 45° on every grid line. */
export function dimensionX(y: number, stops: readonly number[]): string {
  const ticks = stops.map((x) => `M${f(x - 0.22)} ${f(y + 0.22)}L${f(x + 0.22)} ${f(y - 0.22)}`);
  return `M${f(stops[0] - 0.4)} ${f(y)}H${f(stops[stops.length - 1] + 0.4)}${ticks.join("")}`;
}
export function dimensionY(x: number, stops: readonly number[]): string {
  const ticks = stops.map((y) => `M${f(x - 0.22)} ${f(y + 0.22)}L${f(x + 0.22)} ${f(y - 0.22)}`);
  return `M${f(x)} ${f(stops[0] - 0.4)}V${f(stops[stops.length - 1] + 0.4)}${ticks.join("")}`;
}

/** Point on a circle, by compass bearing on this sheet (225° is straight down). */
export function onBearing(center: Point, radius: number, bearing: number): Point {
  const angle = ((bearing - 225) * Math.PI) / 180;
  return [center[0] - radius * Math.sin(angle), center[1] + radius * Math.cos(angle)];
}
