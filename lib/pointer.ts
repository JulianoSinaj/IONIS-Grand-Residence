import type { PointerEvent } from "react";

/**
 * A mouse that moved onto something, rather than something that slid under a
 * resting mouse: browsers report both as a hover.
 */
export const aimed = ({ pointerType, movementX, movementY }: PointerEvent) =>
  pointerType === "mouse" && (movementX !== 0 || movementY !== 0);
