/**
 * The elevation's shared coordinate system: 60 units per floor. The rasters
 * (`scripts/build-elevation.mjs`), the rail, the gold slice and the hit areas
 * all use it, so they stay aligned at every size.
 */
import { clampLevel, LEVELS, zoneOf, type ZoneId } from "./building";

export const ELEVATION = { width: 732, height: 1800, ground: 1760, floor: 60 } as const;

/** Height of a level's top edge from the top of the frame, 0–1. */
export const sliceAt = (level: number) =>
  (ELEVATION.ground - ELEVATION.floor * level) / ELEVATION.height;

/** The level whose storey contains a point, from its 0–1 height in the frame. */
export function levelAt(ratio: number): number {
  const fromGround = ELEVATION.ground - ratio * ELEVATION.height;
  return Math.round(clampLevel(Math.ceil(fromGround / ELEVATION.floor)));
}

/** Same, but continuous: for dragging, where the slice sits under the pointer. */
export const levelUnder = (ratio: number) =>
  (ELEVATION.ground - ratio * ELEVATION.height) / ELEVATION.floor;

/**
 * How far each zone's floors reach across the elevation, in units, measured
 * by the build script: lobby glass, balcony slabs, the crown.
 */
export const EXTENT: Record<ZoneId, { from: number; to: number }> = {
  podium: { from: 199, to: 535 },
  hotel: { from: 192, to: 541 },
  residences: { from: 192, to: 541 },
  penthouse: { from: 199, to: 534 },
};

export const extentOf = (level: number) => EXTENT[zoneOf(level).id];

export const ALL_LEVELS = Array.from({ length: LEVELS }, (_, index) => index + 1);

export type Edges = { top: number; right: number; bottom: number; left: number };

/**
 * Where a floor's slice sits inside another box, as distances from that box's
 * edges. The blueprint unfolds from here, and folds back to it.
 */
export function sliceWithin(level: number, tower: DOMRect, box: DOMRect): Edges {
  const { from, to } = extentOf(level);
  const unit = tower.width / ELEVATION.width;
  const top = tower.top + tower.height * sliceAt(level);
  return {
    top: top - box.top,
    right: box.right - (tower.left + to * unit),
    bottom: box.bottom - (top + ELEVATION.floor * unit),
    left: tower.left + from * unit - box.left,
  };
}
