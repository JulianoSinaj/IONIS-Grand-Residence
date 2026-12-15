/**
 * The apartments, suites and public rooms, each drawn once. D is A turned over,
 * C is B turned over, with their own furniture, the way a real pair would be.
 */
import {
  armchair,
  bath,
  bed,
  bedroom,
  bedside,
  bench,
  chaise,
  desk,
  dining,
  island,
  kitchen,
  lift,
  machines,
  piano,
  round,
  rug,
  shower,
  sofa,
  stair,
  tree,
  tub,
  vanity,
  wc,
} from "./furniture";
import {
  box,
  disc,
  door,
  glassX,
  glassY,
  oval,
  put,
  shaft,
  slidersX,
  type Span,
  wallX,
  wallY,
  wardrobe,
} from "./geometry";
import type { Layers } from "./layers";

const OUT = 0.34;
const IN = 0.13;

/** Sliding doors in a side wall: the same panels, turned. */
const slidersY = (x: number, spans: readonly Span[]) =>
  spans.map(([a, b]) => put(slidersX(0, [[0, b - a]]), x, b, "e")).join("");

type Salon = "long" | "round";

/** Three bedrooms along the side, living at the sea corner. x 0–9.4, y 0–19. */
export function corner(salon: Salon): Layers {
  const north: Span[] = [[1.3, 4], [5.75, 6.3], [7.4, 8.6]];
  const side: Span[] = [[1.1, 2.9], [4.8, 6.7], [8, 8.95]];
  const sliders: Span[] = [[10.2, 13], [14.4, 18.2]];
  const sea: Span[] = [[0.9, 8.5]];

  return {
    wall:
      wallX(0, -0.17, 9.4, OUT, north) +
      wallY(0, 0, 19.17, OUT, [...side, ...sliders]) +
      wallX(19, -0.17, 9.4, OUT, sea) +
      wallY(9.4, 0, 19.17, OUT, [[6.75, 7.7]]),
    part:
      wallY(5.3, 0.17, 13.6, IN, [[2.8, 3.65], [4.65, 5.5], [9.65, 10.5]]) +
      wallY(6.7, 0.17, 8.4, IN, [[1.2, 2], [3.6, 4.4], [5.2, 6], [6.4, 8.1]]) +
      wallX(3.9, 0.17, 5.3, IN) +
      wallX(7.5, 0.17, 5.3, IN) +
      wallX(9.4, 0.17, 5.3, IN, [[3.75, 4.65]]) +
      wallX(13.6, 0.17, 5.36, IN) +
      wallY(3.1, 7.5, 9.4, IN, [[8.25, 9]]) +
      wallX(2.5, 6.7, 9.23, IN) +
      wallX(4.7, 6.7, 9.23, IN) +
      wallX(6.3, 6.7, 9.23, IN) +
      wallX(8.4, 6.64, 9.23, IN),
    glass: glassX(0, north, OUT) + glassY(0, side, OUT) + slidersY(0, sliders) + slidersX(19, sea),
    door:
      door(9.4, 7.7, "n", "w", 0.95) +
      door(5.3, 2.8, "s", "w", 0.85) +
      door(5.3, 5.5, "n", "w", 0.85) +
      door(5.3, 9.65, "s", "w", 0.85) +
      door(6.7, 2, "n", "e", 0.8) +
      door(6.7, 3.6, "s", "e", 0.8) +
      door(6.7, 6, "n", "e", 0.8) +
      door(3.1, 9, "n", "w", 0.75),
    fixed:
      wardrobe(4.62, 0.3, 0.6, 2.3) +
      wardrobe(0.3, 4.03, 3.2, 0.6) +
      wardrobe(3.22, 7.6, 2, 0.6) +
      put(tub(), 0.2, 8.45, "e") +
      put(vanity(1.5, 2), 2.1, 7.58) +
      put(wc(), 1.75, 9.33, "n") +
      put(tub(), 9.2, 1.25, "w") +
      put(vanity(0.9, 1), 7.4, 2.43, "n") +
      put(wc(), 7.15, 0.18) +
      put(shower(0.95, 1), 8.7, 2.58) +
      put(vanity(1.1, 1), 7.5, 2.58) +
      put(wc(), 8.75, 4.63, "n") +
      put(machines(), 8.2, 4.78) +
      put(kitchen(4.4), 9.22, 10.9, "w") +
      put(island(2.8, 4), 7.95, 10.9, "w"),
    loose:
      put(bedroom(1.6), 2.35, 3.82, "n") +
      put(bedroom(1.6), 2.35, 7.42, "n") +
      put(bed(1.8) + bedside(-1.18), 5.22, 12.05, "w") +
      put(bedside(0), 5.22, 13.28, "w") +
      put(armchair(), 0.75, 12.6, "e") +
      disc(7.3, 7.85, 0.34) +
      put(rug(4.2, 3.5), 3.1, 14.55) +
      put(salon === "long" ? chaise(3.2) : sofa(2.7), 3.1, 14.1) +
      put(armchair(), 0.95, 16.9, "e") +
      put(armchair(), 5.2, 17.1, "w") +
      (salon === "long"
        ? disc(3.2, 16.6, 0.52) + disc(3.75, 17.05, 0.3)
        : oval(3.1, 16.5, 0.8, 0.42)) +
      (salon === "long"
        ? put(dining(2.9, 4), 7.75, 16.2, "e")
        : put(round(0.85, 7), 7.6, 16.2)) +
      put(tree(0.36), 0.75, 18.35),
    rooms: [
      { name: "Living", at: [3.1, 18.35] },
      { name: "Master", at: [1.7, 11.1] },
      { name: "Bedroom", at: [2.35, 1.1] },
      { name: "Bedroom", at: [1.5, 5.1] },
      { name: "Kitchen", at: [7.5, 9.1] },
      { name: "Foyer", at: [7.95, 6.95] },
      { name: "Bath", at: [1.9, 8.55] },
    ],
  };
}

/** One bedroom, study and kitchen facing the sea. x 0–7.4, y 8–19. */
export function center(salon: Salon): Layers {
  const sea: Span[] = [[0.5, 3.1], [3.95, 6.95]];
  return {
    wall: wallX(8, 0, 7.4, 0.26, [[3.05, 4]]) + wallX(19, 0, 7.4, OUT, sea),
    part:
      wallY(2.7, 8.13, 12.36, IN, [[11, 11.85]]) +
      wallX(10.5, 0.17, 2.7, IN, [[1.85, 2.55]]) +
      wallX(12.3, 0.17, 3.56, IN, [[1.5, 2.5]]) +
      wallY(3.5, 12.3, 18.83, IN) +
      wallY(4.6, 8.13, 10.7, IN, [[9.6, 10.45]]) +
      wallX(10.7, 4.54, 5.1, IN),
    glass: slidersX(19, sea) + glassX(10.7, [[5.1, 7.23]], 0.08),
    door:
      door(3.05, 8, "e", "s", 0.95) +
      door(2.7, 11.85, "n", "w", 0.85) +
      door(1.85, 10.5, "e", "n", 0.7) +
      door(4.6, 9.6, "s", "e", 0.85),
    fixed:
      put(tub(), 0.2, 9.35, "e") +
      put(vanity(1.2, 1), 1.75, 8.16) +
      put(wc(), 1.35, 10.43, "n") +
      wardrobe(0.2, 10.62, 0.6, 1.6) +
      put(kitchen(3.3), 7.22, 12.6, "w") +
      put(island(2.2, 3), 5.95, 12.6, "w"),
    loose:
      put(bedroom(1.7), 0.18, 15.2, "e") +
      put(armchair(), 2.75, 18.2, "n") +
      put(desk(1.7), 6, 8.2) +
      (salon === "long"
        ? put(sofa(2.4), 7.2, 16.75, "w") + disc(5.35, 16.75, 0.46) + put(armchair(), 3.75, 17.1, "e")
        : put(sofa(2.1, 2), 7.2, 16.9, "w") + oval(5.5, 16.9, 0.4, 0.7) + put(armchair(), 4.15, 15.35, "e")) +
      put(tree(0.3), 4.05, 18.5),
    rooms: [
      { name: "Living", at: [5.2, 18.35] },
      { name: "Bedroom", at: [1.8, 17.2] },
      { name: "Study", at: [6, 10.25] },
      { name: "Bath", at: [1.75, 9.4] },
    ],
  };
}

/** Lifts, stairs, risers and the hall they open to. x 9.4–24.2, y 0–8. */
export function core(): Layers {
  const cars = [13.4, 15.67, 17.94];
  const dividers = [12.2, 13.4, 20.2, 21.4];
  return {
    wall:
      wallX(0, 9.4, 24.2, OUT, [[10.2, 11.4], [16.2, 17.4], [22.2, 23.4]]) +
      dividers.map((x) => wallY(x, 0, 6.4, 0.24)).join("") +
      cars.slice(1).map((x) => wallY(x, 4.05, 6.4, 0.2)).join("") +
      wallX(4.05, 13.4, 20.2, 0.24, [[16.35, 17.25]]) +
      wallX(6.4, 9.4, 24.2, 0.28, [
        [10.35, 11.25],
        ...cars.map((x): Span => [x + 0.55, x + 1.72]),
        [22.35, 23.25],
      ]),
    part: wallY(15.9, 0.17, 3.93, IN, [[2.6, 3.4]]) + wallY(17.7, 0.17, 3.93, IN, [[2.6, 3.4]]),
    glass:
      glassX(0, [[10.2, 11.4], [16.2, 17.4], [22.2, 23.4]], OUT) +
      cars.map((x) => `M${x + 0.55} 6.36H${x + 1.72}M${x + 1.13} 6.28V6.52`).join(""),
    door: door(10.35, 6.4, "e", "n", 0.9) + door(23.25, 6.4, "w", "n", 0.9),
    fixed:
      stair(9.57, 2.51, 1.4, 4.9) +
      stair(21.52, 2.51, 1.4, 4.9) +
      cars.map((x) => lift(x, 4.05, 2.27, 2.25)).join("") +
      shaft(12.42, 0.4, 0.76, 2.5) +
      shaft(12.42, 3.3, 0.76, 2.7) +
      shaft(20.42, 0.4, 0.76, 2.5) +
      shaft(20.42, 3.3, 0.76, 2.7) +
      lift(13.55, 0.5, 2.2, 2.4) +
      wardrobe(19.45, 0.3, 0.6, 3.4) +
      wardrobe(17.85, 0.3, 1.4, 0.6),
    loose: "",
    rooms: [{ name: "Lift hall", at: [16.8, 7.25] }],
  };
}

/** Hotel corner suite. x 0–9.4, y 8–19. */
export function cornerSuite(): Layers {
  const side: Span[] = [[8.9, 10.6]];
  const sliders: Span[] = [[12.4, 18]];
  const sea: Span[] = [[0.7, 4.3], [5.2, 8.8]];
  return {
    wall:
      wallX(8, 0, 9.4, 0.26, [[7.95, 8.9]]) +
      wallY(0, 8, 19.17, OUT, [...side, ...sliders]) +
      wallX(19, -0.17, 9.4, OUT, sea) +
      wallY(9.4, 8, 19.17, OUT),
    part:
      wallX(11.5, 0.17, 5.2, IN, [[3.7, 4.55]]) +
      wallY(3.5, 8.13, 11.5, IN, [[9.9, 10.7]]) +
      wallY(5.2, 8.13, 11.56, IN, [[9.4, 10.3]]) +
      wallY(7.3, 8.13, 10.2, IN, [[9.2, 10]]) +
      wallX(10.2, 5.2, 7.36, IN) +
      wallY(4.75, 12.9, 16.6, 0.34),
    glass: glassY(0, side, OUT) + slidersY(0, sliders) + slidersX(19, sea),
    door:
      door(7.95, 8, "e", "s", 0.95) +
      door(3.5, 9.9, "s", "w", 0.8) +
      door(4.55, 11.5, "w", "s", 0.85) +
      door(7.3, 9.2, "s", "w", 0.8),
    fixed:
      put(bath(), 1, 9.75, "e") +
      put(vanity(1.9, 2), 2.2, 8.16) +
      put(wc(), 2.9, 11.42, "n") +
      put(shower(1.5, 0.95), 1.15, 10.48) +
      wardrobe(3.58, 8.2, 0.6, 1.6) +
      wardrobe(4.52, 8.2, 0.6, 1.1) +
      put(wc(), 5.85, 8.15) +
      put(vanity(0.8, 1), 6.75, 10.12, "n") +
      box(4.62, 14.1, 0.26, 1.3) +
      wardrobe(8.65, 10.6, 0.6, 2.2),
    loose:
      put(bedroom(2), 2.05, 11.6) +
      put(bench(1.6), 2.05, 13.8) +
      put(armchair(), 0.95, 17.6, "e") +
      disc(1.9, 17.85, 0.26) +
      put(rug(3.6, 3), 7.1, 13.55) +
      put(chaise(3), 7.1, 13.1) +
      disc(7.2, 15.4, 0.5) +
      put(armchair(), 8.7, 16.6, "w") +
      put(round(0.5, 3), 6.2, 17.7) +
      put(tree(0.32), 8.75, 18.35),
    rooms: [
      { name: "Salon", at: [6.9, 12.3] },
      { name: "Bedroom", at: [2.05, 15.4] },
      { name: "Bath", at: [2.2, 9.3] },
    ],
  };
}

/** Hotel terrace suite: the bed looks straight out to sea. x 0–7.4, y 8–19. */
export function terraceSuite(): Layers {
  const sea: Span[] = [[0.5, 3.4], [4, 6.9]];
  return {
    wall: wallX(8, 0, 7.4, 0.26, [[5.6, 6.55]]) + wallX(19, 0, 7.4, OUT, sea),
    part:
      wallY(4.2, 8.13, 11.4, IN, [[10.1, 10.95]]) +
      wallX(11.4, 0.17, 4.26, IN) +
      wallX(13.1, 0.17, 3.2, 0.3),
    glass: slidersX(19, sea) + glassX(11.4, [[4.26, 5.4]], 0.08),
    door: door(6.55, 8, "w", "s", 0.95) + door(4.2, 10.1, "s", "w", 0.85),
    fixed:
      put(bath(), 1, 9.7, "e") +
      put(vanity(1.9, 2), 2.9, 8.16) +
      put(shower(1.2, 0.95), 2.05, 10.38) +
      put(wc(), 3.05, 11.33, "n") +
      wardrobe(4.3, 8.2, 0.6, 1.7) +
      wardrobe(0.25, 12.3, 2.9, 0.6) +
      box(6.6, 10.4, 0.62, 2.4),
    loose:
      put(bedroom(1.9), 1.85, 13.28) +
      put(armchair(), 0.9, 17.8, "e") +
      put(sofa(2.5), 7.2, 15.6, "w") +
      disc(5.45, 15.6, 0.46) +
      put(armchair(), 4.6, 17.5, "n") +
      put(tree(0.3), 6.8, 18.4),
    rooms: [
      { name: "Bedroom", at: [1.85, 16.4] },
      { name: "Salon", at: [5.4, 13.9] },
      { name: "Bath", at: [2.9, 9.4] },
    ],
  };
}

/** Two guest rooms on the garden side of the hotel corridor. x 0–9.4, y 0–8. */
export function guestRooms(): Layers {
  const north: Span[] = [[0.8, 4], [5.4, 8.6]];
  return {
    wall:
      wallX(0, -0.17, 9.4, OUT, north) +
      wallY(0, 0, 8, OUT, [[6.75, 7.65]]) +
      wallX(6.4, 0.17, 9.4, 0.26, [[3.5, 4.4], [5, 5.9]]) +
      wallY(4.7, 0, 6.4, 0.24) +
      wallY(9.4, 0, 8, OUT, [[6.54, 7.87]]),
    part:
      wallX(4.1, 0.17, 2.96, IN) +
      wallY(2.9, 4.1, 6.27, IN, [[4.5, 5.25]]) +
      wallX(4.1, 6.44, 9.23, IN) +
      wallY(6.5, 4.1, 6.27, IN, [[4.5, 5.25]]),
    glass: glassX(0, north, OUT) + glassY(0, [[6.75, 7.65]], OUT),
    door:
      door(3.5, 6.4, "e", "n", 0.9) +
      door(5.9, 6.4, "w", "n", 0.9) +
      door(2.9, 5.25, "n", "w", 0.75) +
      door(6.5, 5.25, "n", "e", 0.75),
    fixed:
      put(shower(0.9, 1.9), 0.65, 4.2) +
      put(vanity(1.1, 1), 2, 4.18) +
      put(wc(), 1.6, 6.25, "n") +
      put(shower(0.9, 1.9), 8.75, 4.2) +
      put(vanity(1.1, 1), 7.4, 4.18) +
      put(wc(), 7.8, 6.25, "n"),
    loose:
      put(bedroom(1.7), 0.2, 2.15, "e") +
      put(armchair(), 3.9, 1.1, "w") +
      put(bedroom(1.7), 9.2, 2.15, "w") +
      put(armchair(), 5.5, 1.1, "e"),
    rooms: [
      { name: "Room", at: [3.2, 3.2] },
      { name: "Room", at: [6.2, 3.2] },
    ],
  };
}

/** Half a floor: four bedrooms, a great room, a gallery. x 1.8–16.8, y 0–17.2. */
export function penthouse(salon: Salon): Layers {
  const north: Span[] = [[2.8, 5.2], [6.3, 7], [7.9, 8.9]];
  const side: Span[] = [[1, 2.7], [4.4, 6.3], [7.7, 9]];
  const sliders: Span[] = [[11.6, 16.2]];
  const sea: Span[] = [[2.6, 6.4], [7.6, 12.6], [13.7, 16.3]];
  return {
    wall:
      wallX(0, 1.63, 9.4, OUT, north) +
      wallY(1.8, 0, 17.37, OUT, [...side, ...sliders]) +
      wallX(17.2, 1.63, 16.8, OUT, sea) +
      wallY(9.4, 0, 6.4, OUT) +
      wallX(8, 13.1, 16.8, 0.26) +
      wallY(13.1, 6.4, 8.13, 0.26, [[6.75, 7.75]]),
    part:
      wallX(3.6, 1.97, 6, IN) +
      wallX(7, 1.97, 6, IN) +
      wallX(10.8, 1.97, 7.06, IN, [[4.8, 5.7]]) +
      wallY(6, 0.17, 10.8, IN, [[2.5, 3.35], [4, 4.85]]) +
      wallY(7.4, 0.17, 6.3, IN, [[1.3, 2.1], [3.5, 4.3], [5.3, 6.1]]) +
      wallX(2.6, 7.4, 9.23, IN) +
      wallX(4.8, 7.4, 9.23, IN) +
      wallX(6.4, 7.34, 9.4, IN) +
      wallY(7, 10.8, 17.03, IN, [[11.2, 12.1]]) +
      wallY(13.2, 8.13, 17.03, IN, [[9.3, 10.15], [11, 11.9]]) +
      wallX(10.6, 13.2, 16.63, IN) +
      wallX(12.4, 14.36, 16.63, IN) +
      wallY(14.3, 10.6, 12.46, IN, [[11.1, 11.85]]),
    glass: glassX(0, north, OUT) + glassY(1.8, side, OUT) + slidersY(1.8, sliders) + slidersX(17.2, sea),
    door:
      door(13.1, 7.75, "n", "w", 1) +
      door(6, 2.5, "s", "w", 0.85) +
      door(6, 4, "s", "w", 0.85) +
      door(7.4, 2.1, "n", "e", 0.8) +
      door(7.4, 4.3, "n", "e", 0.8) +
      door(7, 11.2, "s", "w", 0.9) +
      door(13.2, 10.15, "n", "e", 0.85) +
      door(13.2, 11.9, "n", "e", 0.9) +
      door(14.3, 11.1, "s", "e", 0.75),
    fixed:
      put(tub(), 9.2, 1.3, "w") +
      put(vanity(1, 1), 8.1, 2.52, "n") +
      put(shower(0.9, 1), 8.75, 2.68) +
      put(vanity(1, 1), 7.95, 4.72, "n") +
      put(wc(), 9.2, 4.2, "w") +
      put(bath(), 2.7, 8.9, "e") +
      put(vanity(2, 2), 4.3, 7.08) +
      wardrobe(2.1, 10.12, 2.5, 0.6) +
      put(kitchen(3.4), 11.3, 8.16) +
      put(island(3.2, 4), 11.3, 9.5) +
      put(shower(0.9, 1.6), 16.1, 10.72) +
      put(wc(), 15.3, 10.72) +
      put(vanity(0.8, 1), 15.2, 12.32, "n") +
      wardrobe(7.6, 4.94, 1.6, 0.6) +
      wardrobe(13.35, 8.22, 0.6, 2.2) +
      put(machines(), 15.6, 8.2),
    loose:
      put(bedroom(1.6), 3.7, 3.52, "n") +
      put(bedroom(1.6), 3.7, 6.92, "n") +
      put(bedroom(2), 6.92, 14.2, "w") +
      put(armchair(), 2.7, 16.2, "e") +
      put(bedroom(1.8), 15, 12.5) +
      put(armchair(), 14.1, 16.3, "e") +
      disc(8.3, 7.2, 0.45) +
      put(rug(4.4, 2.6), 10.1, 12) +
      put(salon === "long" ? chaise(3.4) : sofa(3, 3), 10.1, 11.55) +
      (salon === "long" ? disc(10.3, 13.6, 0.5) + disc(10.9, 14.05, 0.28) : oval(10.1, 13.5, 0.85, 0.42)) +
      put(armchair(), 12.5, 13.4, "w") +
      (salon === "long" ? put(piano(), 8.3, 15.8, "e") : put(round(0.65, 6), 8.7, 15.75)) +
      put(tree(0.34), 12.6, 16.5),
    rooms: [
      { name: "Great room", at: [11.3, 15.7] },
      { name: "Master", at: [3.6, 12.4] },
      { name: "Bedroom", at: [3.7, 0.9] },
      { name: "Bedroom", at: [3.7, 4.3] },
      { name: "Bedroom", at: [15, 15.5] },
      { name: "Gallery", at: [10.6, 7.25] },
    ],
  };
}

/** Level 1: arrival, lounge, bar. The whole plate is one public room. */
export function lobby(): Layers {
  const north: Span[] = [[1.2, 3.4], [6.2, 8.4], [25.2, 27.4], [30.2, 32.4]];
  const sea: Span[] = [[0.8, 8.6], [10.2, 16], [17.6, 23.4], [25, 32.8]];
  const side: Span[] = [[1.2, 7], [9, 17.8]];
  const columns = [4.7, 9.4, 13.1, 16.8, 20.5, 24.2, 28.9].flatMap((x) => [
    disc(x, 13.4, 0.36),
    ...(x < 9.4 || x > 24.2 ? [disc(x, 7.2, 0.36)] : []),
  ]);
  const ring = [1.25, 1.75, 2.3].map((r) => disc(16.8, 10.35, r)).join("");
  const lounge = (x: number, y: number) =>
    put(rug(4.2, 3.6), x, y - 1.8) +
    put(sofa(2.6), x, y - 1.7) +
    put(armchair(), x - 1.9, y + 0.3, "e") +
    put(armchair(), x + 1.9, y + 0.3, "w") +
    put(sofa(2.2, 2), x, y + 1.9, "n") +
    oval(x, y + 0.1, 0.62, 0.42);
  return {
    wall:
      wallX(0, -0.17, 9.4, OUT, [...north.slice(0, 2), [3.9, 5.7]]) +
      wallX(0, 24.2, 33.77, OUT, [...north.slice(2), [27.9, 29.7]]) +
      wallY(0, 0, 19.17, OUT, side) +
      wallY(33.6, 0, 19.17, OUT, side) +
      wallX(19, -0.17, 33.77, OUT, sea) +
      wallY(9.4, 0, 6.4, OUT) +
      wallY(24.2, 0, 6.4, OUT) +
      columns.join(""),
    part: "",
    glass: glassX(0, north, OUT) + glassY(0, side, OUT) + glassY(33.6, side, OUT) + slidersX(19, sea, 1.95),
    door:
      disc(4.8, 0.1, 0.92) +
      "M3.95 -0.25L5.65 0.45M3.95 0.45L5.65 -0.25" +
      disc(28.8, 0.1, 0.92) +
      "M27.95 -0.25L29.65 0.45M27.95 0.45L29.65 -0.25",
    fixed:
      "M1.5 4.9C2.6 6 6.8 6 7.9 4.9L7.9 4.2C6.8 5.2 2.6 5.2 1.5 4.2Z" +
      "M26.2 4.9H31.8A0.4 0.4 0 0 1 31.8 5.7H26.2A0.4 0.4 0 0 1 26.2 4.9Z" +
      [26.5, 27.5, 28.5, 29.5, 30.5, 31.5].map((x) => disc(x, 6.15, 0.2)).join("") +
      box(26.2, 3, 5.6, 0.6) +
      ring,
    loose:
      lounge(5, 15.6) +
      lounge(13, 16) +
      lounge(20.6, 16) +
      put(round(0.5, 4), 26.4, 15) +
      put(round(0.5, 4), 29, 16.8) +
      put(round(0.5, 4), 31.4, 14.8) +
      put(round(0.5, 4), 27, 10.4) +
      put(round(0.5, 4), 30.4, 11) +
      put(armchair(), 1.3, 10.2, "e") +
      put(armchair(), 1.3, 11.6, "e") +
      put(tree(0.7), 7.9, 10.4) +
      put(tree(0.7), 25.6, 12.6) +
      put(tree(0.55), 1.1, 18) +
      put(tree(0.55), 32.5, 18),
    rooms: [
      { name: "Grand Lobby", at: [16.8, 10.5] },
      { name: "Concierge", at: [4.7, 3.7] },
      { name: "Lounge", at: [9.2, 15.6] },
      { name: "Bar", at: [29, 4.45] },
    ],
  };
}
