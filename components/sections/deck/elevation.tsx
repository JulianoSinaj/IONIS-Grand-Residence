"use client";

import { ArrowRight } from "lucide-react";
import * as m from "motion/react-m";
import { Rail } from "@/components/sections/deck/rail";
import { Telemetry, TelemetryBar } from "@/components/sections/deck/telemetry";
import { Slice, Tower, Water } from "@/components/sections/deck/tower";
import { Wheel } from "@/components/sections/deck/wheel";
import { ZonePills } from "@/components/sections/deck/zone-pills";
import { useDeckWords } from "@/components/sections/deck/words";
import { Magnetic } from "@/components/ui/magnetic";
import { RenderNote } from "@/components/ui/render-note";
import type { Altimeter } from "@/hooks/use-altimeter";
import { sliceAt } from "@/lib/elevation";
import { duration, ease } from "@/lib/motion";

type ElevationProps = { altimeter: Altimeter; onEnter: () => void };

/** Stage A. Leaving it means moving in toward the slice. */
export function Elevation({ altimeter, onEnter }: ElevationProps) {
  const { level, active } = altimeter;
  const { copy } = useDeckWords();
  const enter = (
    <Magnetic className="enter-pull" pull={0.18}>
      <button
        type="button"
        className="pill pill-solid enter-pill"
        data-stage-focus="tower"
        aria-label={`${copy.enter}, ${copy.level} ${active}`}
        onClick={onEnter}
      >
        {copy.enter}
        <ArrowRight className="pill-arrow-right" size={16} strokeWidth={1.75} aria-hidden />
      </button>
    </Magnetic>
  );

  return (
    <m.div
      className="elevation"
      data-nosnippet // availability is sample data: search results must not quote it
      exit={{ opacity: 0 }}
      transition={{ duration: duration.panelExit, ease: ease.silkExit }}
    >
      <m.div
        className="elevation-scene"
        initial={{ scale: 1.14, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 1.35 }}
        transition={{ duration: duration.panel * 1.4, ease: ease.silkExit }}
        style={{ originY: `calc(var(--frame-top) + var(--frame-h) * ${sliceAt(active)})`, originX: "var(--axis)" }}
      >
        <Water />
        <Tower altimeter={altimeter}>
          <Rail altimeter={altimeter} onEnter={onEnter} />
        </Tower>
        <Slice level={level} />
      </m.div>
      <RenderNote />

      <div className="deck-aside">
        <p className="deck-hint">{copy.hint}</p>
        <ZonePills altimeter={altimeter} />
      </div>
      <Telemetry altimeter={altimeter} action={enter} />

      <div className="thumb-zone">
        <Wheel altimeter={altimeter} onEnter={onEnter} />
        <TelemetryBar altimeter={altimeter} />
        <p className="thumb-sample">{copy.sample}</p>
        {enter}
      </div>
    </m.div>
  );
}
