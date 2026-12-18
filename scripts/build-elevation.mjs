/**
 * Builds the 28-floor elevation rasters from `public/images/elevation/tower-facade.png`.
 *
 * The render is a frontal elevation on a flat night background. Its balcony
 * slabs repeat on one storey pitch; the double-height lobby is levels 01–02 and
 * the wavy crown is level 28. The script measures that pitch, keys out the
 * background, and places the tower in the shared coordinate system: exactly 60
 * units per floor, ground at 1760 (see `lib/elevation.ts`).
 *
 * Output (transparent WebP, one pixel per unit):
 *   facade-night.webp  the render as it is: the floors already reached
 *   facade-dim.webp    lights off, blue hour: the floors above the slice
 *   facade-lit.webp    every room lit, shown through a one-floor window at the slice
 *
 * Run: npm run media
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "public/images/elevation/tower-facade.png";
const OUT = "public/images/elevation";

/* ── Elevation coordinates (mirrored in lib/elevation.ts) ───────────── */
const W = 732;
const H = 1800;
const GROUND = 1760;
const FLOOR = 60;
const AXIS = W / 2;

/* ── Small maths ────────────────────────────────────────────────────── */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const toLin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toSrgb = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.max(v, 0) ** (1 / 2.4) - 0.055);
const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/* ── Read the render ────────────────────────────────────────────────── */
const { data: src, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: sw, height: sh } = info;
const at = (x, y) => (y * sw + x) * 3;
const BG = [src[0], src[1], src[2]];
const away = (i) =>
  Math.max(Math.abs(src[i] - BG[0]), Math.abs(src[i + 1] - BG[1]), Math.abs(src[i + 2] - BG[2]));

/* ── Measure: silhouette per row, then the slab pitch ───────────────── */
const rows = Array.from({ length: sh }, (_, y) => {
  let l = -1;
  let r = -1;
  for (let x = 0; x < sw; x++) {
    if (away(at(x, y)) > 60) {
      if (l < 0) l = x;
      r = x;
    }
  }
  return { l, r, w: l < 0 ? 0 : r - l };
});
const widest = Math.max(...rows.map((row) => row.w));
const top = rows.findIndex((row) => row.w > 0);
const bottom = rows.findLastIndex((row) => row.w > 0);

/* Slab centres: runs of rows at full balcony width. The last run is the
   plinth under the lobby, not a balcony. */
const runs = [];
for (let y = 0, start = -1; y < sh; y++) {
  const full = rows[y].w >= widest - 1;
  if (full && start < 0) start = y;
  if (!full && start >= 0) {
    runs.push((start + y - 1) / 2);
    start = -1;
  }
}
const slabs = runs.filter((y) => y < bottom - 20);
const n = slabs.length;
const ks = slabs.map((_, k) => k);
const mk = (n - 1) / 2;
const my = slabs.reduce((a, b) => a + b) / n;
const pitch =
  ks.reduce((a, k) => a + (k - mk) * (slabs[k] - my), 0) / ks.reduce((a, k) => a + (k - mk) ** 2, 0);
const lowest = my + pitch * mk;
const ground = lowest + pitch * 2; // the lobby is two storeys
const roof = ground - pitch * 28;
const centre = (rows[Math.round(slabs[0])].l + rows[Math.round(slabs[0])].r) / 2;

console.log(
  `slabs ${n}, pitch ${pitch.toFixed(3)} px, ground ${ground.toFixed(1)}, ` +
    `level 28 top ${roof.toFixed(1)} vs crown ${top}, centre ${centre}`,
);

/* ── Key out the night: flood the background in from the edges ──────── */
const alpha = new Float32Array(sw * sh).fill(1);
const seen = new Uint8Array(sw * sh);
const queue = [];
const LO = 6;
const HI = 34;
const push = (x, y) => {
  const p = y * sw + x;
  if (seen[p]) return;
  seen[p] = 1;
  const d = away(p * 3);
  if (d >= HI) return;
  alpha[p] = smooth(LO, HI, d);
  queue.push(p);
};
for (let x = 0; x < sw; x++) {
  push(x, 0);
  push(x, sh - 1);
}
for (let y = 0; y < sh; y++) {
  push(0, y);
  push(sw - 1, y);
}
while (queue.length) {
  const p = queue.pop();
  const x = p % sw;
  const y = (p - x) / sw;
  if (x > 0) push(x - 1, y);
  if (x < sw - 1) push(x + 1, y);
  if (y > 0) push(x, y - 1);
  if (y < sh - 1) push(x, y + 1);
}

/* ── Three lightings, all from the same pixels ──────────────────────── */
const AMBER = [1, 0.64, 0.33];
const DUSK = [0.74, 0.85, 1.12];

function variant(grade) {
  const out = Buffer.alloc(sw * sh * 4);
  const bg = BG.map((c) => toLin(c / 255));
  for (let p = 0; p < sw * sh; p++) {
    const a = alpha[p];
    const o = p * 4;
    if (a <= 0.002) continue;
    // Unmix the background from anti-aliased edges.
    const rgb = [0, 1, 2].map((c) => clamp((toLin(src[p * 3 + c] / 255) - bg[c] * (1 - a)) / a, 0, 1));
    const graded = grade(rgb);
    for (let c = 0; c < 3; c++) out[o + c] = Math.round(clamp(toSrgb(graded[c])) * 255);
    out[o + 3] = Math.round(a * 255);
  }
  return out;
}

const night = (rgb) => rgb;

/* Above the slice: lights off, blue hour. The white still reads, a step back. */
const dim = (rgb) => {
  const y = luma(...rgb);
  return rgb.map((c, i) => mix(y, c, 0.6) * 0.5 * DUSK[i]);
};

/* At the slice: every room lit. Glass and interiors warm; white slabs catch it. */
const lit = (rgb) => {
  const y = luma(...rgb);
  const glass = 1 - smooth(0.32, 0.72, y);
  return rgb.map((c, i) => c * mix(1.08, 1.5, glass) + glass * AMBER[i] * 0.2 + (1 - glass) * AMBER[i] * 0.05);
};

/* ── Place each in the elevation frame ──────────────────────────────── */
const scale = FLOOR / pitch;
const cropH = Math.min(sh, bottom + 4);
const outW = Math.round(sw * scale);
const outH = Math.round(cropH * scale);
const left = Math.round(AXIS - centre * (outW / sw));
const topAt = Math.round(GROUND - ground * (outH / cropH));

console.log(`placed ${outW}×${outH} at ${left},${topAt}; roof at ${(topAt + top * scale).toFixed(1)} units`);
console.log(
  "extents (units):",
  JSON.stringify({
    lobby: rows[Math.round(ground - pitch)],
    slab: rows[Math.round(slabs[0])],
    crown: rows[Math.round(top + pitch * 0.6)],
  }),
  `→ x = ${left} + px × ${(outW / sw).toFixed(4)}`,
);

await mkdir(OUT, { recursive: true });
for (const [name, grade] of [
  ["facade-night", night],
  ["facade-dim", dim],
  ["facade-lit", lit],
]) {
  const tower = await sharp(variant(grade), { raw: { width: sw, height: sh, channels: 4 } })
    .extract({ left: 0, top: 0, width: sw, height: cropH })
    .resize(outW, outH, { kernel: "lanczos3" })
    .png()
    .toBuffer();
  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: tower, left, top: topAt }])
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`wrote ${OUT}/${name}.webp`);
}
