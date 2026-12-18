"use client";

import Image from "next/image";
import { type MotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import type { Altimeter } from "@/hooks/use-altimeter";
import { altitudeOf, zoneOf } from "@/lib/building";
import { ELEVATION, extentOf, levelAt, sliceAt } from "@/lib/elevation";
import { spring } from "@/lib/motion";

// The deck is the main picture of /residences, so its tower is never lazy.
const RASTER = { width: 732, height: 1800, quality: 85, loading: "eager" } as const;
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
    /** The slice's reflection: the same distance below the waterline as the slice is above it. */
    mirror: useTransform(p, (v) => `${2 * WATERLINE - v}%`),
    /** The lit window is one storey tall, so shares are of a storey. */
    window: useTransform(p, (v) => `${(v / 100) * (ELEVATION.height / ELEVATION.floor) * 100}%`),
  };
}

/** Where the tower meets the water, as a share of the frame (`ELEVATION.ground`). */
const WATERLINE = (ELEVATION.ground / ELEVATION.height) * 100;

/**
 * Behind the tower: still black water. It mirrors the building, and the gold
 * slice mirrors with it wherever its reflection lands on screen.
 */
export function Water({ level }: { level: MotionValue<number> }) {
  const { mirror } = useRiders(level);
  return (
    <div className="water" aria-hidden="true">
      <div className="water-mirror">
        <div className="water-tower">
          <Image src="/images/elevation/facade-night.webp" alt="" {...RASTER} sizes={SIZES} />
        </div>
        <m.div className="rider water-slice" style={{ y: mirror }}>
          <span className="water-slice-line" />
        </m.div>
      </div>
    </div>
  );
}

/** In front of it: the gold line itself, from one edge of the stage to the other. */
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
          alt="Elevation of The Ionis Grand at night: a slender white 28-story tower of curved balconies over a double-height glass lobby, under a wave-shaped crown"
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

/** Hover to preview a floor, click or tap to go there. The rail is its keyboard twin. */
function TowerPicker({ altimeter }: { altimeter: Altimeter }) {
  const [ghost, setGhost] = useState<number | null>(null);
  const box = useRef<DOMRect | null>(null);

  const floorUnder = (event: MouseEvent<HTMLDivElement>) => {
    const rect = (box.current ??= event.currentTarget.getBoundingClientRect());
    return levelAt((event.clientY - rect.top) / rect.height);
  };

  return (
    <>
      <div
        className="tower-picker"
        data-cursor="level"
        aria-hidden="true"
        onPointerEnter={() => {
          box.current = null;
        }}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") setGhost(floorUnder(event));
        }}
        onPointerLeave={() => {
          box.current = null;
          setGhost(null);
        }}
        onClick={(event) => {
          box.current = null;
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
