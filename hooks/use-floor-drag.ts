"use client";

import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import type { Altimeter } from "@/hooks/use-altimeter";
import { clampLevel } from "@/lib/building";
import { levelUnder } from "@/lib/elevation";

/** How far past a floor's middle the pointer goes before the marker moves on.
    Over half a floor, so a hand held on the line between two does not flicker. */
const LEAVE = 0.6;

/**
 * Drag from anywhere on the elevation. Once pressed, the whole window listens:
 * only the pointer's height counts, however far it strays to either side. The
 * marker goes from floor to floor and is never left between two.
 */
export function useFloorDrag({ goTo }: Altimeter) {
  const [held, setHeld] = useState(false);
  const drop = useRef<(() => void) | null>(null);

  useEffect(() => () => drop.current?.(), []);

  const grab = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const frame = event.currentTarget.closest(".tower");
      if (!frame || drop.current || event.button !== 0) return;
      const { pointerId } = event;

      /** Floors are read at the middle of their storey, half a floor under the line on top. */
      const under = (y: number) => {
        const { top, height } = frame.getBoundingClientRect();
        return levelUnder((y - top) / height) + 0.5;
      };
      const floorAt = (y: number) => Math.round(clampLevel(under(y)));

      const listening = new AbortController();
      const end = () => {
        listening.abort();
        drop.current = null;
        setHeld(false);
      };
      const release = (up: globalThis.PointerEvent) => {
        if (up.pointerId === pointerId) end();
      };

      let floor = floorAt(event.clientY);
      const track = (move: globalThis.PointerEvent) => {
        if (move.pointerId !== pointerId) return;
        // The button came up where the page could not hear it.
        if (move.buttons === 0) return end();
        if (Math.abs(under(move.clientY) - floor) < LEAVE) return;
        const next = floorAt(move.clientY);
        if (next === floor) return;
        floor = next;
        goTo(floor, "drag");
      };

      // Capture keeps the cursor, and the moves outside the window.
      event.currentTarget.setPointerCapture(pointerId);
      const { signal } = listening;
      window.addEventListener("pointermove", track, { signal });
      window.addEventListener("pointerup", release, { signal });
      window.addEventListener("pointercancel", release, { signal });
      // Safari would mark the page's text along the way.
      window.addEventListener("selectstart", (start) => start.preventDefault(), { signal });
      drop.current = end;
      setHeld(true);
      goTo(floor);
    },
    [goTo],
  );

  return { held, grab };
}
