/**
 * Furniture and fittings in plan, in metres. Each piece is drawn with the middle
 * of its back edge at 0,0 and facing the sea (down the sheet); `put` places it.
 */
import { box, disc, f, oval, pane, put } from "./geometry";

const polar = (cx: number, cy: number, r: number, angle: number) =>
  `${f(cx + r * Math.cos(angle))} ${f(cy + r * Math.sin(angle))}`;

export function bed(w = 1.8): string {
  const half = w / 2;
  const pillow = half - 0.16;
  return (
    pane(-half, 0, w, 2.05, 0.08) +
    pane(-half + 0.1, 0.1, pillow, 0.4, 0.1) +
    pane(0.06, 0.1, pillow, 0.4, 0.1) +
    `M${f(-half)} 0.74C${f(-half * 0.3)} 0.66 ${f(half * 0.3)} 0.86 ${f(half)} 0.72` +
    `M${f(half)} 1.02L${f(half - 0.42)} 0.76`
  );
}
export const bedside = (x: number) => pane(x - 0.22, 0.02, 0.44, 0.42, 0.05) + disc(x, 0.23, 0.1);
/** A bed and both its tables. */
export const bedroom = (w = 1.8) => bed(w) + bedside(-w / 2 - 0.28) + bedside(w / 2 + 0.28);

export function sofa(w = 2.4, seats = 3): string {
  const inner = w - 0.4;
  const seams = Array.from(
    { length: seats - 1 },
    (_, i) => `M${f(-inner / 2 + (inner * (i + 1)) / seats)} 0.27V0.95`,
  );
  return pane(-w / 2, 0, w, 0.95, 0.15) + `M${f(-inner / 2)} 0.95V0.27H${f(inner / 2)}V0.95${seams.join("")}`;
}
/** Sofa with a chaise on its left arm. */
export const chaise = (w = 3) =>
  `M${f(-w / 2 + 0.15)} 0H${f(w / 2 - 0.15)}A0.15 0.15 0 0 1 ${f(w / 2)} 0.15V0.8A0.15 0.15 0 0 1 ${f(w / 2 - 0.15)} 0.95` +
  `H${f(-w / 2 + 1)}V1.6A0.15 0.15 0 0 1 ${f(-w / 2 + 0.85)} 1.75H${f(-w / 2 + 0.15)}A0.15 0.15 0 0 1 ${f(-w / 2)} 1.6V0.15A0.15 0.15 0 0 1 ${f(-w / 2 + 0.15)} 0Z` +
  `M${f(-w / 2 + 0.22)} 1.75V0.27H${f(w / 2 - 0.2)}V0.95M${f(-w / 2 + 1)} 0.95V0.27M${f(w * 0.12)} 0.27V0.95`;

export const armchair = () =>
  "M-0.42 0.8V0.4A0.42 0.42 0 0 1 0.42 0.4V0.8ZM-0.25 0.8V0.42A0.25 0.25 0 0 1 0.25 0.42V0.8";

const chair = () => `${pane(-0.21, 0, 0.42, 0.42, 0.08)}M-0.17 0.07H0.17`;

/** Long table, centred on 0,0, with chairs down both sides. */
export function dining(length: number, perSide: number, heads = false): string {
  const step = length / perSide;
  let d = pane(-length / 2, -0.5, length, 1, 0.3);
  for (let i = 0; i < perSide; i += 1) {
    const x = -length / 2 + step * (i + 0.5);
    d += put(chair(), x, -0.86) + put(chair(), x, 0.86, "n");
  }
  if (heads) d += put(chair(), -length / 2 - 0.36, 0, "e") + put(chair(), length / 2 + 0.36, 0, "w");
  return d;
}

/** Round table, centred on 0,0; the chairs curve with it. */
export function round(r: number, seats: number): string {
  let d = disc(0, 0, r);
  const half = 0.24 / (r + 0.3);
  for (let i = 0; i < seats; i += 1) {
    const mid = (Math.PI * 2 * (i + 0.5)) / seats;
    const [near, far] = [r + 0.08, r + 0.48];
    d +=
      `M${polar(0, 0, near, mid - half)}A${f(near)} ${f(near)} 0 0 1 ${polar(0, 0, near, mid + half)}` +
      `L${polar(0, 0, far, mid + half)}A${f(far)} ${f(far)} 0 0 0 ${polar(0, 0, far, mid - half)}Z`;
  }
  return d;
}

/** Worktop with a sink at one end and a hob at the other. */
export function kitchen(w: number): string {
  const sink = -w * 0.24;
  const hob = w * 0.22;
  const rings = [-0.16, 0.16].flatMap((dx) => [0.2, 0.44].map((y) => disc(hob + dx, y, 0.1)));
  return (
    box(-w / 2, 0, w, 0.64) +
    pane(sink - 0.36, 0.12, 0.72, 0.4, 0.07) +
    disc(sink, 0.32, 0.04) +
    box(hob - 0.34, 0.06, 0.68, 0.52) +
    rings.join("")
  );
}
export function island(w: number, stools: number): string {
  const seats = Array.from({ length: stools }, (_, i) =>
    disc(-w / 2 + (w / stools) * (i + 0.5), 1.2, 0.18),
  );
  return pane(-w / 2, 0, w, 0.92, 0.05) + `M${f(-w / 2 + 0.08)} 0.62H${f(w / 2 - 0.08)}` + seats.join("");
}

export const tub = () =>
  pane(-0.85, 0, 1.7, 0.78, 0.1) + pane(-0.73, 0.1, 1.46, 0.58, 0.27) + disc(0.5, 0.39, 0.035);
/** Free-standing bath, centred on 0,0. */
export const bath = () => oval(0, 0, 0.86, 0.42) + oval(0, 0, 0.74, 0.31) + disc(0.46, 0, 0.035);
export const shower = (w: number, d: number) =>
  `${box(-w / 2, 0, w, d)}M${f(-w / 2)} 0L${f(w / 2)} ${f(d)}M${f(w / 2)} 0L${f(-w / 2)} ${f(d)}${disc(0, d / 2, 0.06)}`;
export const wc = () => pane(-0.2, 0, 0.4, 0.17, 0.04) + oval(0, 0.43, 0.18, 0.25);
export function vanity(w: number, bowls: number): string {
  const each = Array.from({ length: bowls }, (_, i) => {
    const x = -w / 2 + (w / bowls) * (i + 0.5);
    return `${oval(x, 0.29, 0.2, 0.14)}M${f(x)} 0.05V0.15`;
  });
  return box(-w / 2, 0, w, 0.52) + each.join("");
}
export const machines = () =>
  [-0.64, 0, 0.64].map((x) => box(x - 0.31, 0, 0.62, 0.62) + disc(x, 0.33, 0.2)).join("");

export const desk = (w = 1.5) =>
  box(-w / 2, 0, w, 0.68) + pane(-0.18, 0.12, 0.36, 0.24, 0.03) + put(armchair(), 0, 1.45, "n");
export const bench = (w: number) => pane(-w / 2, 0, w, 0.42, 0.08);
export const rug = (w: number, h: number) =>
  box(-w / 2, 0, w, h) + box(-w / 2 + 0.12, 0.12, w - 0.24, h - 0.24);

/** A grand piano and its stool. */
export const piano = () =>
  "M-0.75 0H0.75V0.6C0.75 1 0.36 0.98 0.26 1.32C0.14 1.74 -0.16 1.96 -0.46 1.88C-0.7 1.8 -0.75 1.52 -0.75 1.3Z" +
  "M-0.75 0.24H0.75" +
  pane(-0.36, -0.62, 0.72, 0.36, 0.08);

/* ── Outdoors ───────────────────────────────────────────────────────── */

export const lounger = () =>
  `${pane(-0.34, 0, 0.68, 1.95, 0.14)}M-0.34 0.66H0.34M-0.2 0.14H0.2M-0.34 1H0.34M-0.34 1.3H0.34M-0.34 1.6H0.34`;
export function parasol(r: number): string {
  const ribs = Array.from({ length: 8 }, (_, i) => `M0 0L${polar(0, 0, r, (Math.PI / 4) * i)}`);
  return disc(0, 0, r) + ribs.join("");
}
/** Planting as surveyors draw it: a scalloped crown around its trunk. */
export function tree(r: number): string {
  const lobes = 9;
  const step = (Math.PI * 2) / lobes;
  const lobe = r * Math.sin(step / 2) * 1.04;
  const crown = Array.from(
    { length: lobes },
    (_, i) => `A${f(lobe)} ${f(lobe)} 0 0 1 ${polar(0, 0, r, step * (i + 1))}`,
  );
  const twigs = [0.4, 2.5, 4.6].map((a) => `M0 0L${polar(0, 0, r * 0.6, a)}`);
  return `M${polar(0, 0, r, 0)}${crown.join("")}Z${twigs.join("")}`;
}

/** A moored yacht, bow toward the sea. */
export const yacht = (length: number) => {
  const beam = length * 0.15;
  return (
    `M${f(-beam)} 0H${f(beam)}C${f(beam * 1.15)} ${f(length * 0.45)} ${f(beam * 0.8)} ${f(length * 0.8)} 0 ${f(length)}` +
    `C${f(-beam * 0.8)} ${f(length * 0.8)} ${f(-beam * 1.15)} ${f(length * 0.45)} ${f(-beam)} 0Z` +
    pane(-beam * 0.55, length * 0.22, beam * 1.1, length * 0.34, beam * 0.4)
  );
};

/* ── Circulation ────────────────────────────────────────────────────── */

/** Dog-leg stair: two flights, a half landing, the up arrow and the cut line. */
export function stair(x: number, w: number, from: number, to: number): string {
  const going = 0.28;
  const count = Math.floor((to - from) / going);
  const middle = x + w / 2;
  let d = "";
  for (let i = 0; i <= count; i += 1) {
    const y = from + i * going;
    d += `M${f(x)} ${f(y)}H${f(middle - 0.06)}M${f(middle + 0.06)} ${f(y)}H${f(x + w)}`;
  }
  const up = x + w * 0.75;
  return (
    `${d}${box(middle - 0.06, from - 0.1, 0.12, to - from + 0.2)}` +
    `M${f(up)} ${f(to + 0.3)}V${f(from - 0.5)}H${f(x + w * 0.25)}V${f(from + 1.1)}` +
    `M${f(x + w * 0.25 - 0.14)} ${f(from + 0.9)}L${f(x + w * 0.25)} ${f(from + 1.14)}L${f(x + w * 0.25 + 0.14)} ${f(from + 0.9)}`
  );
}
/** Lift car in its shaft, with the counterweight behind it. */
export const lift = (x: number, y: number, w: number, d: number) =>
  box(x + 0.2, y + 0.42, w - 0.4, d - 0.62) +
  `M${f(x + 0.2)} ${f(y + 0.42)}L${f(x + w - 0.2)} ${f(y + d - 0.2)}M${f(x + w - 0.2)} ${f(y + 0.42)}L${f(x + 0.2)} ${f(y + d - 0.2)}` +
  box(x + w * 0.25, y + 0.12, w * 0.5, 0.16);
