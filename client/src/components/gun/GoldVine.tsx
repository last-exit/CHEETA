import { useId } from "react";

/**
 * A gilt vine, as painted up the margin of an album page: a stem winding
 * upward, spiral tendrils, almond leaves and small rosettes, all in gold.
 * Drawn once from a fixed recipe, so it is the same on every visit.
 */
const W = 140;
const H = 1000;

function build(seed: number) {
  const stemX = (y: number) => W / 2 + 30 * Math.sin((y / H) * Math.PI * 5 + seed);
  // The stem: a smooth path through samples.
  let stem = `M${stemX(H).toFixed(1)} ${H}`;
  for (let y = H - 20; y >= 0; y -= 20) stem += `L${stemX(y).toFixed(1)} ${y}`;

  const tendrils: string[] = [];
  const leaves: string[] = [];
  const buds: Array<[number, number, number]> = [];
  for (let i = 0; i < 9; i++) {
    const y = H - 60 - i * 108;
    const x = stemX(y);
    const side = i % 2 ? 1 : -1;
    // A spiral tendril, unrolling away from the stem.
    let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
    const turns = 1.35;
    for (let t = 0; t <= 1.0001; t += 0.04) {
      const a = side > 0 ? -Math.PI / 2 + t * turns * 2 * Math.PI : -Math.PI / 2 - t * turns * 2 * Math.PI;
      const r = 26 * (1 - t) + 4;
      const cx = x + side * 30;
      const cy = y - 18;
      d += `L${(cx + r * Math.cos(a) * -side).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
    }
    tendrils.push(d);
    // Two leaves on the other side, pointing up and out.
    for (const [len, tilt] of [
      [34, 0.9],
      [24, 0.35],
    ] as const) {
      const ax = Math.cos(-Math.PI / 2 - side * tilt);
      const ay = Math.sin(-Math.PI / 2 - side * tilt);
      const bx = x + ax * len;
      const by = y + 20 + ay * len;
      const px = -ay * len * 0.32;
      const py = ax * len * 0.32;
      const mx = (x + bx) / 2;
      const my = (y + 20 + by) / 2;
      leaves.push(
        `M${x.toFixed(1)} ${(y + 20).toFixed(1)}Q${(mx + px).toFixed(1)} ${(my + py).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}Q${(mx - px).toFixed(1)} ${(my - py).toFixed(1)} ${x.toFixed(1)} ${(y + 20).toFixed(1)}Z`
      );
    }
    buds.push([x + side * 30 + side * -4, y - 18, i % 3 === 0 ? 7 : 5]);
  }
  return { stem, tendrils, leaves, buds };
}

export default function GoldVine({ seed = 0, className = "" }: { seed?: number; className?: string }) {
  const id = `vine-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const { stem, tendrils, leaves, buds } = build(seed);
  return (
    <svg
      className={`gold-vine ${className}`.trim()}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" style={{ stopColor: "var(--album-gold-deep)" }} />
          <stop offset="0.45" style={{ stopColor: "var(--album-gold)" }} />
          <stop offset="0.6" style={{ stopColor: "color-mix(in srgb, var(--album-paper) 35%, var(--album-gold))" }} />
          <stop offset="1" style={{ stopColor: "var(--album-gold-deep)" }} />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeLinecap="round" strokeLinejoin="round">
        <path d={stem} strokeWidth={3.2} />
        {tendrils.map((d, i) => (
          <path key={i} d={d} strokeWidth={1.6} />
        ))}
      </g>
      <g fill={`url(#${id})`}>
        {leaves.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g>
        {buds.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            {Array.from({ length: 6 }, (_, k) => (
              <circle
                key={k}
                cx={(r * 0.9 * Math.cos((k * Math.PI) / 3)).toFixed(2)}
                cy={(r * 0.9 * Math.sin((k * Math.PI) / 3)).toFixed(2)}
                r={r * 0.55}
                fill={`url(#${id})`}
              />
            ))}
            <circle r={r * 0.45} style={{ fill: "var(--album-maroon)" }} />
          </g>
        ))}
      </g>
    </svg>
  );
}
