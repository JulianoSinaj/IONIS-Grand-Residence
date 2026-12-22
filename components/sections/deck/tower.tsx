"use client";

import Image from "next/image";
import { type MotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import type { Altimeter } from "@/hooks/use-altimeter";
import { useFloorDrag } from "@/hooks/use-floor-drag";
import { altitudeOf, zoneOf } from "@/lib/building";
import { ELEVATION, extentOf, levelAt, sliceAt } from "@/lib/elevation";
import { spring } from "@/lib/motion";

// The deck is the main picture of /residences, so its tower is never lazy.
const RASTER = { width: 732, height: 1800, quality: 92, loading: "eager" } as const;
const SIZES = "(min-width: 72rem) 24vw, 56vw";

/**
 * Riders: layers as tall as the elevation, moved by a share of that height. One
 * motion value places all of them, so nothing can drift apart mid-glide.
 */
function useRiders(level: MotionValue<number>) {
  const p = useTransform(level, (value) => sliceAt(value) * 100);
  return {
    at: useTransform(p, (v) => `${v}%`),
    back: useTransform(p, (v) => `${-v}%`),
    /** The lit window is one storey tall, so shares are of a storey. */
    window: useTransform(p, (v) => `${(v / 100) * (ELEVATION.height / ELEVATION.floor) * 100}%`),
  };
}

/** Under the tower: its reflection, faint, on the plain blue. */
export function Water() {
  return (
    <div className="water" aria-hidden="true">
      <div className="water-mirror">
        <div className="water-tower">
          <Image src="/images/elevation/facade-night.webp" alt="" {...RASTER} sizes={SIZES} />
        </div>
      </div>
    </div>
  );
}

/** Phones: the gold line across the stage. On desktop the rail's marker does its work. */
export function Slice({ level }: { level: MotionValue<number> }) {
  const { at } = useRiders(level);
  return (
    <div className="horizon slice" aria-hidden="true">
      <m.div className="rider" style={{ y: at }}>
        <span className="slice-line" />
      </m.div>
    </div>
  );
}

type TowerProps = { altimeter: Altimeter; children?: ReactNode };

/** The building, every room lit under the slice. */
export function Tower({ altimeter, children }: TowerProps) {
  const { level, active } = altimeter;
  const { at, back, window } = useRiders(level);
  const extent = extentOf(active);

  return (
    <div className="tower">
      <div className="tower-plane">
        <Image
          src="/images/elevation/facade-night.webp"
          alt="Elevation of The Ionis Grand at night: a slender white 29-story tower of curved balconies over a double-height glass lobby, under a wave-shaped crown"
          {...RASTER}
          sizes={SIZES}
        />
      </div>

      {/* The floor under the slice has every light on. */}
      <m.div className="tower-window" style={{ y: window }}>
        <m.div className="tower-window-plane" style={{ y: back }}>
          <Image src="/images/elevation/facade-lit.webp" alt="" {...RASTER} sizes={SIZES} />
        </m.div>
      </m.div>

      <m.div className="rider" style={{ y: at }}>
        <span className="slice-bleed" />
        <m.span
          className="slice-band"
          layout
          layoutId="floor-slice"
          layoutDependency={zoneOf(active).id}
          transition={spring.glide}
          style={{
            left: `${(extent.from / ELEVATION.width) * 100}%`,
            width: `${((extent.to - extent.from) / ELEVATION.width) * 100}%`,
          }}
        />
      </m.div>

      <TowerPicker altimeter={altimeter} />
      {children}
    </div>
  );
}

/** Hover to preview a floor, press to go there, drag to keep going. A finger only
    taps, so it can still scroll the page. The rail is its keyboard twin. */
function TowerPicker({ altimeter }: { altimeter: Altimeter }) {
  const [ghost, setGhost] = useState<number | null>(null);
  const { held, grab } = useFloorDrag(altimeter);
  const frame = useRef<DOMRect | null>(null);
  const finger = useRef(false);

  const floorUnder = (event: MouseEvent<HTMLDivElement>) => {
    const rect = (frame.current ??= (
      event.currentTarget.closest(".tower") ?? event.currentTarget
    ).getBoundingClientRect());
    return levelAt((event.clientY - rect.top) / rect.height);
  };

  return (
    <>
      <div
        className="tower-picker"
        data-cursor="level"
        data-held={held}
        aria-hidden="true"
        onPointerEnter={() => {
          frame.current = null;
        }}
        onPointerDown={(event) => {
          finger.current = event.pointerType === "touch";
          if (finger.current) return;
          setGhost(null);
          grab(event);
        }}
        onPointerMove={(event) => {
          if (!held && event.pointerType === "mouse") setGhost(floorUnder(event));
        }}
        onPointerLeave={() => {
          frame.current = null;
          setGhost(null);
        }}
        onClick={(event) => {
          if (!finger.current) return;
          frame.current = null;
          altimeter.goTo(floorUnder(event));
        }}
      />
      <Ghost floor={ghost === altimeter.active ? null : ghost} />
    </>
  );
}

/** The floor you would go to, as a dashed line and its altitude. */
export function Ghost({ floor }: { floor: number | null }) {
  const [last, setLast] = useState(1);
  if (floor !== null && floor !== last) setLast(floor);

  return (
    <div
      className="rider ghost"
      data-shown={floor !== null}
      style={{ transform: `translateY(${sliceAt(last) * 100}%)` }}
      aria-hidden="true"
    >
      <span className="ghost-line" />
      <span className="ghost-flag data glass backdrop-blur-xl">
        {`Level ${last} `}
        <b>{altitudeOf(last).toFixed(1)} m</b>
      </span>
    </div>
  );
}
