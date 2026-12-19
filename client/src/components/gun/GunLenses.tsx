import { useEffect, useId, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { GUN_LENSES } from "@/lib/gunJourney";
import "./GunLenses.css";

/** Maharajah photographed front on, cut out (1983 x 793). */
const FRAME = { src: "/campaigns/gun/folio/maharajah-front-v2.webp", width: 1983, height: 793 };
/** The glass, lifted from the photograph's own pixels: everything ruby inside the rims. */
const GLASS_MASK = "/campaigns/gun/folio/maharajah-front-v2-glass.png";
/** The two small barrels at the right temple, where the camera closes in. */
const BARRELS = { x: 1834, y: 361 };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

/** Which study shows, and how strongly, at each point of the scroll. */
function studyAt(p: number) {
  // ruby, then smoke, then amber, then back to ruby for the close-up
  const smoke = ease(clamp((p - 0.26) / 0.08)) * (1 - ease(clamp((p - 0.5) / 0.08)));
  const amber = ease(clamp((p - 0.5) / 0.08)) * (1 - ease(clamp((p - 0.72) / 0.07)));
  const ruby = 1 - smoke - amber;
  return { ruby, smoke, amber };
}

/**
 * Scene 2, the lenses. Maharajah itself, large on the ivory page, light
 * falling through its glass onto the paper. Scrolling changes the glass from
 * ruby to smoke to amber, then closes in on the two barrels at the temple.
 */
export default function GunLenses() {
  const root = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const clip = `lens-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const [current, setCurrent] = useState<"ruby" | "smoke" | "amber">("ruby");

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const plate = el.querySelector<HTMLElement>(".gun-lenses-plate")!;
    const studies = el.querySelector<HTMLElement>(".gun-lenses-studies")!;
    const line = el.querySelector<HTMLElement>(".gun-lenses-line")!;
    const head = el.querySelector<HTMLElement>(".gun-lenses-head")!;
    const tints = Array.from(el.querySelectorAll<SVGElement>("[data-tint]"));
    const lights = Array.from(el.querySelectorAll<HTMLElement>("[data-light]"));
    let shown = "ruby";

    /** The one driver: scroll progress → the glass, the light, the words, the close-up. */
    const render = (p: number) => {
      const s = studyAt(p);
      for (const t of tints) t.style.opacity = String(s[t.dataset.tint as keyof typeof s]);
      for (const l of lights) l.style.opacity = String(s[l.dataset.light as keyof typeof s]);
      const name = s.amber > 0.5 ? "amber" : s.smoke > 0.5 ? "smoke" : "ruby";
      if (name !== shown) {
        shown = name;
        setCurrent(name);
      }
      // The close-up: the camera moves in on the barrels at the right temple.
      const z = ease(clamp((p - 0.78) / 0.2));
      const box = plate.getBoundingClientRect();
      const phone = window.innerWidth < 768;
      const scale = 1 + z * (phone ? 1.1 : 0.45);
      const bx = (BARRELS.x / FRAME.width) * box.width;
      const by = (BARRELS.y / FRAME.height) * box.height;
      const left = plate.offsetLeft;
      const top = plate.offsetTop;
      const targetX = window.innerWidth * (phone ? 0.62 : 0.74);
      const targetY = window.innerHeight * (phone ? 0.42 : 0.44);
      const dx = (targetX - (left + bx)) * z;
      const dy = (targetY - (top + by)) * z;
      plate.style.transformOrigin = `${(BARRELS.x / FRAME.width) * 100}% ${(BARRELS.y / FRAME.height) * 100}%`;
      plate.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
      const quiet = 1 - ease(clamp((p - 0.74) / 0.08));
      studies.style.opacity = String(quiet);
      head.style.opacity = String(quiet);
      for (const l of lights) l.style.opacity = String(Number(l.style.opacity) * quiet);
      const words = ease(clamp((p - 0.88) / 0.1));
      line.style.opacity = String(words);
      line.style.transform = `translate3d(0, ${(1 - words) * 14}px, 0)`;
    };
    render(0);
    let kill = () => {};
    let cancelled = false;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: self => render(self.progress),
        onRefresh: self => render(self.progress),
      });
      kill = () => trigger.kill();
    });
    return () => {
      cancelled = true;
      kill();
    };
  }, [reduced]);

  return (
    <section ref={root} className="gun-lenses" data-chrome="paper" data-scroll="pin" aria-labelledby="gun-lenses-title">
      <div className="gun-lenses-stage">
        <h2 id="gun-lenses-title" className="gun-lenses-head">
          The same octagons, in ruby, smoke and amber.
        </h2>
        <div className="gun-lenses-plate" data-product>
          {/* Light through the glass, falling on the paper below. */}
          {GUN_LENSES.map(study => (
            <span key={study.id} className="gun-lenses-light" data-light={study.id} aria-hidden="true" style={{ opacity: study.id === "ruby" ? 1 : 0 }}>
              <span />
              <span />
            </span>
          ))}
          <span className="gun-lenses-shadow" aria-hidden="true" />
          <img
            className="gun-lenses-frame"
            src={FRAME.src}
            width={FRAME.width}
            height={FRAME.height}
            alt="Maharajah seen front on: an octagonal gold frame with engraved rims and ruby lenses, two red stones and two small gold barrels at each hinge"
            loading="lazy"
            decoding="async"
          />
          {/* The other lens studies: the same glass, tinted, cross-faded over the ruby. */}
          <svg className="gun-lenses-glass" viewBox={`0 0 ${FRAME.width} ${FRAME.height}`} aria-hidden="true" focusable="false">
            <defs>
              <mask id={clip} maskUnits="userSpaceOnUse" x="0" y="0" width={FRAME.width} height={FRAME.height} style={{ maskType: "alpha" }}>
                <image href={GLASS_MASK} width={FRAME.width} height={FRAME.height} />
              </mask>
            </defs>
            {GUN_LENSES.filter(study => study.filter !== "none").map(study => (
              <g key={study.id} data-tint={study.id} style={{ opacity: 0, filter: study.filter }}>
                <image href={FRAME.src} width={FRAME.width} height={FRAME.height} mask={`url(#${clip})`} />
              </g>
            ))}
          </svg>
        </div>
        <div className="gun-lenses-studies" aria-live="polite">
          <p className="gun-lenses-name">{GUN_LENSES.find(study => study.id === current)?.label}</p>
          <ul aria-label="Lens studies">
            {GUN_LENSES.map(study => (
              <li key={study.id} data-current={study.id === current || undefined}>
                <span className="gun-lenses-swatch" data-lens={study.id} aria-hidden="true" />
                {study.label}
              </li>
            ))}
          </ul>
        </div>
        <p className="gun-lenses-line" style={reduced ? undefined : { opacity: 0 }}>
          Two barrels. Two octagons.
        </p>
      </div>
    </section>
  );
}
