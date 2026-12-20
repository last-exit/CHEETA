import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { riseLines, useGunMotion } from "./gunMotion";
import "./GunLenses.css";

/** Maharajah photographed front on, cut out (1983 x 793). */
const FRAME = { src: "/campaigns/gun/folio/maharajah-front-v2.webp", width: 1983, height: 793 };

/**
 * The stops of a slow look at the frame: a point on the photograph, how close
 * to come, where that point sits on the screen, and the line said there.
 * On a phone the point sits higher and the line goes beneath.
 */
const STOPS = [
  { at: [0.03, 0.18], point: [991, 396], zoom: 1, place: [0.5, 0.47], words: null },
  { at: [0.25, 0.46], point: [1402, 385], zoom: 1.28, place: [0.6, 0.58], words: "The engraving runs the whole way round each rim." },
  { at: [0.53, 0.7], point: [1728, 352], zoom: 1.6, place: [0.45, 0.5], words: "Two red stones are set at each hinge." },
  { at: [0.77, 1], point: [1834, 361], zoom: 1.6, place: [0.42, 0.5], words: "Two barrels. Two octagons." },
] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

/**
 * Scene 2, the frame. Maharajah itself, large on the album page; scrolling
 * comes close to its engraved rims, the stones at its hinges and the barrels
 * at its temples.
 */
export default function GunLenses() {
  const root = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  // The opening line rises as the room comes into view.
  useGunMotion(root, (motion, el) => riseLines(motion, el.querySelector(".gun-lenses-head"), { start: "top 88%" }), [reduced]);

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const plate = el.querySelector<HTMLElement>(".gun-lenses-plate")!;
    const head = el.querySelector<HTMLElement>(".gun-lenses-head")!;
    const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-stop]")).map(line => ({
      line,
      rise: line.querySelector<HTMLElement>(".gun-lenses-rise")!,
      stop: STOPS[Number(line.dataset.stop)],
    }));

    /** Where the camera is between two stops: its point, zoom and place, blended. */
    const camera = (p: number) => {
      let a: (typeof STOPS)[number] = STOPS[0];
      let b: (typeof STOPS)[number] = STOPS[0];
      let t = 0;
      for (let i = 0; i < STOPS.length; i++) {
        if (p >= STOPS[i].at[0]) {
          a = STOPS[i];
          b = STOPS[i];
          t = 0;
        }
        const next = STOPS[i + 1];
        if (next && p > STOPS[i].at[1] && p < next.at[0]) {
          a = STOPS[i];
          b = next;
          t = ease((p - STOPS[i].at[1]) / (next.at[0] - STOPS[i].at[1]));
        }
      }
      const mix = (x: number, y: number) => x + (y - x) * t;
      return {
        px: mix(a.point[0], b.point[0]),
        py: mix(a.point[1], b.point[1]),
        zoom: mix(a.zoom, b.zoom),
        sx: mix(a.place[0], b.place[0]),
        sy: mix(a.place[1], b.place[1]),
      };
    };

    /** The one driver: scroll progress → the camera on the frame and the line at each stop. */
    const render = (p: number) => {
      const phone = window.innerWidth < 768;
      const c = camera(p);
      const zoom = phone ? 1 + (c.zoom - 1) * 2.1 : c.zoom;
      const w = plate.offsetWidth;
      const h = plate.offsetHeight;
      // The point on the photograph, in the plate's own pixels.
      const x = (c.px / FRAME.width) * w;
      const y = (c.py / FRAME.height) * h;
      const sx = phone ? 0.5 : c.sx;
      const sy = phone ? Math.min(c.sy, 0.44) : c.sy;
      const tx = sx * window.innerWidth - plate.offsetLeft - x;
      const ty = sy * window.innerHeight - plate.offsetTop - y;
      plate.style.transformOrigin = `${x}px ${y}px`;
      plate.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${zoom})`;
      head.style.opacity = String(1 - ease(clamp((p - 0.2) / 0.08)));
      // Each line rises from behind its own edge as the camera arrives, and
      // lifts away as it moves on.
      for (const { line, rise, stop } of lines) {
        const enter = ease(clamp((p - stop.at[0]) / 0.05));
        const exit = stop.at[1] >= 1 ? 0 : ease(clamp((p - stop.at[1]) / 0.05));
        line.style.opacity = String(enter * (1 - exit));
        rise.style.transform = `translate3d(0, ${(1 - enter) * 118 - exit * 50}%, 0)`;
      }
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
          Two engraved gold octagons, and two barrels at each hinge.
        </h2>
        <div className="gun-lenses-plate" data-product>
          <img
            className="gun-lenses-frame"
            src={FRAME.src}
            width={FRAME.width}
            height={FRAME.height}
            alt="Maharajah seen front on: an octagonal gold frame with engraved rims, two red stones and two small gold barrels at each hinge"
            loading="lazy"
            decoding="async"
          />
        </div>
        {STOPS.map((stop, i) =>
          stop.words ? (
            <p key={i} className="gun-lenses-line" data-stop={i} data-last={i === STOPS.length - 1 || undefined} style={reduced ? undefined : { opacity: 0 }}>
              <span className="gun-lenses-mask">
                <span className="gun-lenses-rise">{stop.words}</span>
              </span>
            </p>
          ) : null
        )}
      </div>
    </section>
  );
}
