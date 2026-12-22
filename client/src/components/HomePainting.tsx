import { useRef, type ReactNode } from "react";
import { useGunMotion } from "@/components/gun/gunMotion";
import "./HomePainting.css";

const PAINTINGS = {
  hunt: { width: 2185, height: 1420 },
  palace: { width: 2250, height: 1540 },
  terrace: { width: 2230, height: 1616 },
};

/**
 * One real painting, edge to edge, with one small night card resting on it.
 * The painting drifts a little inside its frame; the card never moves.
 */
export default function HomePainting({
  name,
  alt,
  labelledBy,
  children,
}: {
  name: keyof typeof PAINTINGS;
  alt: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  useGunMotion(root, ({ gsap }, el) => {
    gsap.fromTo(
      el.querySelector(":scope > picture img"),
      { yPercent: -6 },
      { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
    );
  });
  const file = `/home/paintings/${name}`;
  return (
    <section ref={root} className="painting" data-painting={name} data-home-dark="true" aria-labelledby={labelledBy}>
      <picture>
        <source media="(max-aspect-ratio: 9/10)" srcSet={`${file}-tall.webp`} />
        <img src={`${file}.webp`} {...PAINTINGS[name]} alt={alt} loading="lazy" decoding="async" />
      </picture>
      <div className="painting-card">{children}</div>
    </section>
  );
}
