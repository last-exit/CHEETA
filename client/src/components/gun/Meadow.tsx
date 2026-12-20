import { responsiveImage } from "@/lib/responsiveImage";

/**
 * A strip of meadow, as along the foot of an album margin: gilt grass in
 * tufts and the painted flowers cut from the Davis Album border (CC0). Laid
 * out from a fixed seed, so it is the same on every visit.
 */
const FLOWERS = {
  anemone: [296, 626],
  hyacinth: [308, 649],
  iris: [444, 630],
  rose: [658, 649],
  tulip: [471, 649],
} as const;
type Flower = keyof typeof FLOWERS;

function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** A tuft of grass blades, drawn in gilt. */
function Tuft({ seed }: { seed: number }) {
  const r = random(seed);
  const count = 7 + Math.floor(r() * 4);
  const blades = Array.from({ length: count }, (_, i) => {
    const base = 30 + (i - count / 2) * 3.2 + (r() - 0.5) * 3;
    const h = 42 + r() * 36;
    const lean = (r() - 0.5) * 34 + (i - count / 2) * 2.4;
    const w = 1.6 + r() * 1.2;
    const tipX = base + lean;
    const tipY = 80 - h;
    const cx = base + lean * 0.25;
    const cy = 80 - h * 0.55;
    return {
      d: `M${(base - w).toFixed(1)} 80Q${(cx - w * 0.6).toFixed(1)} ${cy.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}Q${(cx + w * 0.6).toFixed(1)} ${cy.toFixed(1)} ${(base + w).toFixed(1)} 80Z`,
      light: r() > 0.62,
    };
  });
  return (
    <svg className="meadow-tuft" viewBox="0 0 60 80" aria-hidden="true" focusable="false">
      {blades.map((b, i) => (
        <path key={i} d={b.d} data-light={b.light || undefined} />
      ))}
    </svg>
  );
}

export type MeadowItem =
  | { kind: "grass"; x: number; scale: number; seed: number }
  | { kind: "flower"; x: number; scale: number; flower: Flower; flip: boolean };

/** Items across a strip: x in percent of its width, scale of its height. */
export function meadowItems(seed: number, grass: number, flowers: number, flowerScale = 1): MeadowItem[] {
  const r = random(seed);
  const names = Object.keys(FLOWERS) as Flower[];
  const items: MeadowItem[] = [];
  for (let i = 0; i < grass; i++)
    items.push({ kind: "grass", x: ((i + r() * 0.8) / grass) * 100, scale: 0.45 + r() * 0.5, seed: Math.floor(r() * 1e9) });
  for (let i = 0; i < flowers; i++)
    items.push({
      kind: "flower",
      x: ((i + 0.2 + r() * 0.6) / flowers) * 100,
      scale: (0.6 + r() * 0.4) * flowerScale,
      flower: names[Math.floor(r() * names.length)],
      flip: r() > 0.5,
    });
  // Back to front: smaller first.
  return items.sort((a, b) => a.scale - b.scale);
}

export default function Meadow({ items, className = "" }: { items: MeadowItem[]; className?: string }) {
  return (
    <div className={`meadow ${className}`.trim()} aria-hidden="true">
      {items.map((item, i) =>
        item.kind === "grass" ? (
          <span key={i} className="meadow-item" style={{ left: `${item.x}%`, height: `calc(var(--meadow-h) * ${item.scale.toFixed(3)} * 0.55)` }}>
            <Tuft seed={item.seed} />
          </span>
        ) : (
          <span
            key={i}
            className="meadow-item"
            style={{
              left: `${item.x}%`,
              height: `calc(var(--meadow-h) * ${item.scale.toFixed(3)})`,
              aspectRatio: `${FLOWERS[item.flower][0]} / ${FLOWERS[item.flower][1]}`,
            }}
          >
            <img
              {...responsiveImage(`/mughal/flower-${item.flower}.webp`, "160px")}
              width={FLOWERS[item.flower][0]}
              height={FLOWERS[item.flower][1]}
              alt=""
              loading="lazy"
              decoding="async"
              style={item.flip ? { transform: "scaleX(-1)" } : undefined}
            />
          </span>
        )
      )}
    </div>
  );
}

/** Tall flowers grown in a gap between two pages. */
export function Gutter({ seed, className = "" }: { seed: number; className?: string }) {
  const r = random(seed);
  const tall: Flower[] = ["iris", "tulip", "hyacinth", "anemone"];
  const plants = [0, 1, 2].map(i => {
    const flower = tall[Math.floor(r() * tall.length)];
    // Kept inside the gap, clear of the museum labels on either side.
    return { flower, scale: [1, 0.72, 0.56][i] * (0.9 + r() * 0.2), x: [50, 33, 67][i] + (r() - 0.5) * 4, flip: r() > 0.5 };
  });
  return (
    <div className={`lin-gutter ${className}`.trim()} aria-hidden="true">
      {plants
        .slice()
        .reverse()
        .map((p, i) => (
          <img
            key={i}
            {...responsiveImage(`/mughal/flower-${p.flower}.webp`, "200px")}
            width={FLOWERS[p.flower][0]}
            height={FLOWERS[p.flower][1]}
            alt=""
            loading="lazy"
            decoding="async"
            style={{
              left: `${p.x}%`,
              height: `calc(var(--gutter-h) * ${p.scale.toFixed(3)})`,
              transform: `translateX(-50%)${p.flip ? " scaleX(-1)" : ""}`,
            }}
          />
        ))}
    </div>
  );
}
