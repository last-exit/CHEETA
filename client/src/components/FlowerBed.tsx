import { responsiveImage } from "@/lib/responsiveImage";

/**
 * A border of painted flowers growing up from a lace edge: a cluster at each
 * side, of mixed heights, overlapping as they do in the margins of a Mughal
 * album. `place="above"` plants it on the paper just above an element;
 * `place="inside"` plants it along an element's own bottom edge.
 */
type Sprig = { flower: string; scale: number; flip?: boolean; small?: boolean };

/** Three plantings of the same five flowers, so no two pages share a bed. */
const BEDS: Record<"a" | "b" | "c", { left: Sprig[]; right: Sprig[] }> = {
  a: {
    left: [
      { flower: "hyacinth", scale: 0.66 },
      { flower: "rose", scale: 1.08 },
      { flower: "anemone", scale: 0.72, small: true },
    ],
    right: [
      { flower: "tulip", scale: 0.86, small: true },
      { flower: "iris", scale: 1 },
      { flower: "hyacinth", scale: 0.58, flip: true },
    ],
  },
  b: {
    left: [
      { flower: "iris", scale: 0.98, flip: true },
      { flower: "tulip", scale: 0.78 },
      { flower: "anemone", scale: 0.6, small: true },
    ],
    right: [
      { flower: "hyacinth", scale: 0.62, small: true },
      { flower: "rose", scale: 1.02, flip: true },
      { flower: "tulip", scale: 0.7, flip: true },
    ],
  },
  c: {
    left: [
      { flower: "tulip", scale: 0.88 },
      { flower: "hyacinth", scale: 0.68, flip: true, small: true },
      { flower: "rose", scale: 0.84 },
    ],
    right: [
      { flower: "anemone", scale: 0.7, flip: true },
      { flower: "iris", scale: 0.92, small: true },
      { flower: "hyacinth", scale: 0.6 },
    ],
  },
};

/** Each plant's true size, so the bed holds its shape before the images arrive. */
const SIZE: Record<string, [number, number]> = {
  anemone: [296, 626],
  hyacinth: [308, 649],
  iris: [444, 630],
  rose: [658, 649],
  tulip: [471, 649],
};

function Cluster({ sprigs, side }: { sprigs: Sprig[]; side: "left" | "right" }) {
  return (
    <span className={`flower-bed-cluster flower-bed-${side}`}>
      {sprigs.map(({ flower, scale, flip, small }, i) => (
        <img
          key={`${flower}-${i}`}
          {...responsiveImage(`/mughal/flower-${flower}.webp`, "(max-width: 767px) 80px, 170px")}
          width={SIZE[flower][0]}
          height={SIZE[flower][1]}
          alt=""
          loading="lazy"
          decoding="async"
          data-small={small || undefined}
          style={{
            // Both sides are set outright, so no browser can stretch a plant
            // to fill the row.
            height: `calc(var(--bed) * ${scale} * 1.5)`,
            width: `calc(var(--bed) * ${((scale * 1.5 * SIZE[flower][0]) / SIZE[flower][1]).toFixed(4)})`,
            transform: flip ? "scaleX(-1)" : undefined,
          }}
        />
      ))}
    </span>
  );
}

export default function FlowerBed({
  place,
  planting = "a",
  className = "",
}: {
  place: "above" | "inside";
  /** Which of the three plantings to use. */
  planting?: "a" | "b" | "c";
  className?: string;
}) {
  const bed = BEDS[planting];
  return (
    <span className={`flower-bed flower-bed-${place} ${className}`.trim()} aria-hidden="true">
      <Cluster sprigs={bed.left} side="left" />
      <Cluster sprigs={bed.right} side="right" />
    </span>
  );
}
