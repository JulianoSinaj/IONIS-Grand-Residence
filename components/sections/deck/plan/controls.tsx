"use client";

import { ArrowDown, ArrowUp, Minus, Plus, Scan } from "lucide-react";
import type { Camera } from "@/hooks/use-camera";
import { LEVELS } from "@/lib/building";

const ICON = { size: 18, strokeWidth: 1.6, "aria-hidden": true } as const;

export function ZoomControls({ camera }: { camera: Camera }) {
  return (
    <div className="zoom glass backdrop-blur-xl" role="group" aria-label="Zoom">
      <button type="button" className="icon-button" aria-label="Zoom in" onClick={() => camera.zoom(1)}>
        <Plus {...ICON} />
      </button>
      <button
        type="button"
        className="icon-button"
        aria-label="Zoom out"
        aria-disabled={!camera.zoomed}
        onClick={() => camera.zoom(-1)}
      >
        <Minus {...ICON} />
      </button>
      <button
        type="button"
        className="icon-button"
        aria-label="Reset view"
        aria-disabled={!camera.zoomed}
        onClick={camera.reset}
      >
        <Scan {...ICON} />
      </button>
    </div>
  );
}

/** One floor up or down, without leaving the plan. */
export function FloorSteps({ active, onStep }: { active: number; onStep: (by: 1 | -1) => void }) {
  return (
    <div className="steps" role="group" aria-label="Change floor">
      <button
        type="button"
        className="step glass"
        aria-disabled={active >= LEVELS}
        onClick={() => onStep(1)}
      >
        <ArrowUp {...ICON} />
        <span>
          <span className="step-noun">Floor </span>Up
        </span>
      </button>
      <button type="button" className="step glass" aria-disabled={active <= 1} onClick={() => onStep(-1)}>
        <ArrowDown {...ICON} />
        <span>
          <span className="step-noun">Floor </span>Down
        </span>
      </button>
    </div>
  );
}
