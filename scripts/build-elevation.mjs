/**
 * Builds the 28-floor elevation from `public/images/pool-day.webp`.
 *
 * The photograph shows the façade in perspective. Its slab edges are straight
 * and share one vanishing point, so each storey can be flattened on its own and
 * then stacked into a true frontal elevation: exactly 60 units per floor, the
 * same coordinate system the SVG linework, rail and gold slice use
 * (see `lib/elevation.ts`).
 *
 * Output: `tower-dusk.webp` (blue hour, some rooms lit) and `tower-lit.webp`
 * (every room lit, shown through a one-floor window at the slice).
 *
 * Run: npm run media
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "public/images/pool-day.webp";
const OUT = "public/images/elevation";

/* ── Elevation coordinates (mirrored in lib/elevation.ts) ───────────── */
const W = 1240;
const H = 1800;
const BASE = 1760;
const F = 60;
const FLOORS = 28;
const R = 1.25; // raster px per unit
const SS = 3; // supersampling

const TOWER = { x0: 310, x1: 903, bay: 54 };
const CROWN = { x0: 362, x1: 851, from: 27 };
const WING = { x0: 20, x1: 330, to: 8, bay: 44 };
const PODIUM = { x0: 290, x1: 1220, to: 2 };

/* ── Façade measurements in pool-day.webp (px) ──────────────────────── */
const COLS = [8, 60, 125, 170, 300, 335, 368, 400];
const SLAB_BOTTOM = [
  [-14, 17, 55, 82, 159, 179, 199, 218],
  [231, 251, 278, 295, 348, 362, 376, 389],
  [475, 486, 501, 510, 538, 545, 553, 560],
  [719, 720, 722, 723, 727, 728, 729, 730],
  [961, 953, 942, 935, 915, 909, 904, 899],
];
const SLAB_TOP = [
  null,
  [135, 159, 190, 212, 274, 291, 307, 322],
  [378, 393, 412, 426, 463, 473, 483, 492],
  [621, 626, 633, 638, 652, 655, 659, 662],
  [861, 856, 851, 848, 838, 835, 833, 830],
  [1100, 1086, 1069, 1056, 1021, 1011, 1004, 996],
];
/* Mullions: photo x → frontal x, where one floor is 172 wide units. */
const MULLION_PHOTO = [40, 97, 150, 195, 238, 280, 318, 351, 383, 412];
const MULLION_FRONT = [175, 234, 294, 349, 400, 447, 494, 541, 589, 637];
const MOD_A = 175;
const MOD_B = 637;
const ROOM_SPLIT = (400 - MOD_A) / (MOD_B - MOD_A);
const GLAZING = 0.607; // share of a storey that is glass, above the spandrel

/* ── Small maths ────────────────────────────────────────────────────── */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const toLin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toSrgb = (v) =>
  v <= 0.0031308 ? v * 12.92 : 1.055 * Math.max(v, 0) ** (1 / 2.4) - 0.055;

function lineFit(xs, ys) {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b) / n;
  const my = ys.reduce((a, b) => a + b) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (ys[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  const m = num / den;
  return (x) => m * (x - mx) + my;
}

/* 1D projective map front-x → photo-x: x = (a·f + b) / (c·f + 1) */
function projectiveFit(from, to) {
  const A = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  const B = [0, 0, 0];
  from.forEach((f0, i) => {
    const f = f0 / 637;
    const row = [f, 1, -f * to[i]];
    for (let r = 0; r < 3; r++) {
      B[r] += row[r] * to[i];
      for (let c = 0; c < 3; c++) A[r][c] += row[r] * row[c];
    }
  });
  for (let i = 0; i < 3; i++) {
    const p = A[i][i];
    for (let c = 0; c < 3; c++) A[i][c] /= p;
    B[i] /= p;
    for (let r = 0; r < 3; r++) {
      if (r === i) continue;
      const k = A[r][i];
      for (let c = 0; c < 3; c++) A[r][c] -= k * A[i][c];
      B[r] -= k * B[i];
    }
  }
  return (f0) => {
    const f = f0 / 637;
    return (B[0] * f + B[1]) / (B[2] * f + 1);
  };
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Source ─────────────────────────────────────────────────────────── */
const { data: px, info } = await sharp(SRC)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const LUT = Float32Array.from({ length: 256 }, (_, i) => toLin(i / 255));

function texel(x, y, out) {
  const x0 = clamp(Math.floor(x), 0, info.width - 2);
  const y0 = clamp(Math.floor(y), 0, info.height - 2);
  const fx = clamp(x - x0);
  const fy = clamp(y - y0);
  const i = (y0 * info.width + x0) * 3;
  const j = i + info.width * 3;
  for (let c = 0; c < 3; c++) {
    out[c] =
      (LUT[px[i + c]] * (1 - fx) + LUT[px[i + 3 + c]] * fx) * (1 - fy) +
      (LUT[px[j + c]] * (1 - fx) + LUT[px[j + 3 + c]] * fx) * fy;
  }
}

const bottoms = SLAB_BOTTOM.map((row) => lineFit(COLS, row));
const tops = SLAB_TOP.map((row) => row && lineFit(COLS, row));
const photoX = projectiveFit(MULLION_FRONT, MULLION_PHOTO);

/* Storeys 1–5 of the photograph, sampled in frontal space. */
function glazingAt(storey, t, v, out) {
  const x = photoX(mix(MOD_A, MOD_B, t));
  const y0 = bottoms[storey - 1](x);
  const y1 = tops[storey](x);
  texel(x, mix(y0 + 2, y1 - 1, v), out);
}
function spandrelAt(storey, t, v, out) {
  const x = photoX(mix(MOD_A, MOD_B, t));
  texel(x, mix(tops[storey](x) + 2, bottoms[storey](x) - 2, v), out);
}

/* ── Light ──────────────────────────────────────────────────────────── */
const WARM = [1.0, 0.61, 0.29];
const WARM_SOFT = [1.0, 0.76, 0.49];
const SKY = [0.5, 0.6, 0.82];
const DUSK = [0.34, 0.5, 0.86];
const IVORY = [0.93, 0.9, 0.86];
const STONE = [0.6, 0.55, 0.5];
const BRONZE = [0.085, 0.066, 0.056];

const tmp = [0, 0, 0];

function glass(storey, t, v, lit, temp, out) {
  glazingAt(storey, t, v, tmp);
  const L = 0.2126 * tmp[0] + 0.7152 * tmp[1] + 0.0722 * tmp[2];
  const warmth = tmp[0] - tmp[2];
  const cloth = smooth(0.42, 0.72, L) * smooth(-0.06, 0.06, warmth);
  const room = clamp((L - 0.05) * 1.5) ** 1.15;

  // Blue hour: the pane mirrors the sky, strongest at the head of the window.
  const mirror = mix(0.062, 0.018, v);
  // A continuous cove light runs along the head of every storey.
  const cove = v < 0.07 ? 0.5 + 0.5 * lit : 0;
  for (let c = 0; c < 3; c++) {
    const dark =
      DUSK[c] * (mirror + room * 0.07) + cloth * IVORY[c] * DUSK[c] * 0.15;
    const fall = mix(1.4, 0.55, v);
    const glow =
      mix(WARM[c], WARM_SOFT[c], temp * 0.6) * (0.035 + room * 0.78) * fall +
      cloth * WARM_SOFT[c] * 0.34;
    out[c] = mix(dark, glow, lit) + cove * WARM_SOFT[c] * 0.5;
  }
}

const JOINT = 50.6; // façade panels are 2.87 m wide

function spandrel(storey, t, v, ux, albedo, key, spill, out) {
  spandrelAt(storey, t, v, tmp);
  const L = 0.2126 * tmp[0] + 0.7152 * tmp[1] + 0.0722 * tmp[2];
  const grain = clamp(0.95 + (L - 0.74) * 0.22, 0.88, 1.02);
  const j = Math.abs(((ux - TOWER.x0 + 1e4 * JOINT) % JOINT) - 0.5);
  const joint = j < 0.6 ? 0.8 : 1;
  const edge = v < 0.07 ? 1.3 : 1;
  const under = mix(1, 0.7, smooth(0.35, 1, v));
  for (let c = 0; c < 3; c++) {
    out[c] =
      albedo[c] *
      grain *
      joint *
      edge *
      (key * under * mix(SKY[c], 1, 0.58) * 0.98 +
        spill * WARM_SOFT[c] * (0.06 + 0.26 * (1 - v) ** 2));
  }
}

/* ── Composition ────────────────────────────────────────────────────── */
const rw = Math.round(W * R);
const rh = Math.round(H * R);

function build(mode) {
  const rgb = new Float32Array(rw * rh * 3);
  const alpha = new Float32Array(rw * rh);
  const glow = new Float32Array(rw * rh);
  const rand = rng(2807);

  const put = (x, y, c, a, g = 0) => {
    const i = y * rw + x;
    const j = i * 3;
    const inv = 1 - a;
    for (let k = 0; k < 3; k++) rgb[j + k] = rgb[j + k] * inv + c[k] * a;
    alpha[i] = alpha[i] * inv + a;
    glow[i] = glow[i] * inv + g * a;
  };

  /** One storey of façade between x0 and x1; `bay` is the open end terrace. */
  function storeyRow({ level, x0, x1, bayL, bayR, modules, albedo, keyAt, litChance, lobby }) {
    const top = BASE - level * F;
    const g0 = x0 + bayL;
    const g1 = x1 - bayR;
    const span = (g1 - g0) / modules;
    const picks = [];
    for (let m = 0; m < modules; m++) {
      const warmFloor = level <= 9 ? 0.45 : 0.2;
      const storey =
        lobby || rand() < warmFloor ? 4 + Math.floor(rand() * 2) : 1 + Math.floor(rand() * 5);
      const rooms = [0, 1].map(() => {
        const on = rand() < litChance;
        return { on, power: on ? mix(0.55, 1, rand()) : 0, temp: rand() };
      });
      picks.push({ storey, rooms, flip: m % 2 === 1 });
    }
    const slabStorey = 1 + Math.floor(rand() * 4);
    const any = picks.flatMap((p) => p.rooms).reduce((a, r) => a + r.power, 0) / (modules * 2);
    const terrace = rand();

    const py0 = Math.round(top * R);
    const py1 = Math.round((top + F) * R);
    const pxa = Math.floor(x0 * R);
    const pxb = Math.ceil(x1 * R);
    const c = [0, 0, 0];
    const acc = [0, 0, 0];

    for (let y = py0; y < py1; y++) {
      for (let x = pxa; x < pxb; x++) {
        let a = 0;
        let gl = 0;
        acc[0] = acc[1] = acc[2] = 0;
        for (let sy = 0; sy < SS; sy++) {
          for (let sx = 0; sx < SS; sx++) {
            const ux = (x + (sx + 0.5) / SS) / R;
            const uy = (y + (sy + 0.5) / SS) / R - top;
            if (ux < x0 || ux > x1) continue;
            const v = uy / F;
            const key = keyAt(ux, level);
            if (v >= GLAZING) {
              const t = ((ux - x0) / span) % 1;
              const vv = (v - GLAZING) / (1 - GLAZING);
              const near = mode === "lit" ? 0.9 : any;
              spandrel(slabStorey, clamp(t, 0.01, 0.99), vv, ux, albedo, key, near, c);
              a += 1;
            } else if (ux >= g0 && ux < g1) {
              const m = Math.min(modules - 1, Math.floor((ux - g0) / span));
              const local = (ux - g0) / span - m;
              const p = picks[m];
              const t = p.flip ? local : 1 - local;
              const room = p.rooms[t < ROOM_SPLIT ? 0 : 1];
              const lit = mode === "lit" ? 1 : room.power;
              glass(p.storey, clamp(t, 0.004, 0.996), v / GLAZING, lit, room.temp, c);
              a += 1;
              gl += lit * 0.9;
            } else {
              // Open terrace: glass balustrade, downlight on the soffit, one column.
              const vv = v / GLAZING;
              const edge = ux < g0 ? g0 - ux : ux - g1;
              const wide = ux < g0 ? bayL : bayR;
              const column = edge > wide * 0.16 && edge < wide * 0.36;
              const lamp = mode === "lit" ? 1 : terrace > 0.45 ? terrace : 0.12;
              if (column) {
                for (let k = 0; k < 3; k++)
                  c[k] = albedo[k] * (key * SKY[k] * 0.5 + lamp * WARM_SOFT[k] * mix(0.5, 0.16, vv));
                a += 1;
              } else {
                const cove = vv < 0.07 ? 0.85 : 0;
                const wash = (1 - vv) ** 2 * lamp * 0.34;
                const rail = vv > 0.6 ? (vv < 0.645 ? 0.55 : 0.1) : 0;
                const aa = clamp(cove + wash + rail);
                for (let k = 0; k < 3; k++)
                  c[k] =
                    (WARM_SOFT[k] * (cove * 0.72 + wash * 0.62) + SKY[k] * rail * 0.5) /
                    Math.max(aa, 1e-3);
                const soffit = cove * 0.7 + wash;
                acc[0] += c[0] * aa;
                acc[1] += c[1] * aa;
                acc[2] += c[2] * aa;
                a += aa;
                gl += soffit * 0.4;
                continue;
              }
            }
            acc[0] += c[0];
            acc[1] += c[1];
            acc[2] += c[2];
          }
        }
        if (a <= 0) continue;
        const n = SS * SS;
        put(x, y, [acc[0] / a, acc[1] / a, acc[2] / a], clamp(a / n), gl / n);
      }
    }
  }

  const keyTower = (x, level) => {
    const s = (x - TOWER.x0) / (TOWER.x1 - TOWER.x0);
    const across = mix(1.02, 0.6, smooth(0.15, 1, s));
    const up = mix(0.8, 1, smooth(2, 20, level));
    return across * up;
  };
  const keyWing = (x) => mix(0.62, 0.36, smooth(WING.x0 + 120, WING.x1, x));

  for (let level = 1; level <= WING.to; level++) {
    storeyRow({
      level,
      x0: WING.x0,
      x1: WING.x1,
      bayL: WING.bay,
      bayR: 0,
      modules: 2,
      albedo: STONE,
      keyAt: keyWing,
      litChance: 0.5,
    });
  }
  for (let level = 1; level <= FLOORS; level++) {
    const crown = level >= CROWN.from;
    const b = crown ? CROWN : TOWER;
    storeyRow({
      level,
      x0: b.x0,
      x1: b.x1,
      bayL: crown ? 30 : TOWER.bay,
      bayR: crown ? 30 : TOWER.bay,
      modules: 3,
      albedo: IVORY,
      keyAt: keyTower,
      litChance: crown ? 0.85 : 0.4,
    });
  }
  for (let level = 1; level <= PODIUM.to; level++) {
    storeyRow({
      level,
      x0: PODIUM.x0,
      x1: PODIUM.x1,
      bayL: 0,
      bayR: 0,
      modules: 6,
      albedo: BRONZE,
      keyAt: () => 1,
      litChance: 1,
      lobby: true,
    });
  }
  return { rgb, alpha, glow };
}

/* ── Vector parts: podium, terrace, crown canopy, quay ──────────────── */
const c255 = (c) => `rgb(${c.map((v) => Math.round(clamp(toSrgb(v)) * 255)).join(",")})`;

function palm(x, y, h, seed, color, width = 1.5) {
  const r = rng(seed);
  const lean = (r() - 0.5) * h * 0.16;
  const tx = x + lean;
  const ty = y - h;
  const trunk = `M${x} ${y}Q${x + lean * 0.1} ${y - h * 0.6} ${tx.toFixed(1)} ${ty}`;
  const fronds = 13;
  let leaf = "";
  for (let i = 0; i < fronds; i++) {
    const a = -Math.PI * (-0.06 + (1.12 * i) / (fronds - 1)) + (r() - 0.5) * 0.16;
    const len = h * (0.34 + r() * 0.1);
    const dx = Math.cos(a) * len;
    const up = Math.sin(a) * len * 0.62;
    const droop = len * (0.3 + 0.28 * Math.abs(Math.cos(a)));
    const [cx, cy] = [tx + dx * 0.5, ty + up * 0.95 - len * 0.05];
    const [ex, ey] = [tx + dx * 0.98, ty + up + droop];
    leaf += `M${tx.toFixed(1)} ${ty}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    for (let k = 2; k <= 15; k++) {
      const t = k / 16;
      const bx = (1 - t) ** 2 * tx + 2 * (1 - t) * t * cx + t * t * ex;
      const by = (1 - t) ** 2 * ty + 2 * (1 - t) * t * cy + t * t * ey;
      const l = len * 0.21 * Math.sin(Math.PI * (0.18 + t * 0.74));
      const s = Math.sign(dx) || 1;
      leaf += `M${bx.toFixed(1)} ${by.toFixed(1)}l${(s * l * 0.42).toFixed(1)} ${(l * 0.92).toFixed(1)}`;
      leaf += `M${bx.toFixed(1)} ${by.toFixed(1)}l${(s * l * 0.86).toFixed(1)} ${(l * 0.22).toFixed(1)}`;
    }
  }
  return `<path d="${trunk}" fill="none" stroke="${color}" stroke-width="${width * 1.7}" stroke-linecap="round"/><path d="${leaf}" fill="none" stroke="${color}" stroke-width="${(width * 0.62).toFixed(2)}" stroke-linecap="round"/>`;
}

function vectorSvg() {
  const roof = BASE - PODIUM.to * F;
  const top = BASE - FLOORS * F;
  const terrace = BASE - 26 * F;
  const wingRoof = BASE - WING.to * F;
  const bronze = c255(BRONZE);
  const bronzeHi = c255([0.24, 0.17, 0.11]);
  const shade = c255([0.012, 0.014, 0.018]);
  const glassFill = c255([0.3, 0.42, 0.6]);
  const glassEdge = c255([0.52, 0.6, 0.72]);
  const warmLine = c255([1, 0.78, 0.48]);
  const rail = (x0, x1, y) =>
    `<rect x="${x0}" y="${y - 15}" width="${x1 - x0}" height="15" fill="${glassFill}" opacity=".16"/><path d="M${x0} ${y - 15}H${x1}" stroke="${glassEdge}" stroke-width="1.1" opacity=".7"/>`;
  const fins = [];
  for (let x = PODIUM.x0; x <= PODIUM.x1; x += 23.25) {
    fins.push(`M${x.toFixed(1)} ${roof}V${BASE}`);
  }
  const tuft = (x, i) =>
    `M${x} ${terrace}v${-8 - ((i * 5) % 7)}m0 ${8 + ((i * 5) % 7)}q-1 -6 -5 ${-8 - ((i * 3) % 4)}m5 ${8 + ((i * 3) % 4)}q1 -5 5 ${-7 - ((i * 7) % 5)}`;
  const cabana = (x, w, h) => `
    <rect x="${x + 2}" y="${roof - h + 2}" width="${w - 4}" height="${h - 2}" fill="url(#drape)" opacity=".82"/>
    <path d="M${x + 2} ${roof - h + 2}h${w * 0.26}q-2 ${h * 0.5} -5 ${h - 4}h-${(w * 0.26 - 5).toFixed(1)}zM${x + w - 2} ${roof - h + 2}h-${w * 0.26}q2 ${h * 0.5} 5 ${h - 4}h${(w * 0.26 - 5).toFixed(1)}z" fill="${c255([0.86, 0.76, 0.62])}" opacity=".9"/>
    <path d="M${x} ${roof}V${roof - h}H${x + w}V${roof}" fill="none" stroke="${c255([0.3, 0.16, 0.08])}" stroke-width="2.2"/>`;
  const parasol = (x, w, h) => `
    <path d="M${x} ${roof}V${roof - h}" stroke="${c255([0.28, 0.17, 0.09])}" stroke-width="1.5"/>
    <path d="M${x - w / 2} ${roof - h + 7}Q${x} ${roof - h - 10} ${x + w / 2} ${roof - h + 7}Z" fill="${c255([0.6, 0.47, 0.33])}"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${rw}" height="${rh}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="hall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c255([1, 0.74, 0.42])}"/>
      <stop offset=".5" stop-color="${c255([0.74, 0.42, 0.18])}"/>
      <stop offset="1" stop-color="${c255([0.34, 0.16, 0.07])}"/>
    </linearGradient>
    <linearGradient id="drape" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c255([0.86, 0.56, 0.28])}"/>
      <stop offset="1" stop-color="${c255([0.24, 0.16, 0.1])}"/>
    </linearGradient>
    <linearGradient id="pool" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${c255([0.04, 0.26, 0.34])}"/>
      <stop offset="1" stop-color="${c255([0.12, 0.6, 0.68])}"/>
    </linearGradient>
    <linearGradient id="quay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c255([0.11, 0.085, 0.07])}"/>
      <stop offset=".4" stop-color="${c255([0.03, 0.028, 0.034])}"/>
      <stop offset="1" stop-color="${c255([0.012, 0.016, 0.03])}"/>
    </linearGradient>
  </defs>

  <!-- Crown -->
  <path d="M560 ${top - 9}v-13h94v13z" fill="${c255([0.03, 0.036, 0.055])}"/>
  <path d="M560 ${top - 22}h94" stroke="${glassEdge}" stroke-width="1" opacity=".6"/>
  <path d="M572 ${top - 22}v13M584 ${top - 22}v13M596 ${top - 22}v13M608 ${top - 22}v13M620 ${top - 22}v13M632 ${top - 22}v13M644 ${top - 22}v13" stroke="${glassEdge}" stroke-width=".8" opacity=".35"/>
  <rect x="${CROWN.x0 - 18}" y="${top - 9}" width="${CROWN.x1 - CROWN.x0 + 36}" height="9" fill="${c255([0.5, 0.49, 0.5])}"/>
  <rect x="${CROWN.x0 - 18}" y="${top - 9}" width="${CROWN.x1 - CROWN.x0 + 36}" height="1.6" fill="${c255([0.92, 0.9, 0.87])}"/>
  <rect x="${CROWN.x0 - 18}" y="${top - 0.8}" width="${CROWN.x1 - CROWN.x0 + 36}" height="1.8" fill="${warmLine}"/>
  <path d="${[319, 327, 336, 346, 867, 876, 886, 895].map(tuft).join("")}" stroke="${c255([0.05, 0.085, 0.045])}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  ${rail(TOWER.x0, CROWN.x0, terrace)}
  ${rail(CROWN.x1, TOWER.x1, terrace)}

  <!-- Hotel wing roof -->
  ${rail(WING.x0, TOWER.x0, wingRoof)}

  <!-- Bronze podium: fins, entrance hall, canopy -->
  <path d="${fins.join("")}" stroke="${bronze}" stroke-width="2.6"/>
  <rect x="${PODIUM.x0}" y="${roof - 2}" width="${PODIUM.x1 - PODIUM.x0}" height="8" fill="${bronze}"/>
  <rect x="${PODIUM.x0}" y="${roof - 2}" width="${PODIUM.x1 - PODIUM.x0}" height="1.6" fill="${bronzeHi}"/>
  <rect x="556" y="${BASE - 92}" width="138" height="92" fill="url(#hall)"/>
  <path d="M579 ${BASE}V${BASE - 92}M602 ${BASE}V${BASE - 92}M648 ${BASE}V${BASE - 92}M671 ${BASE}V${BASE - 92}" stroke="${bronze}" stroke-width="1.6"/>
  <path d="M602 ${BASE}V${BASE - 46}H648V${BASE}M625 ${BASE}V${BASE - 46}" stroke="${bronze}" stroke-width="2" fill="none"/>
  <path d="M556 ${BASE}V${BASE - 92}H694V${BASE}" stroke="${bronze}" stroke-width="5" fill="none"/>
  <rect x="528" y="${BASE - 62}" width="194" height="7" fill="${c255([0.06, 0.042, 0.032])}"/>
  <rect x="528" y="${BASE - 55.4}" width="194" height="1.7" fill="${warmLine}"/>
  <path d="M536 ${BASE - 55}V${BASE}M714 ${BASE - 55}V${BASE}" stroke="${bronze}" stroke-width="2.4"/>

  <!-- Pool terrace on the podium roof -->
  ${cabana(958, 38, 38)}
  ${cabana(1010, 38, 38)}
  ${parasol(1074, 44, 36)}
  ${cabana(1102, 34, 34)}
  <rect x="1144" y="${roof - 5}" width="76" height="4.4" fill="url(#pool)"/>
  ${rail(TOWER.x1, PODIUM.x1, roof - 2)}
  ${palm(930, roof - 2, 82, 11, shade, 1.5)}

  <!-- Quay -->
  <rect x="0" y="${BASE}" width="${W}" height="${H - BASE}" fill="url(#quay)"/>
  <rect x="0" y="${BASE}" width="${W}" height="1.4" fill="${warmLine}" opacity=".6"/>
  ${palm(66, BASE, 128, 3, shade, 1.9)}
  ${palm(232, BASE, 146, 5, shade, 2)}
  ${palm(470, BASE, 98, 8, shade, 1.8)}
  ${palm(776, BASE, 102, 13, shade, 1.8)}
  ${palm(1008, BASE, 94, 21, shade, 1.8)}
  ${palm(1160, BASE, 104, 34, shade, 1.9)}
</svg>`;
}

/* ── Bloom, vector overlay, encode ──────────────────────────────────── */
async function finish(mode) {
  const { rgb, alpha, glow } = build(mode);

  const vec = await sharp(Buffer.from(vectorSvg())).ensureAlpha().raw().toBuffer();
  for (let i = 0; i < rw * rh; i++) {
    const a = vec[i * 4 + 3] / 255;
    if (a <= 0) continue;
    for (let k = 0; k < 3; k++) {
      rgb[i * 3 + k] = rgb[i * 3 + k] * (1 - a) + LUT[vec[i * 4 + k]] * a;
    }
    const warm = Math.max(0, LUT[vec[i * 4]] - LUT[vec[i * 4 + 2]]) * a;
    glow[i] = glow[i] * (1 - a) + warm * 1.1;
    alpha[i] = alpha[i] * (1 - a) + a;
  }

  const glow8 = Buffer.alloc(rw * rh);
  for (let i = 0; i < rw * rh; i++) glow8[i] = Math.round(clamp(glow[i]) * 255);
  const raw = { raw: { width: rw, height: rh, channels: 1 } };
  const [near, far] = await Promise.all(
    [5, 22].map((s) => sharp(glow8, raw).blur(s).extractChannel(0).raw().toBuffer()),
  );

  const out = Buffer.alloc(rw * rh * 4);
  const bloom = mode === "lit" ? 0.17 : 0.11;
  for (let i = 0; i < rw * rh; i++) {
    const b = (near[i] / 255) * bloom + (far[i] / 255) * bloom * 0.8;
    for (let k = 0; k < 3; k++) {
      const v = rgb[i * 3 + k] + WARM_SOFT[k] * b;
      out[i * 4 + k] = Math.round(clamp(toSrgb(v / (1 + v * 0.12))) * 255);
    }
    out[i * 4 + 3] = Math.round(clamp(alpha[i]) * 255);
  }

  await sharp(out, { raw: { width: rw, height: rh, channels: 4 } })
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 86, alphaQuality: 90, effort: 6 })
    .toFile(`${OUT}/tower-${mode}.webp`);
}

await mkdir(OUT, { recursive: true });
await Promise.all(["dusk", "lit"].map(finish));
console.log(`elevation ${rw}×${rh} written to ${OUT}`);
