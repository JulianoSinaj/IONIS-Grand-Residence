/**
 * Lab only. The real project's three attached towers, as data. Heights follow
 * the brief (levels 0–6, 0–14, 0–29); footprints are illustrative, read off the
 * reference photo, and availability is sample data.
 */

export type TowerId = "A" | "B" | "C";
export type Status = "available" | "reserved" | "sold";

/** Metres from one floor to the next. */
export const STOREY = 3.4;
/** The highest level in the complex. Every tower starts at level 0. */
export const TOP = 29;
/** Where the lab opens: the climb ends here. */
export const OPENING = { level: 12, tower: "B" as TowerId };

type Tower = {
  id: TowerId;
  top: number;
  /** Footprint in metres: x to the right, y away from the marina. */
  x: readonly [number, number];
  y: readonly [number, number];
  /** Sample residences per floor. */
  units: number;
};

export const TOWERS: Record<TowerId, Tower> = {
  A: { id: "A", top: 29, x: [14, 42], y: [17, 33], units: 2 },
  B: { id: "B", top: 14, x: [0, 28], y: [0, 17], units: 4 },
  C: { id: "C", top: 6, x: [28, 62], y: [3, 17], units: 5 },
};

/** Tallest first: the order they are offered in. */
export const OFFERED: readonly TowerId[] = ["A", "B", "C"];
/** Back to front: the order they are drawn in, so nearer towers cover farther ones. */
export const PAINTED: readonly TowerId[] = ["A", "B", "C"];
/** Left to right, as they stand seen from the marina. */
export const STANDING: readonly TowerId[] = ["B", "A", "C"];

export const LEVELS = Array.from({ length: TOP + 1 }, (_, index) => index);

export const clampLevel = (value: number) => Math.min(TOP, Math.max(0, value));
export const reaches = (id: TowerId, level: number) => level <= TOWERS[id].top;
export const heightOf = (id: TowerId) => (TOWERS[id].top + 1) * STOREY;

/** A tower's last level, keyed by level: the wheel and the ladder mark these. */
export const CAPS = new Map<number, TowerId>(OFFERED.map((id) => [TOWERS[id].top, id]));

/**
 * The tower a level is shown on: the one picked, or else the shortest taller
 * one that reaches it. Coming back down, the picked tower takes over again.
 */
export function resolve(preferred: TowerId, level: number): TowerId {
  if (reaches(preferred, level)) return preferred;
  const taller = OFFERED.filter((id) => TOWERS[id].top > TOWERS[preferred].top).sort(
    (a, b) => TOWERS[a].top - TOWERS[b].top,
  );
  return taller.find((id) => reaches(id, level)) ?? "A";
}

/** A nearer tower hides this one up to its own top. */
export function hides(front: TowerId, behind: TowerId, level: number): boolean {
  return behind === "A" && front !== "A" && level <= TOWERS[front].top;
}

/* ── Readings ───────────────────────────────────────────────────── */

/** Metres above the marina, at the floor of a level. */
export const altitudeOf = (level: number) => level * STOREY;

/** Eye height over the floor, for the horizon. */
const EYE = 1.7;
const horizonAt = (floor: number) => Math.round(35.7 * Math.sqrt(altitudeOf(floor) + EYE)) / 10;

/** Distance to the sea horizon in km. Between floors it glides; on one it rests on a tenth. */
export function horizonOf(level: number): number {
  const below = Math.floor(level);
  const from = horizonAt(below);
  return from + (horizonAt(below + 1) - from) * (level - below);
}

export const twoDigits = (value: number) => String(Math.round(value)).padStart(2, "0");

/* ── Sample availability ────────────────────────────────────────── */

export type Unit = { code: string; status: Status };

export const STATUS_LABEL: Record<Status, string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};

/** Mulberry32: the same sample every visit, without a table to maintain. */
function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let r = Math.imul(state ^ (state >>> 15), 1 | state);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const registry = new Map<string, readonly Unit[]>();

export function unitsOn(id: TowerId, level: number): readonly Unit[] {
  const key = `${id}${level}`;
  const known = registry.get(key);
  if (known) return known;
  const units: Unit[] = [];
  if (level > 0 && reaches(id, level)) {
    const roll = seeded(id.charCodeAt(0) * 977 + level * 131);
    for (let index = 0; index < TOWERS[id].units; index += 1) {
      const chance = roll();
      units.push({
        code: `${id}${twoDigits(level)}.${index + 1}`,
        status: chance < 0.36 ? "available" : chance < 0.52 ? "reserved" : "sold",
      });
    }
  }
  registry.set(key, units);
  return units;
}

export const availableOn = (id: TowerId, level: number) =>
  unitsOn(id, level).filter((unit) => unit.status === "available").length;

/** "2 available", "None available", "Ground level". */
export function availabilityText(id: TowerId, level: number): string {
  if (level === 0) return "Ground level";
  const count = availableOn(id, level);
  return count > 0 ? `${count} available` : "None available";
}

/** One sentence for screen readers: the facts the readings show. */
export function describe(id: TowerId, level: number): string {
  return `Level ${level}, tower ${id}, ${altitudeOf(level).toFixed(1)} meters`;
}

/* ── Drawing ────────────────────────────────────────────────────── */

export type Pt = readonly [number, number];
/** A drawing's own box, in metres: what its viewBox shows. */
export type Frame = { x: number; y: number; w: number; h: number };

/** Oblique projection: front faces true, depth rising up and to the right at 32°, half scale. */
export const KC = 0.424;
export const KS = 0.265;
export const oblique = (x: number, y: number, z: number): Pt => [x + y * KC, -(z + y * KS)];

export const viewBox = (frame: Frame) => `${frame.x} ${frame.y} ${frame.w} ${frame.h}`;

/** Positions inside a frame, as percentages of its box. */
export const share = {
  x: (frame: Frame, x: number) => ((x - frame.x) / frame.w) * 100,
  y: (frame: Frame, y: number) => ((y - frame.y) / frame.h) * 100,
  /** A height in metres. */
  h: (frame: Frame, metres: number) => (metres / frame.h) * 100,
};

export function path(points: readonly Pt[], close = true): string {
  const d = points
    .map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`)
    .join("");
  return close ? `${d}Z` : d;
}

/** The faces of a tower between two heights, seen from the marina. */
export function box(id: TowerId, z0: number, z1: number) {
  const {
    x: [x0, x1],
    y: [y0, y1],
  } = TOWERS[id];
  const P = oblique;
  return {
    front: [P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1)] as const,
    side: [P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)] as const,
    top: [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)] as const,
    /** Front and side together. */
    outline: [P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1), P(x0, y0, z1)] as const,
    /** The corner between front and side. */
    corner: [P(x1, y0, z0), P(x1, y0, z1)] as const,
  };
}

/** Pointer position → drawing coordinates. The box and the frame share one aspect. */
export function toDrawing(frame: Frame, rect: DOMRect, clientX: number, clientY: number): Pt {
  return [
    frame.x + ((clientX - rect.left) / rect.width) * frame.w,
    frame.y + ((clientY - rect.top) / rect.height) * frame.h,
  ];
}

function inside([px, py]: Pt, polygon: readonly Pt[]): boolean {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

export type Hit = { id: TowerId; level: number };

const levelOfHeight = (id: TowerId, z: number) =>
  Math.min(TOWERS[id].top, Math.max(0, Math.floor(z / STOREY)));

/**
 * Which floor of which tower is under a point of the oblique drawing, between
 * two heights. Nearest tower first, as they cover one another.
 */
export function hitBox(point: Pt, id: TowerId, z0: number, z1: number): number | null {
  const faces = box(id, z0, z1);
  const {
    x: [, x1],
    y: [y0],
  } = TOWERS[id];
  const [px, py] = point;
  if (inside(point, faces.top)) return levelOfHeight(id, z1 - STOREY / 2);
  if (inside(point, faces.front)) return levelOfHeight(id, -py - y0 * KS);
  if (inside(point, faces.side)) {
    const depth = (px - x1) / KC;
    return levelOfHeight(id, -py - depth * KS);
  }
  return null;
}

export function hitOblique(point: Pt): Hit | null {
  for (const id of [...PAINTED].reverse()) {
    const level = hitBox(point, id, 0, heightOf(id));
    if (level !== null) return { id, level };
  }
  return null;
}
