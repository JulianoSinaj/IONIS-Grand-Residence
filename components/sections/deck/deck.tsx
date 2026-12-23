"use client";

import { AnimatePresence, LayoutGroup } from "motion/react";
import * as m from "motion/react-m";
import { type ComponentType, useEffect, useEffectEvent, useRef, useState } from "react";
import { Elevation } from "@/components/sections/deck/elevation";
import type { Plan } from "@/components/sections/deck/plan/plan";
import { useDeckWords } from "@/components/sections/deck/words";
import { Announcer } from "@/components/ui/announcer";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { useAltimeter } from "@/hooks/use-altimeter";
import { OPENING_LEVEL } from "@/lib/building";
import { Title } from "@/lib/copy/words";
import { focusShown, LEVEL_EVENT } from "@/lib/deck";
import { type Edges, sliceWithin } from "@/lib/elevation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";
import { scrollToElement } from "@/lib/scroll";

type Stage = "tower" | "plan";
type PlanView = ComponentType<Parameters<typeof Plan>[0]>;

const loadPlan = () => import("@/components/sections/deck/plan/plan").then((mod) => mod.Plan);

/** Chapter 3: the 28-story elevation and blueprint command deck. */
export function Deck() {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const towerRef = useRef<HTMLDivElement>(null);
  const altimeter = useAltimeter(OPENING_LEVEL);
  const { copy, describe, availability } = useDeckWords();
  const { place, ascend, goTo, active } = altimeter;
  /** The floor the first climb ends on, and whether that climb is still to come. */
  const opening = useRef(OPENING_LEVEL);
  const waiting = useRef(false);
  const [stage, setStage] = useState<Stage>("tower");
  const [visited, setVisited] = useState(false);
  const [PlanStage, setPlanStage] = useState<PlanView | null>(null);

  /* The building completes itself once: the slice climbs from 01 to 22. */
  useGSAP(
    () => {
      const trigger = ref.current;
      if (!trigger) return;
      // The drawings are fetched a screen ahead, so opening one never waits.
      ScrollTrigger.create({
        trigger,
        start: "top 200%",
        once: true,
        onEnter: () => void loadPlan().then((view) => setPlanStage(() => view)),
      });
      const mm = gsap.matchMedia();
      mm.add(query.motion, () => {
        if (trigger.getBoundingClientRect().top < window.innerHeight * 0.5) return;
        waiting.current = true;
        ScrollTrigger.create({ trigger, start: "top 150%", once: true, onEnter: () => place(1) });
        ScrollTrigger.create({
          trigger,
          start: "top 42%",
          once: true,
          onEnter: () => {
            waiting.current = false;
            ascend(opening.current);
          },
        });
      });
    },
    { scope: ref },
  );

  /* A home chosen above names its floor: the first climb ends there, later ones glide. */
  useEffect(() => {
    const visit = (event: Event) => {
      const { detail } = event as CustomEvent<number>;
      opening.current = detail;
      setStage("tower");
      if (!waiting.current) goTo(detail);
    };
    window.addEventListener(LEVEL_EVENT, visit);
    return () => window.removeEventListener(LEVEL_EVENT, visit);
  }, [goTo]);

  async function enter() {
    if (!PlanStage) {
      const view = await loadPlan();
      setPlanStage(() => view);
    }
    setVisited(true);
    setStage("plan");
  }

  function slice(box: DOMRect): Edges | null {
    const tower = towerRef.current?.getBoundingClientRect();
    return tower ? sliceWithin(active, tower, box) : null;
  }

  /* The control that was pressed leaves with its stage, so focus moves on with it. */
  const focused = useRef(stage);
  const focusStage = useEffectEvent(() => {
    if (!ref.current) return;
    const target = focusShown(ref.current, `[data-stage-focus="${stage}"]`);
    if (!target?.matches(":focus-visible")) return;
    // By keyboard, the control that took focus must also be on screen.
    const { top, bottom } = target.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) scrollToElement(ref.current);
  });
  useEffect(() => {
    if (focused.current === stage) return;
    focused.current = stage;
    focusStage();
  }, [stage]);

  return (
    <section
      ref={ref}
      id="tower"
      className="deck"
      data-chapter
      data-tone="dark"
      data-nav="away"
      aria-labelledby="deck-title"
    >
      <m.div ref={stageRef} className="deck-stage" data-stage={stage} data-visited={visited} layoutRoot>
        {/* The tower's place, measurable whichever stage is up. */}
        <div ref={towerRef} className="tower tower-place" aria-hidden="true" />
        <LayoutGroup id="deck">
          <AnimatePresence initial={false}>
            {stage === "plan" && PlanStage ? (
              <PlanStage
                key="plan"
                altimeter={altimeter}
                stage={stageRef}
                slice={slice}
                onLeave={() => setStage("tower")}
              />
            ) : (
              <Elevation key="tower" altimeter={altimeter} onEnter={enter} />
            )}
          </AnimatePresence>
        </LayoutGroup>
        <div className="deck-head" inert={stage !== "tower"}>
          <MaskedHeading id="deck-title" className="deck-title" start="top 88%">
            <Title of={copy.title} />
          </MaskedHeading>
        </div>
        <Announcer text={`${describe(active)}. ${availability(active)}.`} />
      </m.div>
    </section>
  );
}
