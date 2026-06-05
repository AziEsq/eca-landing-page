// Four small abstract motifs for the Selected Work section. Each is purely
// decorative — no real data — and visually distinct enough to make the
// four cards feel individuated rather than uniform.
//
// Inner shapes carry .motif-pop / .motif-pop-bar + a .motif-pop-d{N} delay
// class so they lift on parent `.group` hover. CSS lives in globals.css.

type Props = { className?: string };

const STROKE = "var(--ink-soft)";
const FILL = "var(--emerald)";
const FILL_SOFT = "color-mix(in oklab, var(--emerald) 30%, var(--cream))";

/** 01 · Election infrastructure — precinct shapes */
export function PrecinctMotif({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Precinct shapes motif"
    >
      <g stroke={STROKE} strokeWidth="1" fill="none">
        <path
          d="M20 30 L55 18 L80 35 L70 65 L40 70 Z"
          fill={FILL_SOFT}
          className="motif-pop motif-pop-d1"
        />
        <path
          d="M55 18 L95 25 L100 55 L80 35 Z"
          fill={FILL}
          opacity="0.55"
          className="motif-pop motif-pop-d2"
        />
        <path
          d="M70 65 L100 55 L105 90 L75 100 Z"
          fill={FILL_SOFT}
          className="motif-pop motif-pop-d3"
        />
        <path d="M40 70 L70 65 L75 100 L35 105 Z" fill="none" />
        <path
          d="M20 30 L40 70 L35 105 L15 95 L10 55 Z"
          fill={FILL}
          opacity="0.25"
          className="motif-pop motif-pop-d4"
        />
      </g>
    </svg>
  );
}

/** 02 · Campaign finance — abstract bar chart */
export function BarsMotif({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Bar chart motif"
    >
      <g>
        <rect
          x="14"
          y="80"
          width="14"
          height="26"
          fill={FILL_SOFT}
          className="motif-pop-bar motif-pop-d1"
        />
        <rect
          x="34"
          y="58"
          width="14"
          height="48"
          fill={FILL}
          opacity="0.55"
          className="motif-pop-bar motif-pop-d2"
        />
        <rect
          x="54"
          y="40"
          width="14"
          height="66"
          fill={FILL}
          className="motif-pop-bar motif-pop-d3"
        />
        <rect
          x="74"
          y="64"
          width="14"
          height="42"
          fill={FILL_SOFT}
          className="motif-pop-bar motif-pop-d4"
        />
        <rect
          x="94"
          y="50"
          width="14"
          height="56"
          fill={FILL}
          opacity="0.7"
          className="motif-pop-bar motif-pop-d5"
        />
        <line x1="10" y1="106" x2="114" y2="106" stroke={STROKE} strokeWidth="1" />
      </g>
    </svg>
  );
}

/** 03 · Voter education — grid cells */
export function GridMotif({ className }: Props) {
  const cells: { x: number; y: number; on: boolean; popDelay: number }[] = [];
  const pattern = [
    [1, 0, 1, 0, 1],
    [0, 1, 1, 1, 0],
    [1, 1, 0, 1, 1],
    [0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1],
  ];
  let onIndex = 0;
  pattern.forEach((row, ri) =>
    row.forEach((v, ci) => {
      const isOn = v === 1;
      cells.push({
        x: 12 + ci * 20,
        y: 12 + ri * 20,
        on: isOn,
        popDelay: isOn ? (onIndex++ % 5) + 1 : 0,
      });
    })
  );
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Grid cells motif"
    >
      <g>
        {cells.map((c, i) => (
          <rect
            key={i}
            x={c.x}
            y={c.y}
            width="16"
            height="16"
            fill={c.on ? FILL : FILL_SOFT}
            opacity={c.on ? 0.85 : 0.5}
            className={c.on ? `motif-pop motif-pop-d${c.popDelay}` : undefined}
          />
        ))}
      </g>
    </svg>
  );
}

/** 04 · Automation — flow arrows */
export function FlowMotif({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Flow arrow motif"
    >
      <g stroke={STROKE} strokeWidth="1.25" fill="none">
        <circle
          cx="22"
          cy="30"
          r="8"
          fill={FILL_SOFT}
          className="motif-pop motif-pop-d1"
        />
        <circle
          cx="60"
          cy="60"
          r="10"
          fill={FILL}
          opacity="0.8"
          className="motif-pop motif-pop-d2"
        />
        <circle
          cx="98"
          cy="90"
          r="8"
          fill={FILL_SOFT}
          className="motif-pop motif-pop-d3"
        />
        <path d="M30 36 L52 56" markerEnd="url(#arrow)" />
        <path d="M68 66 L90 86" markerEnd="url(#arrow)" />
        <path d="M22 38 L22 92" strokeDasharray="2 4" opacity="0.5" />
      </g>
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 0 L10 5 L0 10 Z" fill={STROKE} />
        </marker>
      </defs>
    </svg>
  );
}
