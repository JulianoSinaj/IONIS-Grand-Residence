/**
 * The four floorplates: rooms set into the structure, the terrace that wraps
 * them, and what the deck needs to know about each residence on it.
 */
import type { Position, ZoneId } from "@/lib/building";
import { lounger, parasol, round, tree } from "./furniture";
import { areaOf, box, curve, f, mirror, type Point, put, reversed, smooth } from "./geometry";
import { type Layers, merge, moved, turned } from "./layers";
import {
  center,
  core,
  corner,
  cornerSuite,
  guestRooms,
  lobby,
  penthouse,
  terraceSuite,
} from "./rooms";

export const PLATE = { width: 33.6, depth: 19 } as const;
export const GRID = { x: [0, 9.4, 16.8, 24.2, 33.6], y: [0, 8, 19] } as const;

export type UnitPlan = {
  position: Position;
  /** Interior and terrace together: the part that lights up and takes the tap. */
  outline: string;
  /** Where its label hangs, just off the terrace. */
  label: Point;
  /** Where the view opens. */
  eye: Point;
  center: Point;
  /** Square meters, measured from this drawing. */
  interior: number;
  terrace: number;
};

export type Plate = Layers & {
  slab: string;
  /** Glass balustrade: outer face, inner face, posts. */
  balustrade: string;
  posts: string;
  garden: string;
  water: string;
  /** The terrace edge again and again, widening out to sea. */
  ripples: readonly string[];
  units: readonly UnitPlan[];
};

/* ── Terrace ────────────────────────────────────────────────────────── */

type Curve = ReturnType<typeof smooth>;

/** Knots run anticlockwise, from the garden side round the sea front. */
const WAVES: Record<ZoneId, readonly Point[]> = {
  residences: [
    [0, 8.7],
    [-1.35, 10.5],
    [-2.2, 14.4],
    [-1.9, 18.9],
    [0.7, 22],
    [4.9, 22.9],
    [9.4, 21.35],
    [13.2, 22.7],
    [16.8, 21.2],
    [20.3, 22.85],
    [24.2, 21.5],
    [28.5, 23],
    [32.9, 22],
    [35.5, 18.9],
    [35.8, 14.4],
    [34.95, 10.5],
    [33.6, 8.7],
  ],
  hotel: [
    [0, 8],
    [-1.6, 10],
    [-2.1, 14.4],
    [-1.6, 18.7],
    [1.2, 21.5],
    [5.2, 22.2],
    [9.4, 21.3],
    [13.1, 22.1],
    [16.8, 21.2],
    [20.5, 22.1],
    [24.2, 21.3],
    [28.4, 22.2],
    [32.4, 21.5],
    [35.2, 18.7],
    [35.7, 14.4],
    [35.2, 10],
    [33.6, 8],
  ],
  penthouse: [
    [1.8, 6.4],
    [-0.7, 8.4],
    [-2, 12.4],
    [-2, 17.6],
    [0.2, 21.3],
    [4.8, 22.9],
    [9.6, 22.3],
    [13.3, 21.5],
    [16.8, 22.4],
    [20.3, 21.4],
    [24, 22.4],
    [28.9, 23],
    [33.4, 21.3],
    [35.6, 17.6],
    [35.6, 12.4],
    [34.3, 8.4],
    [31.8, 6.4],
  ],
  podium: [
    [0, 1],
    [-3.1, 3.2],
    [-4.5, 9],
    [-4.2, 16],
    [-2.4, 22.4],
    [3, 25.6],
    [10, 25.5],
    [16.8, 26.8],
    [23.6, 25.5],
    [30.6, 25.7],
    [36, 22.4],
    [37.8, 16],
    [38.1, 9],
    [36.7, 3.2],
    [33.6, 1],
  ],
};

const inset = (knots: readonly Point[], by: number): Point[] => {
  const middle: Point = [16.8, 12];
  return knots.map(([x, y], i) => {
    if (i === 0 || i === knots.length - 1) return [x, y + by];
    const before = knots[i - 1];
    const after = knots[i + 1];
    const [dx, dy] = [after[0] - before[0], after[1] - before[1]];
    const length = Math.hypot(dx, dy);
    const [nx, ny] = [dy / length, -dx / length];
    const inward = (middle[0] - x) * nx + (middle[1] - y) * ny > 0 ? 1 : -1;
    return [x + nx * by * inward, y + ny * by * inward];
  });
};

/** A post every so often, square to the glass. */
function postsAlong(segments: Curve, each: number): string {
  let d = "";
  let walked = 0;
  let next = each / 2;
  for (const [a, b, c, e] of segments) {
    let [px, py] = a;
    for (let i = 1; i <= 40; i += 1) {
      const t = i / 40;
      const u = 1 - t;
      const at = (k: 0 | 1) =>
        u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * e[k];
      const [x, y] = [at(0), at(1)];
      const step = Math.hypot(x - px, y - py);
      walked += step;
      if (walked >= next) {
        const [nx, ny] = [-(y - py) / step, (x - px) / step];
        d += `M${f(x - nx * 0.02)} ${f(y - ny * 0.02)}L${f(x - nx * 0.2)} ${f(y - ny * 0.2)}`;
        next += each;
      }
      [px, py] = [x, y];
    }
  }
  return d;
}

type Terrace = Pick<Plate, "slab" | "balustrade" | "posts" | "ripples"> & { outer: Curve };

const RIPPLES = [1.2, 1.42, 1.7, 2.04, 2.44, 2.9, 3.42, 4, 4.64, 5.34];
const widen = ([x, y]: Point, by: number): Point => [16.8 + (x - 16.8) * by, 7 + (y - 7) * by];

function terraceOf(knots: readonly Point[]): Terrace {
  const outer = smooth(knots);
  return {
    outer,
    slab: `${curve(outer)}V0H${f(knots[0][0])}Z`,
    balustrade: curve(outer) + curve(smooth(inset(knots, 0.2))),
    posts: postsAlong(outer, 1.25),
    ripples: RIPPLES.map((by) => curve(smooth(knots.map((knot) => widen(knot, by))))),
  };
}

/* ── Residences on the plate ────────────────────────────────────────── */

type Claim = {
  position: Position;
  /** Interior corners, clockwise from the garden side. */
  rooms: readonly Point[];
  /** Which stretch of the terrace is theirs, by knot. */
  from: number;
  to: number;
  eye: Point;
};

function claim({ position, rooms, from, to, eye }: Claim, outer: Curve): UnitPlan {
  const edge = outer.slice(from, to);
  const [start, end] = [edge[0][0], edge[edge.length - 1][3]];
  const xs = rooms.map(([x]) => x);
  const ys = rooms.map(([, y]) => y);
  const sea = Math.max(...ys);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];

  // Garden side first, then down to the terrace and back along its edge.
  const upper = rooms.filter(([, y]) => y < sea);
  const outline =
    `M${upper.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}` +
    (end[0] >= right - 0.01 && end[1] > sea ? `L${f(right)} ${f(sea)}` : `L${f(right)} ${f(end[1])}`) +
    `L${f(end[0])} ${f(end[1])}${curve(reversed(edge), false)}` +
    (start[1] > sea ? `L${f(left)} ${f(sea)}` : "") +
    "Z";

  const interior = areaOf(rooms);
  const corners: Point[] = [
    ...upper,
    ...(end[1] > sea ? [[right, sea] as Point] : [[right, end[1]] as Point]),
  ];
  const whole = areaOf([...corners, end], reversed(edge));
  const middle = (left + right) / 2;
  return {
    position,
    outline,
    label: [middle + Math.sign(middle - 16.8) * (Math.abs(middle - 16.8) > 8 ? -0.6 : 0.4), 24.1],
    eye,
    center: [middle, (Math.min(...ys) + sea + 3) / 2],
    interior: Math.round(interior),
    terrace: Math.round(whole - interior),
  };
}

const box4 = (x0: number, y0: number, x1: number, y1: number): Point[] => [
  [x0, y0],
  [x1, y0],
  [x1, y1],
  [x0, y1],
];

/** Screens between neighbours, from the facade to the balustrade. */
const screens = (xs: readonly number[], outer: Curve, from: number) =>
  xs
    .map((x) => {
      const knot = outer.find(([start]) => Math.abs(start[0] - x) < 0.01);
      return knot ? `M${f(x)} ${f(from)}V${f(knot[0][1] - 0.2)}` : "";
    })
    .join("");

/* ── Assembled floors ───────────────────────────────────────────────── */

const both = (path: string) => path + mirror(path, PLATE.width);

/** The wall on the axis, shared by the pair either side of it. */
const spine = (to: number): Layers => ({
  wall: box(16.63, 8, 0.34, to - 8),
  part: "",
  glass: "",
  door: "",
  fixed: "",
  loose: "",
  rooms: [],
});

function residences(): Plate {
  const terrace = terraceOf(WAVES.residences);
  const rooms = merge(
    core(),
    corner("long"),
    turned(corner("round"), PLATE.width),
    moved(center("long"), 9.4),
    turned(center("round"), 24.2),
    spine(19.17),
  );
  return {
    ...rooms,
    ...terrace,
    glass: rooms.glass + screens([9.4, 16.8, 24.2], terrace.outer, 19.17),
    garden:
      both(
        put(lounger(), 2.7, 20.1) +
          put(lounger(), 3.8, 20.2) +
          put(round(0.4, 3), 6.9, 20.5) +
          put(tree(0.42), 0.4, 20.6) +
          put(tree(0.34), -1.1, 12.6),
      ) +
      put(lounger(), 12.3, 19.9) +
      put(lounger(), 13.4, 20) +
      put(tree(0.32), 10.2, 20.2) +
      put(lounger(), 20.2, 20) +
      put(lounger(), 21.3, 20.1) +
      put(tree(0.32), 17.6, 20.2),
    water: "",
    units: [
      claim({ position: "A", rooms: box4(0, 0, 9.4, 19), from: 0, to: 6, eye: [2.6, 19] }, terrace.outer),
      claim({ position: "B", rooms: box4(9.4, 8, 16.8, 19), from: 6, to: 8, eye: [13.1, 19] }, terrace.outer),
      claim({ position: "C", rooms: box4(16.8, 8, 24.2, 19), from: 8, to: 10, eye: [20.5, 19] }, terrace.outer),
      claim({ position: "D", rooms: box4(24.2, 0, 33.6, 19), from: 10, to: 16, eye: [31, 19] }, terrace.outer),
    ],
  };
}

function hotel(): Plate {
  const terrace = terraceOf(WAVES.hotel);
  const rooms = merge(
    core(),
    guestRooms(),
    turned(guestRooms(), PLATE.width),
    cornerSuite(),
    turned(cornerSuite(), PLATE.width),
    moved(terraceSuite(), 9.4),
    turned(terraceSuite(), 24.2),
    spine(19.17),
  );
  return {
    ...rooms,
    ...terrace,
    glass: rooms.glass + screens([9.4, 16.8, 24.2], terrace.outer, 19.17),
    garden: both(
      put(lounger(), 2.8, 19.4) +
        put(lounger(), 3.9, 19.5) +
        put(round(0.4, 3), 7.2, 20.3) +
        put(tree(0.36), 0.6, 20.1) +
        put(lounger(), 12.2, 19.4) +
        put(lounger(), 13.3, 19.5) +
        put(round(0.34, 2), 10.8, 20.1),
    ),
    water: "",
    units: [
      claim({ position: "A", rooms: box4(0, 8, 9.4, 19), from: 0, to: 6, eye: [2.6, 19] }, terrace.outer),
      claim({ position: "B", rooms: box4(9.4, 8, 16.8, 19), from: 6, to: 8, eye: [13.1, 19] }, terrace.outer),
      claim({ position: "C", rooms: box4(16.8, 8, 24.2, 19), from: 8, to: 10, eye: [20.5, 19] }, terrace.outer),
      claim({ position: "D", rooms: box4(24.2, 8, 33.6, 19), from: 10, to: 16, eye: [31, 19] }, terrace.outer),
    ],
  };
}

function penthouses(): Plate {
  const terrace = terraceOf(WAVES.penthouse);
  const rooms = merge(
    core(),
    penthouse("long"),
    turned(penthouse("round"), PLATE.width),
    spine(17.37),
  );
  const half: Point[] = [
    [1.8, 0],
    [9.4, 0],
    [9.4, 6.4],
    [13.1, 6.4],
    [13.1, 8],
    [16.8, 8],
    [16.8, 17.2],
    [1.8, 17.2],
  ];
  return {
    ...rooms,
    ...terrace,
    glass: rooms.glass + screens([16.8], terrace.outer, 17.37),
    garden: both(
      put(lounger(), 11.9, 18.2) +
        put(lounger(), 13, 18.3) +
        put(round(0.62, 6), 14.9, 19.3) +
        put(tree(0.46), 0.4, 19.6) +
        put(tree(0.36), -0.9, 12.4) +
        put(round(0.4, 3), -0.1, 15.6),
    ),
    water: both(
      "M3.1 18.2H9.6A0.5 0.5 0 0 1 10.1 18.7V20.2A0.5 0.5 0 0 1 9.6 20.7C8 21.2 5.4 21.6 3.4 20.8A1.4 1.4 0 0 1 2.6 19.6V18.7A0.5 0.5 0 0 1 3.1 18.2Z",
    ),
    units: [
      claim({ position: "A", rooms: half, from: 0, to: 8, eye: [7.6, 17.2] }, terrace.outer),
      claim(
        {
          position: "B",
          rooms: [...half].reverse().map(([x, y]): Point => [PLATE.width - x, y]),
          from: 8,
          to: 16,
          eye: [26, 17.2],
        },
        terrace.outer,
      ),
    ],
  };
}

function podium(): Plate {
  const terrace = terraceOf(WAVES.podium);
  const row = (x: number, y: number) => put(lounger(), x, y) + put(lounger(), x + 1, y);
  return {
    ...merge(core(), lobby()),
    ...terrace,
    garden:
      both(
        put(tree(0.9), -2.2, 7) +
          put(tree(0.7), -2.5, 11.4) +
          put(tree(0.8), -2.3, 16.6) +
          row(0.2, 20) +
          put(parasol(0.95), 2.4, 20.9) +
          row(3.8, 20),
      ) +
      put(tree(0.8), 5.4, 24) +
      put(tree(0.8), 28.6, 24.1),
    water:
      "M8.4 21.4C10.4 20 13.4 20.4 16 20.2C19.4 20 22.6 19.8 25 21C26.8 22 25.8 23.8 23.4 24.2C20.6 24.7 19 25.6 16.6 25.5C13.6 25.4 12.4 24.3 10 24C7.6 23.7 6.8 22.5 8.4 21.4Z",
    units: [],
  };
}

const PLATES: Record<ZoneId, () => Plate> = {
  podium,
  hotel,
  residences,
  penthouse: penthouses,
};
const drawn = new Map<ZoneId, Plate>();

export function plateOf(zone: ZoneId): Plate {
  const ready = drawn.get(zone);
  if (ready) return ready;
  const plate = PLATES[zone]();
  drawn.set(zone, plate);
  return plate;
}
