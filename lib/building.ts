/**
 * The building as data. Altitude and horizon are computed; availability is
 * sample data and is labelled illustrative wherever it appears.
 */
/** The building as built: floors above ground, and below it parking (−1 to −3) and the spa (−4). */
export const STORIES = 29;
export const BASEMENTS = 4;
/** Levels the elevation deck draws; it predates the 29-story brief. */
export const LEVELS = 28;
export const OPENING_LEVEL = 22;
const STORY_METERS = 3.4;

export type ZoneId = "podium" | "hotel" | "residences" | "penthouse";

/** Names and one-liners are in `lib/copy`, under `deck.zones`. */
export type Zone = {
  id: ZoneId;
  from: number;
  to: number;
  /** Where the pill lands: a level worth seeing, not always the first. */
  visit: number;
};

export const ZONES: readonly Zone[] = [
  { id: "podium", from: 1, to: 2, visit: 1 },
  { id: "hotel", from: 3, to: 8, visit: 6 },
  { id: "residences", from: 9, to: 26, visit: 18 },
  { id: "penthouse", from: 27, to: 28, visit: 28 },
];

export const clampLevel = (value: number) => Math.min(LEVELS, Math.max(1, value));

export function zoneOf(level: number): Zone {
  return ZONES.find((zone) => level <= zone.to) ?? ZONES[ZONES.length - 1];
}

/** Metres above the marina at the top of a level. */
export const altitudeOf = (level: number) => level * STORY_METERS;

/** Distance to the sea horizon in kilometres, from that height, to the 0.1. */
const horizonAt = (floor: number) => Math.round(35.7 * Math.sqrt(altitudeOf(floor))) / 10;

/** Between floors the reading glides; on a floor it rests on a whole tenth. */
export function horizonOf(level: number): number {
  const below = Math.floor(level);
  const from = horizonAt(below);
  return from + (horizonAt(below + 1) - from) * (level - below);
}

export const twoDigits = (level: number) => String(level).padStart(2, "0");

/* ── Residences ─────────────────────────────────────────────────────── */

export type Status = "available" | "reserved" | "sold";
export type Position = "A" | "B" | "C" | "D";

/** Named in `lib/copy`, under `deck.typology`. */
export type Typology = "cornerSuite" | "terraceSuite" | "threeBedroom" | "oneBedroom" | "penthouse";

const STATUS_CODE: Record<string, Status> = { a: "available", r: "reserved", s: "sold" };

/** Level → status of A, B, C, D (A, B in the penthouses). */
const LEDGER: Record<number, string> = {
  3: "ssrs",
  4: "sass",
  5: "rssa",
  6: "asas",
  7: "ssar",
  8: "srsa",
  9: "sass",
  10: "ssrs",
  11: "asss",
  12: "ssss",
  13: "srsa",
  14: "assr",
  15: "ssas",
  16: "rass",
  17: "sara",
  18: "asra",
  19: "saas",
  20: "rasa",
  21: "asar",
  22: "aara",
  23: "araa",
  24: "raas",
  25: "aasa",
  26: "sraa",
  27: "sa",
  28: "ar",
};

export type Unit = {
  /** "22A" */
  code: string;
  level: number;
  position: Position;
  status: Status;
  typology: Typology;
  /** Compass bearing of the main terrace, in degrees. */
  bearing: number;
  /** Width of the open view, in degrees. */
  spread: number;
};

const POSITIONS: readonly Position[] = ["A", "B", "C", "D"];

type Kind = { typology: Typology; bearing: number; spread: number };

const CORNER = { A: { bearing: 245, spread: 148 }, D: { bearing: 205, spread: 148 } };
const CENTER = { bearing: 225, spread: 112 };

const KINDS: Record<Exclude<ZoneId, "podium">, Partial<Record<Position, Kind>>> = {
  hotel: {
    A: { typology: "cornerSuite", ...CORNER.A },
    B: { typology: "terraceSuite", ...CENTER },
    C: { typology: "terraceSuite", ...CENTER },
    D: { typology: "cornerSuite", ...CORNER.D },
  },
  residences: {
    A: { typology: "threeBedroom", ...CORNER.A },
    B: { typology: "oneBedroom", ...CENTER },
    C: { typology: "oneBedroom", ...CENTER },
    D: { typology: "threeBedroom", ...CORNER.D },
  },
  penthouse: {
    A: { typology: "penthouse", bearing: 240, spread: 176 },
    B: { typology: "penthouse", bearing: 210, spread: 176 },
  },
};

const registry = new Map<number, readonly Unit[]>();

export function unitsOn(level: number): readonly Unit[] {
  const known = registry.get(level);
  if (known) return known;

  const zone = zoneOf(level);
  const units: Unit[] = [];
  if (zone.id !== "podium") {
    [...(LEDGER[level] ?? "")].forEach((letter, index) => {
      const position = POSITIONS[index];
      const kind = KINDS[zone.id as Exclude<ZoneId, "podium">][position];
      if (!kind) return;
      units.push({
        code: `${twoDigits(level)}${position}`,
        level,
        position,
        status: STATUS_CODE[letter],
        ...kind,
      });
    });
  }
  registry.set(level, units);
  return units;
}

export const availableOn = (level: number) =>
  unitsOn(level).filter((unit) => unit.status === "available").length;

/** The closest level, in the same zone, where the same position is available. */
export function nearestAvailable(unit: Unit): Unit | null {
  const zone = zoneOf(unit.level);
  for (let step = 1; step <= LEVELS; step += 1) {
    for (const level of [unit.level + step, unit.level - step]) {
      if (level < zone.from || level > zone.to) continue;
      const match = unitsOn(level).find(
        (other) => other.position === unit.position && other.status === "available",
      );
      if (match) return match;
    }
  }
  return null;
}

/** Which of the sixteen points of the compass a bearing falls on, clockwise from north. */
export const compassIndex = (bearing: number) => Math.round(bearing / 22.5) % 16;
