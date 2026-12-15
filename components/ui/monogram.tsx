/**
 * The house mark, traced from the film (0:01): one open "G" arc, repeated at
 * exact quarter turns around a shared center.
 */
const ARM = {
  arc: "M101.1-144A84 84 0 1 0 25.6-13.2",
  bar: "M17.5-99H101.5V-51",
  wedge: "M68-99Q96-92 101.5-58V-99Z",
};
const TURNS = [0, 90, 180, 270];

type MonogramProps = {
  className?: string;
  /** Stroke in the mark's own 400-unit space; go heavier at small sizes. */
  weight?: number;
  title?: string;
};

export function Monogram({ className, weight = 10, title }: MonogramProps) {
  return (
    <svg
      viewBox="-200 -200 400 400"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {TURNS.map((turn) => (
        <g key={turn} transform={`rotate(${turn})`}>
          <path data-mark="arc" d={ARM.arc} pathLength={1} />
          <path data-mark="bar" d={ARM.bar} pathLength={1} />
          <path data-mark="fill" d={ARM.wedge} fill="currentColor" stroke="none" />
          <circle
            data-mark="fill"
            cx="-7.5"
            cy="-99"
            r={Math.max(4.8, weight * 0.72)}
            fill="currentColor"
            stroke="none"
          />
        </g>
      ))}
    </svg>
  );
}
