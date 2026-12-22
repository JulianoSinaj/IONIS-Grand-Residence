import type { ReactNode } from "react";

/**
 * Small elevations for the list of inclusions. Each stands on the bottom edge
 * of its 72 × 56 frame and closes its own ground line. `.lit` is the one brass
 * detail that carries the meaning.
 */
const MARKS = {
  /** A window, the sun on the sea line. */
  view: (
    <>
      <path d="M8 55V6h56v49zM46 6v49M12 43h22M16 49h26M50 43h10M50 49h7" />
      <path className="lit" d="M8 36h56M19 36a8 8 0 0 1 16 0" />
    </>
  ),
  /** Section through a terrace: slab over slab, a lounger outside the glass. */
  terrace: (
    <>
      <path d="M2 6h58v5H2M2 50h68v6M20 11v39M24 11v39M68 50V34M64 34h6" />
      <path className="lit" d="M33 50v-6M51 50v-6M31 44h18l9-11" />
    </>
  ),
  /** Coursed stone checked against a plumb line. */
  standard: (
    <>
      <path d="M28 55V8h38v47zM28 20h38M28 32h38M28 44h38M50 8v12M40 20v12M56 32v12M44 44v12" />
      <path className="lit" d="M28 8H12v28M12 36l4 5-4 10-4-10z" />
    </>
  ),
  /** A plan: rooms off one hall, the door swinging open. */
  plan: (
    <>
      <path d="M22 56H6V6h60v50H40M6 30h20M38 30h28M38 6v10M38 26v4M50 30v14M50 52v4" />
      <path className="lit" d="M22 56V38a18 18 0 0 1 18 18" />
    </>
  ),
  /** Three levels under the ground line. */
  parking: (
    <>
      <path d="M2 8h68M10 8v47h52V8M10 22h52M10 36h52M20 8V3M52 8V3" />
      <path
        className="lit"
        d="M27 53h-4v-5l5-1 4-5h9l5 5 5 1v5h-4M32 53h10M27 53a2.5 2.5 0 0 0 5 0a2.5 2.5 0 0 0-5 0M42 53a2.5 2.5 0 0 0 5 0a2.5 2.5 0 0 0-5 0"
      />
    </>
  ),
  /** A keyhole inside a dial of twenty-four hours. */
  security: (
    <>
      <circle cx="36" cy="30" r="22.5" pathLength="48" strokeWidth="5" strokeDasharray="0.45 1.55" />
      <circle cx="36" cy="30" r="15" />
      <path className="lit" d="M33.8 30.4a4.5 4.5 0 1 1 4.4 0l1.8 7.6h-8z" />
    </>
  ),
  /** Pool rails going down into the water. */
  pool: (
    <>
      <path d="M4 36q5.3-5 10.7 0t10.7 0t10.6 0t10.7 0t10.7 0t10.6 0M4 46q5.3-5 10.7 0t10.7 0t10.6 0t10.7 0t10.7 0t10.6 0" />
      <path className="lit" d="M20 20v-5a7 7 0 0 1 14 0v35M38 20v-5a7 7 0 0 1 14 0v35M34 26h18M34 40h18" />
    </>
  ),
  /** A yacht on its mooring. */
  marina: (
    <>
      <path d="M8 44h56l-8 12H16zM36 44V3" />
      <path className="lit" d="M40 7q14 13 18 31H40zM32 14Q24 28 14 38h18z" />
    </>
  ),
  /** Lift doors parting under their floor dial. */
  lift: (
    <>
      <path d="M8 55h56M14 55V20h44v35M19 55V25h34v30M32 25v30M40 25v30M27 14a9 9 0 0 1 18 0z" />
      <path className="lit" d="M36 14l5-6M36 50V33M32.5 36.5 36 33l3.5 3.5" />
    </>
  ),
  /** A set table under a pendant. */
  table: (
    <>
      <path d="M10 38h52M36 38v18M26 56h20M20 26h7q0 6-3.5 6t-3.5-6M23.5 32v6M45 26h7q0 6-3.5 6t-3.5-6M48.5 32v6" />
      <path className="lit" d="M36 0v8M27 17a9 9 0 0 1 18 0z" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type InclusionMarkName = keyof typeof MARKS;

export function InclusionMark({ name }: { name: InclusionMarkName }) {
  return (
    <svg className="inclusion-mark" viewBox="0 0 72 56" fill="none" aria-hidden="true">
      {MARKS[name]}
    </svg>
  );
}
