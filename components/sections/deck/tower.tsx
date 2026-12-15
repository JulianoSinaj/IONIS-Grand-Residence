"use client";

import Image from "next/image";
import { type MotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import { Sea } from "@/components/sections/deck/sea";
import { TowerLines } from "@/components/sections/deck/tower-lines";
import type { Altimeter } from "@/hooks/use-altimeter";
import { altitudeOf, zoneOf } from "@/lib/building";
import { ELEVATION, extentOf, levelAt, sliceAt } from "@/lib/elevation";
import { spring } from "@/lib/motion";

const RASTER = { width: 1550, height: 2250, quality: 85 } as const;
const SIZES = "(min-width: 72rem) 48vw, 92vw";

/**
 * Riders: layers as tall as the elevation, moved by a share of that height. One
 * motion value places all of them, so nothing can drift apart mid-glide.
 */
function useRiders(level: MotionValue<number>) {
  const p = useTransform(level, (value) => sliceAt(value) * 100);
  return {
    at: useTransform(p, (v) => `${v}%`),
    back: useTransform(p, (v) => `${-v}%`),
    above: useTransform(p, (v) => `${v - 100}%`),
    aboveBack: useTransform(p, (v) => `${100 - v}%`),
    /** The sea is twice as tall as the frame, so it always reaches the bottom. */
    sea: useTransform(p, (v) => `${v / 2}%`),
    /** The lit window is one storey tall, so shares are of a storey. */
    window: useTransform(p, (v) => `${(v / 100) * (ELEVATION.height / ELEVATION.floor) * 100}%`),
  };
}

/** Behind the tower: afterglow, then the sea rising with the slice. */
export function Horizon({ level }: { level: MotionValue<number> }) {
  const { at, sea } = useRiders(level);
  return (
    <div className="horizon" aria-hidden="true">
      <m.div className="rider" style={{ y: at }}>
        <span className="afterglow" />
      </m.div>
      <m.div className="sea" style={{ y: sea }}>
        <Sea />
        <span className="sea-gleam" />
      </m.div>
    </div>
  );
}

/** In front of it: the gold line itself, from one edge of the stage to the other. */
export function Slice({ level }: { level: MotionValue<number> }) {
  const { at } = useRiders(level);
  return (
    <div className="horizon slice" aria-hidden="true">
      <m.div className="rider" style={{ y: at }}>
        <span className="slice-halo" />
        <span className="slice-line" />
      </m.div>
    </div>
  );
}

type TowerProps = { altimeter: Altimeter; children?: ReactNode };

/** The building: drawn above the slice, built below it. */
export function Tower({ altimeter, children }: TowerProps) {
  const { level, active } = altimeter;
  const { at, back, above, aboveBack, window } = useRiders(level);
  const extent = extentOf(active);

  return (
    <div className="tower">
      <m.div className="tower-clip" style={{ y: above }}>
        <m.div className="tower-plane" style={{ y: aboveBack }}>
          <TowerLines />
        </m.div>
      </m.div>

      <m.div className="tower-clip" style={{ y: at }}>
        <m.div className="tower-plane" style={{ y: back }}>
          <Image
            src="/images/elevation/tower-dusk.webp"
            alt="Elevation of The Ionis Grand at dusk: a white 28-story tower on a bronze podium, with the lower hotel wing beside it"
            {...RASTER}
            sizes={SIZES}
          />
        </m.div>
      </m.div>

      {/* The floor under the slice has every light on. */}
      <m.div className="tower-window" style={{ y: window }}>
        <m.div className="tower-window-plane" style={{ y: back }}>
          <Image src="/images/elevation/tower-lit.webp" alt="" {...RASTER} sizes={SIZES} />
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
