"use client";

/**
 * Lab only: "Choose your altitude" for three attached towers, in one of three
 * versions. Stage, heading, readings, wheel and Enter are the deck's own; the
 * drawing and the way a tower is chosen are what the versions try.
 */
import { ArrowRight } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  type CSSProperties,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Announcer } from "@/components/ui/announcer";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { duration, ease, query } from "@/lib/motion";
import { availabilityText, describe, type Frame, OPENING, share } from "./complex";
import { Ladder } from "./ladder";
import { LevelWheel } from "./level-wheel";
import { Readings, ReadingsBar } from "./readings";
import { CUT, CutScene } from "./scene-cut";
import { FACADE, FacadeScene } from "./scene-facade";
import { OBLIQUE, ObliqueScene } from "./scene-oblique";
import { TowerSwitch } from "./tower-switch";
import { useAltitude } from "./use-altitude";
import type { Version } from "./versions";

const SETUP: Record<Version, { frame: Frame; hint: string }> = {
  ladder: {
    frame: OBLIQUE,
    hint: "A row is a level, a column a tower. Drag the ladder, or pick a floor on the building.",
  },
  facade: {
    frame: FACADE,
    hint: "Drag the rail, or pick any floor on the facade. Tower A stands behind B and C.",
  },
  cut: {
    frame: CUT,
    hint: "Drag the building to move the cut. Pick a floor plate to change tower.",
  },
};

const NEXT_STEP = "Floorplate is the next step. This test covers choosing the floor.";

export function Altitude({ version }: { version: Version }) {
  const { frame, hint } = SETUP[version];
  const altitude = useAltitude(OPENING.level, OPENING.tower);
  const { active, tower } = altitude;
  const [told, setTold] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  /* The building completes itself on arrival: a climb from the ground. */
  const open = useEffectEvent(() => {
    if (window.matchMedia(query.reduced).matches) return;
    altitude.place(0);
    altitude.ascend(OPENING.level);
  });
  useLayoutEffect(() => open(), []);
  useEffect(() => () => clearTimeout(timer.current), []);

  function enter() {
    setTold(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setTold(false), 3400);
  }

  const action = (
    <Magnetic className="enter-pull" pull={0.18}>
      <button
        type="button"
        className="pill pill-solid enter-pill"
        aria-label={`Enter Floorplate, Tower ${tower}, level ${active}`}
        onClick={enter}
      >
        Enter Floorplate
        <ArrowRight className="pill-arrow-right" size={16} strokeWidth={1.75} aria-hidden />
      </button>
    </Magnetic>
  );

  const proportions = {
    "--vb-w": frame.w,
    "--vb-h": frame.h,
    "--ground": share.y(frame, 0) / 100,
  } as CSSProperties;

  return (
    <section
      className="deck alt"
      data-chapter
      data-tone="dark"
      data-nav="away"
      data-version={version}
      data-nosnippet // availability is sample data
      aria-labelledby="alt-title"
    >
      <div className="deck-stage alt-stage" style={proportions}>
        {version === "ladder" ? <ObliqueScene altitude={altitude} /> : null}
        {version === "facade" ? <FacadeScene altitude={altitude} /> : null}
        {version === "cut" ? <CutScene altitude={altitude} /> : null}

        <div className="deck-head">
          <MaskedHeading as="h1" id="alt-title" className="deck-title" start="top 88%">
            Choose your <em>altitude</em>
          </MaskedHeading>
        </div>
        <div className="deck-aside alt-aside">
          <p className="deck-hint">{hint}</p>
          {version === "ladder" ? <Ladder altitude={altitude} /> : null}
          <TowerSwitch altitude={altitude} scope="aside" className="alt-switch-phone" />
        </div>
        <Readings altitude={altitude} action={action} />

        <div className="thumb-zone">
          <LevelWheel altitude={altitude} />
          <ReadingsBar altitude={altitude} />
          <p className="thumb-sample">Sample availability</p>
          {action}
        </div>

        <AnimatePresence>
          {told ? (
            <m.p
              key="told"
              className="alt-toast glass backdrop-blur-xl"
              aria-hidden="true"
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: duration.panel, ease: ease.architecturalReveal },
              }}
              exit={{
                opacity: 0,
                y: 6,
                transition: { duration: duration.panelExit, ease: ease.silkExit },
              }}
            >
              <b>Floorplate</b> is the next step. This test covers choosing the floor.
            </m.p>
          ) : null}
        </AnimatePresence>
        <p className="sr-only" aria-live="polite">
          {told ? NEXT_STEP : ""}
        </p>
        <Announcer text={`${describe(tower, active)}. ${availabilityText(tower, active)}.`} />
      </div>
    </section>
  );
}
