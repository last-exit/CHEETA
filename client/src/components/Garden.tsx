import { useRef, type CSSProperties } from "react";
import { useGunMotion } from "@/components/gun/gunMotion";
import "./Garden.css";

/**
 * Real Mughal flowers and birds on the paper, each lifted whole from an album
 * page (docs/art-credits.md). Nothing here is drawn for the site.
 */
const SIZE = {
  marigold: [500, 1139],
  anemone: [279, 279],
  daisy: [281, 370],
  lily: [358, 415],
  "lily-scarlet": [356, 416],
  "lily-yellow": [329, 363],
  mallow: [274, 357],
  tulip: [285, 432],
  pheasants: [256, 188],
  quails: [199, 229],
  wagtails: [241, 220],
} as const;

export type Plant = {
  name: keyof typeof SIZE;
  /** Height, in the garden's own unit (--bloom). */
  h: number;
  /** Where it stands, in percent from the left, measured to its middle. */
  x: number;
  /** How far above the ground line, in the same unit as h. */
  y?: number;
  flip?: boolean;
  /** Left out on a phone, where there is no room for it. */
  wide?: boolean;
  /** Where it stands on a phone, if not at x. */
  phone?: number;
};

/** A row of plants standing on one ground line. They come up from the root. */
export default function Garden({ plants, className = "", still }: {
  plants: Plant[];
  className?: string;
  /** The page moves these plants itself. */
  still?: boolean;
}) {
  const root = useRef<HTMLSpanElement>(null);
  useGunMotion(root, ({ gsap }, el) => {
    if (still) return;
    gsap.fromTo(
      el.children,
      { clipPath: "inset(100% -10% 0% -10%)" },
      {
        clipPath: "inset(0% -10% 0% -10%)",
        duration: 1.4,
        ease: "power3.out",
        stagger: { each: 0.07, from: "center" },
        clearProps: "clipPath",
        scrollTrigger: { trigger: el, start: "top bottom+=120", once: true },
      }
    );
  });
  return (
    <span ref={root} className={`garden ${className}`.trim()} aria-hidden="true">
      {plants.map(({ name, h, x, y = 0, flip, wide, phone = x }, i) => (
        <img
          key={i}
          src={`/mughal/album/${name}.webp`}
          width={SIZE[name][0]}
          height={SIZE[name][1]}
          alt=""
          loading="lazy"
          decoding="async"
          data-wide={wide || undefined}
          data-flip={flip || undefined}
          style={{ "--h": h, "--x": `${x}%`, "--phone": `${phone}%`, "--y": y } as CSSProperties}
        />
      ))}
    </span>
  );
}

/** The flowering vine from the border of a Shah Jahan album page, growing in from one edge. */
export function Vine({ side, className = "" }: { side: "left" | "right"; className?: string }) {
  return <span className={`vine ${className}`.trim()} data-side={side} aria-hidden="true" />;
}
