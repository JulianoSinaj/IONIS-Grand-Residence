/** A drawing is a stack of layers; each layer ends up as one SVG path. */
import type { Copy } from "@/lib/copy/en";
import { mirror, type Point, rewound, shift } from "./geometry";

export type Ink = {
  /** Structure: poured concrete, drawn as a solid with two faces. */
  wall: string;
  /** Lightweight partitions between rooms. */
  part: string;
  /** Windows and sliding doors. */
  glass: string;
  /** Door leaves and the arcs they sweep. */
  door: string;
  /** Plumbed or built in: kitchens, baths, wardrobes, stairs, lifts. */
  fixed: string;
  /** Everything a resident could move. */
  loose: string;
};
/** Lettered in the visitor's language: `plan.rooms` in `lib/copy`. */
export type RoomName = keyof Copy["plan"]["rooms"];
export type Room = { name: RoomName; at: Point };
export type Layers = Ink & { rooms: readonly Room[] };

const inked = (draw: (layer: keyof Ink) => string): Ink => ({
  wall: draw("wall"),
  part: draw("part"),
  glass: draw("glass"),
  door: draw("door"),
  fixed: draw("fixed"),
  loose: draw("loose"),
});

export const moved = (drawing: Layers, by: number): Layers => ({
  ...inked((layer) => shift(drawing[layer], by)),
  rooms: drawing.rooms.map(({ name, at }) => ({ name, at: [at[0] + by, at[1]] })),
});

/** Turned over about the middle of `width`. */
export const turned = (drawing: Layers, width: number): Layers => ({
  ...inked((layer) => {
    const over = mirror(drawing[layer], width);
    return layer === "wall" || layer === "part" ? rewound(over) : over;
  }),
  rooms: drawing.rooms.map(({ name, at }) => ({ name, at: [width - at[0], at[1]] })),
});

export const merge = (...drawings: readonly Layers[]): Layers => ({
  ...inked((layer) => drawings.map((drawing) => drawing[layer]).join("")),
  rooms: drawings.flatMap((drawing) => drawing.rooms),
});
