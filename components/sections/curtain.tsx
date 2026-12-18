"use client";

import { useRef } from "react";
import { useRequest } from "@/components/providers/request";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { gsap, useGSAP } from "@/lib/gsap";
import { query } from "@/lib/motion";

/** The last screen: a still sheet like every other chapter. */
export function Curtain() {
  const ref = useRef<HTMLElement>(null);
  const request = useRequest();

  useGSAP(
    () => {
      const at = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();
      mm.add(query.motion, () => {
        gsap.from(at(".curtain-horizon"), {
          scaleX: 0,
          duration: 1.6,
          ease: "architecturalReveal",
          scrollTrigger: { trigger: ref.current, start: "top 45%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="access"
      className="curtain"
      data-chapter
      data-tone="light"
      aria-labelledby="curtain-title"
    >
      <div className="curtain-stage">
        <MaskedHeading id="curtain-title" className="curtain-title" start="top 88%">
          {"The Ionis "}
          <br />
          Grand
        </MaskedHeading>
        <span className="curtain-horizon" aria-hidden="true" />
        <p className="curtain-place">Vlora Waterfront · Ionian Sea</p>
        <Magnetic pull={0.3}>
          <button
            type="button"
            className="pill pill-solid pill-glow curtain-pill"
            onClick={() =>
              request({
                id: "access",
                title: "Private access",
                lead: "Leave one address and the residence team will write to you.",
              })
            }
          >
            Private Access
          </button>
        </Magnetic>
      </div>
    </section>
  );
}
