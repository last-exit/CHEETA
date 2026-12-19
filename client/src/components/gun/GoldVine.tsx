import { useId } from "react";

/**
 * A gilt vine, as painted up the margin of an album page: a stem winding
 * upward, spiral tendrils, almond leaves and small rosettes, all in gold.
 * Drawn once from a fixed recipe, so it is the same on every visit.
 */
const W = 140;
const H = 1000;

/** A fixed random walk, so the vine is the same on every visit. */
function random(seed: number) {
  let s = Math.floor(seed * 9973) >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function build(seed: number) {
  const r = random(seed + 1);
  // The stem wanders as a brush does: its sway and its pace change as it climbs.
  const knots = Array.from({ length: 12 }, () => (r() - 0.5) * 2);
  const sway = (y: number) => {
    const t = (1 - y / H) * (knots.length - 1);
    const i = Math.floor(t);
    const f = t - i;
    const a = knots[i] ?? 0;
    const b = knots[i + 1] ?? a;
    return a + (b - a) * (f * f * (3 - 2 * f));
  };
  const stemX = (y: number) => W / 2 + 24 * Math.sin((y / H) * Math.PI * 4.6 + seed) + 9 * sway(y);
  // A brush stroke: it swells and thins along its length, and tapers at the top.
  const width = (y: number) => (1 + 0.9 * Math.abs(sway(y * 1.7 % H))) * (0.45 + 0.55 * (y / H)) * 2.2;
  const left: string[] = [];
  const right: string[] = [];
  for (let y = H; y >= 0; y -= 16) {
    const x = stemX(y);
    left.push(`${(x - width(y)).toFixed(1)} ${y}`);
    right.unshift(`${(x + width(y)).toFixed(1)} ${y}`);
  }
  const stem = `M${left.join("L")}L${right.join("L")}Z`;

  const tendrils: Array<{ d: string; w: number }> = [];
  const leaves: string[] = [];
  const buds: Array<[number, number, number]> = [];
  let y = H - 50 - r() * 30;
  let i = 0;
  while (y > 40) {
    const x = stemX(y);
    const side = i % 2 ? 1 : -1;
    const reach = 22 + r() * 16;
    const turns = 1.05 + r() * 0.6;
    // Now and then the painter leaves a node bare.
    if (r() > 0.18) {
      let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
      const cx = x + side * reach;
      const cy = y - 12 - r() * 14;
      for (let t = 0; t <= 1.0001; t += 0.05) {
        const a = side > 0 ? -Math.PI / 2 + t * turns * 2 * Math.PI : -Math.PI / 2 - t * turns * 2 * Math.PI;
        const rad = (reach - 4) * Math.pow(Math.max(0, 1 - t), 1.15) + 3;
        d += `L${(cx + rad * Math.cos(a) * -side).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`;
      }
      tendrils.push({ d, w: 1.1 + r() * 0.9 });
      if (r() > 0.25) buds.push([cx - side * 4, cy, 4 + r() * 3.5]);
    }
    // Leaves on the other side, of uneven length, pointing up and out.
    const count = r() > 0.35 ? 2 : 1;
    for (let k = 0; k < count; k++) {
      const len = (k ? 18 : 28) + r() * 12;
      const tilt = (k ? 0.3 : 0.85) + (r() - 0.5) * 0.35;
      const ax = Math.cos(-Math.PI / 2 - side * tilt);
      const ay = Math.sin(-Math.PI / 2 - side * tilt);
      const base = y + 16 + r() * 8;
      const bx = x + ax * len;
      const by = base + ay * len;
      const fat = 0.26 + r() * 0.14;
      const px = -ay * len * fat;
      const py = ax * len * fat;
      const mx = (x + bx) / 2;
      const my = (base + by) / 2;
      leaves.push(
        `M${x.toFixed(1)} ${base.toFixed(1)}Q${(mx + px).toFixed(1)} ${(my + py).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}Q${(mx - px * 0.7).toFixed(1)} ${(my - py * 0.7).toFixed(1)} ${x.toFixed(1)} ${base.toFixed(1)}Z`
      );
    }
    y -= 88 + r() * 44;
    i++;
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
      <path d={stem} fill={`url(#${id})`} />
      <g fill="none" stroke={`url(#${id})`} strokeLinecap="round" strokeLinejoin="round">
        {tendrils.map((t, i) => (
          <path key={i} d={t.d} strokeWidth={t.w} />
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
            {Array.from({ length: r < 5.5 ? 5 : 6 }, (_, k) => (
              <circle
                key={k}
                cx={(r * 0.9 * Math.cos((k * 2 * Math.PI) / (r < 5.5 ? 5 : 6))).toFixed(2)}
                cy={(r * 0.9 * Math.sin((k * 2 * Math.PI) / (r < 5.5 ? 5 : 6))).toFixed(2)}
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
