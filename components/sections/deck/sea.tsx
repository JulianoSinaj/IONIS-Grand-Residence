/**
 * The Ionian, whose surface is the gold slice. Strokes thin out and tighten
 * toward the horizon, the way water does.
 */
function swell(seed: number): string[] {
  let state = seed;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  const layers = ["", "", ""];
  const rows = 44;
  for (let row = 0; row < rows; row += 1) {
    const near = row / rows;
    const y = 4 + near ** 1.9 * 560;
    const strokes = 7 - Math.floor(near * 4);
    for (let i = 0; i < strokes; i += 1) {
      const length = 18 + random() * (40 + near * 190);
      const x = random() * (1440 + length) - length;
      const sag = near * 3.2 * (random() - 0.4);
      layers[near < 0.3 ? 0 : near < 0.66 ? 1 : 2] +=
        `M${x.toFixed(0)} ${y.toFixed(1)}q${(length / 2).toFixed(0)} ${sag.toFixed(1)} ${length.toFixed(0)} 0`;
    }
  }
  return layers;
}

const LAYERS = swell(28);

export function Sea() {
  return (
    <svg
      viewBox="0 0 1440 620"
      preserveAspectRatio="none"
      className="sea-swell"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {LAYERS.map((d, index) => (
        <path key={index} d={d} opacity={[0.34, 0.2, 0.11][index]} />
      ))}
    </svg>
  );
}
