"use client";

import Lenis from "lenis";
import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { query, spring } from "@/lib/motion";
import { setScrollEngine } from "@/lib/scroll";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/** One clock for the page: GSAP's ticker drives Lenis, Lenis drives ScrollTrigger. */
export function MotionRoot({ children }: { children: ReactNode }) {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(query.motion, () => {
      const lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 0.95, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setScrollEngine(lenis);

      return () => {
        setScrollEngine(null);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    // Headline metrics change when the display face arrives.
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });
    return () => {
      alive = false;
    };
  });

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={spring.glide}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
