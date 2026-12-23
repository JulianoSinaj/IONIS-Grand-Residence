"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useCopy } from "@/components/copy/copy-provider";
import { spring } from "@/lib/motion";

const STAR = (long: number, short: number, turn: number) =>
  [0, 90, 180, 270]
    .map((degrees) => {
      const point = (radius: number, at: number) => {
        const angle = ((at + turn) * Math.PI) / 180;
        return `${(radius * Math.sin(angle)).toFixed(2)} ${(-radius * Math.cos(angle)).toFixed(2)}`;
      };
      return `M0 0L${point(short, degrees - 45)}L${point(long, degrees)}Z`;
    })
    .join("");

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * 5 * Math.PI) / 180;
  const inner = i % 18 === 0 ? 40 : i % 6 === 0 ? 43.5 : 46;
  return `M${(inner * Math.sin(angle)).toFixed(2)} ${(-inner * Math.cos(angle)).toFixed(2)}L${(49 * Math.sin(angle)).toFixed(2)} ${(-49 * Math.cos(angle)).toFixed(2)}`;
}).join("");

/** This sheet's right-hand edge faces south-east, so north lies up and left. */
const NORTH = -45;

/** The sheet's north. The card swings into line as the plan opens; the needle
    follows whichever terrace is lit. */
export function Rose({ bearing }: { bearing: number }) {
  const still = useReducedMotion();
  const { compass } = useCopy("deck");
  return (
    <svg viewBox="-60 -60 120 120" className="rose" aria-hidden="true" focusable="false">
      <m.g
        initial={still ? false : { rotate: NORTH + 135 }}
        animate={{ rotate: NORTH }}
        transition={{ ...spring.camera, stiffness: 46, damping: 13 }}
        style={{ originX: "0px", originY: "0px", transformBox: "view-box" }}
      >
        <circle r="49" className="rose-line" />
        <circle r="36" className="rose-line" opacity="0.5" />
        <path d={TICKS} className="rose-line" />
        <path d={STAR(22, 7, 45)} className="rose-half" opacity="0.6" />
        <path d={STAR(34, 8.5, 0)} className="rose-half" />
        <path d={STAR(34, 8.5, 0)} className="rose-line" transform="scale(-1 1)" />
        <text y="-53" textAnchor="middle" className="rose-north">
          {compass.split(" ")[0]}
        </text>
        <m.g
          initial={false}
          animate={{ rotate: bearing }}
          transition={spring.camera}
          style={{ originX: "0px", originY: "0px", transformBox: "view-box" }}
        >
          <path d="M0 -26V-45M-3.4 -38.6L0 -45.6L3.4 -38.6" className="rose-needle" />
        </m.g>
      </m.g>
      <circle r="2.4" className="rose-pin" />
    </svg>
  );
}
