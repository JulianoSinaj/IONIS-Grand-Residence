/**
 * The elevation as a drawing. Same coordinates as the raster, so a floor that
 * is "built" lands exactly on the lines it was drawn with.
 */
import { ELEVATION, GLAZING } from "@/lib/elevation";

const { width: W, height: H, ground, floor } = ELEVATION;
const GLASS = floor * GLAZING;
const r = (value: number) => Math.round(value * 10) / 10;

/** Mullion positions inside one glazing module, measured from the photograph. */
const MULLIONS = [175, 234, 294, 349, 400, 447, 494, 541, 589, 637].map((f) => (f - 175) / 462);

function mullions(from: number, to: number, modules: number): string {
  const width = (to - from) / modules;
  let path = "";
  for (let i = 0; i < modules; i += 1) {
    for (const t of MULLIONS.slice(0, -1)) {
      const at = from + width * (i + (i % 2 ? 1 - t : t));
      path += `M${r(at)} 0V${r(GLASS)}`;
    }
  }
  return `${path}M${r(to)} 0V${r(GLASS)}`;
}

/** One storey: white spandrel, columns at the open ends, balustrades. */
function storey(x0: number, x1: number, bay: number) {
  const rail = r(GLASS * 0.6);
  return {
    frame:
      `M${x0} ${r(GLASS)}H${x1}V${floor}H${x0}Z` +
      `M${r(x0 + bay * 0.64)} 0V${r(GLASS)}M${r(x0 + bay * 0.84)} 0V${r(GLASS)}` +
      `M${r(x1 - bay * 0.64)} 0V${r(GLASS)}M${r(x1 - bay * 0.84)} 0V${r(GLASS)}`,
    fine:
      mullions(x0 + bay, x1 - bay, 3) +
      `M${x0} ${rail}H${r(x0 + bay * 0.64)}M${r(x1 - bay * 0.64)} ${rail}H${x1}`,
  };
}

const TOWER = storey(310, 903, 54);
const CROWN = storey(362, 851, 30);
const WING = {
  frame: `M20 ${r(GLASS)}H310V${floor}H20ZM48 0V${r(GLASS)}M57 0V${r(GLASS)}`,
  fine: `${mullions(64, 310, 2)}M20 ${r(GLASS * 0.6)}H48`,
};
const PODIUM = {
  frame: `M290 ${r(GLASS)}H1220V${floor}H290Z`,
  fine: Array.from({ length: 40 }, (_, i) => `M${r(290 + i * 23.25)} 0V${r(GLASS)}`).join(""),
};

const topOf = (level: number) => ground - floor * level;
const roof = topOf(28);
const deck = topOf(2);

const FRONDS = "M0 0C-8-16-26-18-40-8M0 0C-6-20-20-28-34-24M0 0C-2-20-8-30-16-36M0 0C3-20 10-29 19-34M0 0C7-19 21-27 35-22M0 0C9-15 27-17 40-6";

export function TowerLines() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="tower-lines"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <g id="el-tower">
          <path className="ln" d={TOWER.frame} />
          <path className="ln-fine" d={TOWER.fine} />
        </g>
        <g id="el-crown">
          <path className="ln" d={CROWN.frame} />
          <path className="ln-fine" d={CROWN.fine} />
        </g>
        <g id="el-wing">
          <path className="ln" d={WING.frame} />
          <path className="ln-fine" d={WING.fine} />
        </g>
        <g id="el-podium">
          <path className="ln" d={PODIUM.frame} />
          <path className="ln-fine" d={PODIUM.fine} />
        </g>
        <g id="el-palm">
          <path className="ln-fine" d={`M0 0C3 34-2 70 1 108${FRONDS}`} />
        </g>
      </defs>

      {/* Setting-out axis and grid bubbles */}
      <path className="ln-axis" d={`M606.5 18V${ground}M364 ${roof - 46}V${deck}M849 ${roof - 46}V${deck}`} />
      <circle className="ln-fine" cx="606.5" cy="10" r="8" />

      {/* Crown: canopy and screened plant */}
      <path className="ln" d={`M344 ${roof - 9}H869V${roof}H344Z`} />
      <path className="ln-fine" d={`M560 ${roof - 9}V${roof - 24}H654V${roof - 9}`} />

      {[28, 27].map((level) => (
        <use key={level} href="#el-crown" y={topOf(level)} />
      ))}
      <path className="ln-fine" d={`M310 ${topOf(26) - 15}H362M851 ${topOf(26) - 15}H903`} />
      {Array.from({ length: 24 }, (_, i) => 26 - i).map((level) => (
        <use key={level} href="#el-tower" y={topOf(level)} />
      ))}

      <path className="ln-fine" d={`M20 ${topOf(8) - 15}H310M20 ${topOf(8)}H310`} />
      {Array.from({ length: 8 }, (_, i) => 8 - i).map((level) => (
        <use key={level} href="#el-wing" y={topOf(level)} />
      ))}

      {[2, 1].map((level) => (
        <use key={level} href="#el-podium" y={topOf(level)} />
      ))}
      <path className="ln" d={`M556 ${ground}V${ground - 92}H694V${ground}M528 ${ground - 62}H722V${ground - 55}H528Z`} />

      {/* Pool terrace */}
      <path
        className="ln-fine"
        d={
          `M958 ${deck}V${deck - 38}H996V${deck}M1010 ${deck}V${deck - 38}H1048V${deck}` +
          `M1102 ${deck}V${deck - 34}H1136V${deck}` +
          `M1074 ${deck}V${deck - 36}M1052 ${deck - 27}Q1074 ${deck - 47} 1096 ${deck - 27}Z`
        }
      />
      <path className="ln-fine" d={`M903 ${deck - 17}H1220V${deck}M1144 ${deck - 5}H1220`} />

      {[
        [66, 1.18],
        [232, 1.34],
        [470, 0.9],
        [776, 0.94],
        [1008, 0.86],
        [1160, 0.96],
      ].map(([x, size]) => (
        <use
          key={x}
          href="#el-palm"
          transform={`translate(${x} ${r(ground - 108 * size)}) scale(${size})`}
        />
      ))}

      <path className="ln" d={`M0 ${ground}H${W}`} />
    </svg>
  );
}
