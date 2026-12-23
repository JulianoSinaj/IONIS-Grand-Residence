"use client";

import { useMotionValueEvent, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type RefObject, useRef } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { Ink } from "@/components/sections/deck/plan/ink";
import type { View } from "@/components/sections/deck/plan/view-cone";
import { StatusMark } from "@/components/ui/status-mark";
import type { Camera } from "@/hooks/use-camera";
import { type Position, type Unit, type ZoneId } from "@/lib/building";
import { plateOf } from "@/lib/plan/plates";
import { shareOf } from "@/lib/plan/sheet";
import { aimed } from "@/lib/pointer";

type SheetProps = {
  camera: Camera;
  port: RefObject<HTMLDivElement | null>;
  paper: RefObject<HTMLDivElement | null>;
  label: string;
  zone: ZoneId;
  units: readonly Unit[];
  lit: Position | null;
  view: View;
  onPoint: (position: Position | null) => void;
  onPick: (position: Position) => void;
};

/** The protractor clears the residence names, which keep their size on screen. */
const REACH = { near: 27.1, far: 31 };

/** The window onto the drawing: pan, zoom, point and pick. */
export function Sheet({ camera, port, paper, label, zone, units, lit, view, onPoint, onPick }: SheetProps) {
  const { x, y, scale } = camera;
  const { status } = useCopy("deck");
  const stage = useRef<HTMLDivElement>(null);
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined);
  const upright = useTransform(scale, (value) => 1 / value);

  /* Promoted only while it moves, so lines are redrawn sharp at the new size. */
  const stir = () => {
    const plane = stage.current;
    if (!plane) return;
    plane.dataset.moving = "true";
    clearTimeout(rest.current);
    rest.current = setTimeout(() => {
      plane.dataset.moving = "false";
    }, 90);
  };
  useMotionValueEvent(x, "change", stir);
  useMotionValueEvent(scale, "change", stir);

  const pick = (position: Position) => {
    if (!camera.dragged()) onPick(position);
  };

  return (
    <div
      ref={port}
      className="port"
      role="group"
      aria-label={label}
      aria-keyshortcuts="Plus - 0 ArrowUp ArrowDown ArrowLeft ArrowRight"
      tabIndex={0}
      data-zoomed={camera.zoomed}
      data-near={camera.near}
      {...camera.gestures}
    >
      <m.div ref={stage} className="plane" style={{ x, y, scale, originX: 0, originY: 0 }}>
        <div className="fit">
          <div ref={paper} className="paper">
            <Ink
              zone={zone}
              units={units}
              lit={lit}
              view={view}
              reach={camera.near ? REACH.near : REACH.far}
              onPoint={onPoint}
              onPick={pick}
            />
            {plateOf(zone).units.map((plan) => {
              const unit = units.find(({ position }) => position === plan.position);
              if (!unit) return null;
              return (
                <m.div
                  key={`${zone}-${plan.position}`}
                  className="tag"
                  data-lit={lit === plan.position}
                  data-status={unit.status}
                  style={{ ...shareOf(plan.label), x: "-50%", scale: upright, originY: 0 }}
                  aria-hidden="true"
                  onPointerMove={(event) => {
                    if (aimed(event)) onPoint(plan.position);
                  }}
                  onPointerLeave={() => onPoint(null)}
                  onClick={() => pick(plan.position)}
                >
                  <span className="tag-letter">{plan.position}</span>
                  <span key={unit.code} className="tag-state">
                    <StatusMark status={unit.status} />
                    {status[unit.status]}
                  </span>
                </m.div>
              );
            })}
          </div>
        </div>
      </m.div>
    </div>
  );
}
