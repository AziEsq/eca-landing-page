// A geometric, abstract precinct-style vignette for the Services section.
// Pure visual — no real data, no labels. Hex grid in three emerald shades.

type Props = {
  className?: string;
};

// Pre-computed hex grid (flat-top hexagons), shaded into three buckets so
// the eye reads a "map" rather than a uniform pattern.
const HEX_R = 22; // hex radius
const HEX_W = HEX_R * Math.sqrt(3); // horizontal spacing
const HEX_H = HEX_R * 1.5; // vertical spacing (overlapping rows)

type Cell = { cx: number; cy: number; shade: 0 | 1 | 2 };

function buildCells(): Cell[] {
  const cells: Cell[] = [];
  const rows = 8;
  const cols = 7;
  // Deterministic shade pattern — picked by hand so it reads as a region,
  // not noise. 0 = lightest, 2 = darkest emerald.
  const pattern: (0 | 1 | 2)[][] = [
    [0, 0, 1, 1, 0, 0, 0],
    [0, 1, 2, 2, 1, 0, 0],
    [1, 2, 2, 1, 1, 1, 0],
    [1, 2, 1, 1, 2, 1, 1],
    [0, 1, 1, 2, 2, 1, 0],
    [0, 1, 2, 2, 1, 1, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const offsetX = row % 2 === 1 ? HEX_W / 2 : 0;
      cells.push({
        cx: col * HEX_W + offsetX + HEX_W / 2,
        cy: row * HEX_H + HEX_R,
        shade: pattern[row][col],
      });
    }
  }
  return cells;
}

function hexPath(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i + Math.PI / 6; // pointy-top hex
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

const SHADE_FILL = [
  "var(--cream-deep)",
  "color-mix(in oklab, var(--emerald) 35%, var(--cream))",
  "var(--emerald)",
];

export function PrecinctVignette({ className }: Props) {
  const cells = buildCells();
  return (
    <svg
      viewBox="0 0 280 320"
      className={className}
      role="img"
      aria-label="Abstract precinct-style map vignette"
    >
      <g stroke="var(--cream)" strokeWidth="1.5">
        {cells.map((c, i) => (
          <path
            key={i}
            d={hexPath(c.cx, c.cy, HEX_R - 1)}
            fill={SHADE_FILL[c.shade]}
            className="hex-cell"
          />
        ))}
      </g>
    </svg>
  );
}
