"use client";

import { Drawer } from "@base-ui/react/drawer";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, useIsPresent, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type RefObject, useEffect, useEffectEvent, useRef, useState } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { FloorSteps, ZoomControls } from "@/components/sections/deck/plan/controls";
import { CloseMark, Dossier } from "@/components/sections/deck/plan/dossier";
import { Fold } from "@/components/sections/deck/plan/fold";
import { Rose } from "@/components/sections/deck/plan/rose";
import { Sheet } from "@/components/sections/deck/plan/sheet";
import { UnitPills } from "@/components/sections/deck/plan/unit-pills";
import type { View } from "@/components/sections/deck/plan/view-cone";
import { TelemetryBar } from "@/components/sections/deck/telemetry";
import { useDeckWords } from "@/components/sections/deck/words";
import { Reel } from "@/components/ui/reel";
import type { Altimeter } from "@/hooks/use-altimeter";
import { useCamera } from "@/hooks/use-camera";
import { useMedia } from "@/hooks/use-media";
import {
  altitudeOf,
  clampLevel,
  type Position,
  type Unit,
  unitsOn,
  type ZoneId,
  zoneOf,
} from "@/lib/building";
import { say } from "@/lib/copy/words";
import { focusShown } from "@/lib/deck";
import type { Edges } from "@/lib/elevation";
import { duration, ease, query } from "@/lib/motion";
import { plateOf } from "@/lib/plan/plates";

type PlanProps = {
  altimeter: Altimeter;
  /** The deck itself: the phone's dossier slides up inside it. */
  stage: RefObject<HTMLDivElement | null>;
  /** Where the current floor's slice sits on the tower. */
  slice: (box: DOMRect) => Edges | null;
  onLeave: () => void;
};

/** The whole floor looks south-west. Used until one residence is lit. */
const FLOOR_VIEW: View = { eye: [16.8, 19], bearing: 225, spread: 140 };

/** One resting height. With it the sheet weighs how fast it was let go, so a
    slow drag that ends in a flick still closes. */
const FULL = [1];

function viewOf(zone: ZoneId, unit: Unit | null): View {
  const plan = unit && plateOf(zone).units.find(({ position }) => position === unit.position);
  if (!unit || !plan) return FLOOR_VIEW;
  return { eye: plan.eye, bearing: unit.bearing, spread: unit.spread };
}

const pillOf = (position: Position) => `[data-unit="${position}"]`;

/** Stage B: one floor as a drawing you can walk over with a fingertip. */
export function Plan({ altimeter, stage, slice, onLeave }: PlanProps) {
  const { level, active } = altimeter;
  const zone = zoneOf(active);
  const { copy: deck, describe, availability } = useDeckWords();
  const copy = useCopy("plan");
  const units = unitsOn(active);
  const altitude = useTransform(level, altitudeOf);
  const wide = useMedia(query.deck);
  const present = useIsPresent();
  const port = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const camera = useCamera(port, paper);
  const [pointed, setPointed] = useState<Position | null>(null);
  const [picked, setPicked] = useState<Position | null>(null);

  const chosen = units.find(({ position }) => position === picked) ?? null;
  const lit = units.find(({ position }) => position === pointed) ?? chosen;

  /* A closing sheet still shows the residence it was about. */
  const [shown, setShown] = useState<Unit | null>(null);
  if (chosen && chosen !== shown) setShown(chosen);

  /** Brings a residence into the part of the sheet no panel covers. */
  function approach(position: Position, zoneId: ZoneId) {
    const plan = plateOf(zoneId).units.find((unit) => unit.position === position);
    const box = port.current?.getBoundingClientRect();
    if (!plan || !box) return;
    if (wide) {
      camera.flyTo({
        at: [plan.center[0], 12.8],
        scale: 1.3,
        clear: { left: 250, right: 400, bottom: 84 },
      });
    } else {
      camera.flyTo({
        at: [plan.center[0], 15.4],
        scale: 1.7,
        clear: { top: 64, bottom: Math.min(box.height * 0.56, 452) },
      });
    }
  }

  /* A turned tablet swaps the side panel for the sheet, so the clear part of the
     drawing is somewhere else. */
  const reframe = useEffectEvent(() => {
    if (picked) approach(picked, zone.id);
  });
  const framed = useRef(wide);
  useEffect(() => {
    if (framed.current === wide) return;
    framed.current = wide;
    reframe();
  }, [wide]);

  function pick(position: Position) {
    setPicked(position);
    approach(position, zone.id);
    // A tap on the plan behind the open sheet takes focus out of it: bring it back.
    if (!wide && chosen && stage.current) focusShown(stage.current, "[data-dossier]");
  }

  function dismiss() {
    const position = picked;
    setPicked(null);
    camera.reset();
    // The phone's sheet hands focus back itself.
    if (wide && position && stage.current) focusShown(stage.current, pillOf(position));
  }

  function step(by: 1 | -1) {
    const next = clampLevel(altimeter.heading() + by);
    if (next === altimeter.heading()) return;
    altimeter.goTo(next, "step");
    const to = zoneOf(next).id;
    if (!picked || to === zone.id) return;
    if (unitsOn(next).some(({ position }) => position === picked)) approach(picked, to);
    else {
      setPicked(null);
      camera.reset();
    }
  }

  /* The button that leads to another residence is replaced by that residence's
     own, so focus waits on the dossier and reaches its title on arrival. */
  const awaited = useRef<string | null>(null);
  function see(unit: Unit) {
    awaited.current = unit.code;
    altimeter.goTo(unit.level);
    pick(unit.position);
    if (stage.current) focusShown(stage.current, "[data-dossier]");
  }
  const code = chosen?.code;
  useEffect(() => {
    if (!code || code !== awaited.current) return;
    awaited.current = null;
    if (stage.current) focusShown(stage.current, "[data-dossier-title]");
  }, [code, stage]);

  return (
    <div
      className="plan"
      data-chosen={chosen !== null}
      data-zoomed={camera.zoomed}
      inert={!present}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented) return;
        if (chosen) dismiss();
        else onLeave();
      }}
    >
      <Fold slice={slice}>
        <Sheet
          camera={camera}
          port={port}
          paper={paper}
          label={say(copy.label, { level: active })}
          zone={zone.id}
          units={units}
          lit={lit?.position ?? null}
          view={viewOf(zone.id, lit)}
          onPoint={setPointed}
          onPick={pick}
        />
      </Fold>

      <m.div className="plan-ui" exit={{ opacity: 0 }} transition={{ duration: 0.16, ease: ease.touch }}>
        <div className="plan-head">
          <button
            type="button"
            className="pill pill-glass glass backdrop-blur-xl plan-back"
            data-stage-focus="plan"
            onClick={onLeave}
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
            {copy.back}
          </button>

          <div className="plan-level">
            <span className="hud-label">{deck.level}</span>
            <Reel value={level} digits={2} className="plan-numeral" />
            <span className="sr-only">{active}</span>
            <p className="plan-zone">{deck.zones[zone.id].short}</p>
            <p className="plan-facts data">
              <span className="sr-only">{describe(active)}</span>
              <span aria-hidden="true">
                <Reel value={altitude} digits={2} decimals={1} trim /> m
              </span>
              <span>{availability(active)}</span>
            </p>
            <FloorSteps active={active} onStep={step} />
          </div>

          <p className="plan-note data">
            {copy.note} <br />
            {copy.units} <br />
            <span className="plan-sample">{deck.sample}.</span>
          </p>
        </div>

        <Rose bearing={lit?.bearing ?? FLOOR_VIEW.bearing} />

        <div className="plan-dock">
          <ZoomControls camera={camera} />
          <TelemetryBar altimeter={altimeter}>
            <FloorSteps active={active} onStep={step} />
          </TelemetryBar>
          <UnitPills
            level={level}
            units={units}
            lit={lit?.position ?? null}
            picked={chosen?.position ?? null}
            onPoint={setPointed}
            onPick={pick}
          />
        </div>

        <AnimatePresence>
          {wide && chosen ? (
            <m.aside
              key="dossier"
              className="side glass glass-dense backdrop-blur-xl"
              aria-labelledby="dossier-title"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0, transition: { duration: duration.panelExit, ease: ease.silkExit } }}
              transition={{ duration: duration.panel, ease: ease.silkExit }}
            >
              <Dossier
                unit={chosen}
                onSee={see}
                heading={
                  <h3 id="dossier-title" className="dossier-code" tabIndex={-1} data-dossier-title>
                    {chosen.code}
                  </h3>
                }
                close={
                  <button type="button" className="icon-button" aria-label={`${copy.close} ${chosen.code}`} onClick={dismiss}>
                    <CloseMark />
                  </button>
                }
              />
            </m.aside>
          ) : null}
        </AnimatePresence>
      </m.div>

      <Drawer.Root
        open={!wide && chosen !== null && present}
        onOpenChange={(open) => {
          if (!open) dismiss();
        }}
        // The keyboard stays in the sheet; a finger can still walk the plan behind it.
        modal="trap-focus"
        disablePointerDismissal
        snapPoints={FULL}
      >
        <Drawer.Portal container={stage}>
          <Drawer.Viewport className="rise-viewport">
            <Drawer.Popup
              className="rise glass glass-dense backdrop-blur-xl"
              finalFocus={() =>
                (shown && stage.current?.querySelector<HTMLElement>(pillOf(shown.position))) || true
              }
            >
              <span className="rise-handle" aria-hidden="true" />
              <Drawer.Content>
                {shown ? (
                  <Dossier
                    unit={shown}
                    onSee={see}
                    heading={
                      <Drawer.Title className="dossier-code" render={<h3 />} tabIndex={-1} data-dossier-title>
                        {shown.code}
                      </Drawer.Title>
                    }
                    close={
                      <Drawer.Close className="icon-button" aria-label={`${copy.close} ${shown.code}`}>
                        <CloseMark />
                      </Drawer.Close>
                    }
                  />
                ) : null}
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}
