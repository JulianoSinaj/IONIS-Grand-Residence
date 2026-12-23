"use client";

import { ArrowDown, ArrowUp, Minus, Plus, Scan } from "lucide-react";
import { useCopy } from "@/components/copy/copy-provider";
import type { Camera } from "@/hooks/use-camera";
import { LEVELS } from "@/lib/building";

const ICON = { size: 18, strokeWidth: 1.6, "aria-hidden": true } as const;

export function ZoomControls({ camera }: { camera: Camera }) {
  const copy = useCopy("plan");
  return (
    <div className="zoom glass backdrop-blur-xl" role="group" aria-label={copy.zoom}>
      <button type="button" className="icon-button" aria-label={copy.zoomIn} onClick={() => camera.zoom(1)}>
        <Plus {...ICON} />
      </button>
      <button
        type="button"
        className="icon-button"
        aria-label={copy.zoomOut}
        aria-disabled={!camera.zoomed}
        onClick={() => camera.zoom(-1)}
      >
        <Minus {...ICON} />
      </button>
      <button
        type="button"
        className="icon-button"
        aria-label={copy.reset}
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
  const copy = useCopy("plan");
  return (
    <div className="steps" role="group" aria-label={copy.change}>
      <button
        type="button"
        className="step glass"
        aria-disabled={active >= LEVELS}
        onClick={() => onStep(1)}
      >
        <ArrowUp {...ICON} />
        <span>
          <span className="step-noun">{copy.stepNoun}</span>
          {copy.up}
        </span>
      </button>
      <button type="button" className="step glass" aria-disabled={active <= 1} onClick={() => onStep(-1)}>
        <ArrowDown {...ICON} />
        <span>
          <span className="step-noun">{copy.stepNoun}</span>
          {copy.down}
        </span>
      </button>
    </div>
  );
}
