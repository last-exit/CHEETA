import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { riseLines, useGunMotion } from "./gunMotion";
import "./GunLenses.css";

/**
 * Maharajah turning once through all four of its sides, made in Google Flow
 * (Veo 3.1, extended with Omni 1.2 Flash) from the launch study's views of
 * its rifle temples. Kept as 87 stills on a white ground, front to back;
 * the other half of the turn is the same stills mirrored, for the frame is
 * the same on both sides. Scroll turns it either way without a stutter.
 */
const FILM = {
  count: 87,
  width: 1280,
  height: 720,
  folder: (wide: boolean) => `/gun/frame-film/${wide ? 1280 : 640}`,
  /** The still at each side: front, right rifle, back, left rifle, front. */
  sides: [0, 30, 86, 142, 172],
  /** The frame stands left of the middle at the back; mirrored, these shares of
   *  the width keep it there, then bring it to rest where it began. */
  drift: [-0.0844, 0.034],
};
const last = FILM.count - 1;
const still = (folder: string, i: number) => `${folder}/${String(i).padStart(3, "0")}.webp`;

/** The words, and the stretch of the turn where each is said. */
const LINES = [
  { at: [0.17, 0.36], words: "Each temple is a rifle, from the barrels at the hinge to the carved stock." },
  { at: [0.42, 0.6], words: "The engraving runs the whole way round each rim." },
  { at: [0.67, 1], words: "Two barrels. Two octagons." },
] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

/**
 * Which still to show: each quarter of the scroll turns the frame from one
 * side to the next, easing as it reaches each side, so every side is seen
 * square on without the turn ever stopping.
 */
function frameAt(s: number) {
  const q = clamp(s) * 4;
  const i = Math.min(3, Math.floor(q));
  const t = smooth(q - i);
  return FILM.sides[i] + (FILM.sides[i + 1] - FILM.sides[i]) * t;
}

/**
 * Scene 2, the frame. Maharajah turned once on the album page by the scroll:
 * front on, its right rifle, its back, its left rifle, and front on again.
 */
export default function GunLenses() {
  const root = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  // The opening line rises as the room comes into view.
  useGunMotion(root, (motion, el) => riseLines(motion, el.querySelector(".gun-lenses-head"), { start: "top 88%" }), [reduced]);

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const stage = el.querySelector<HTMLElement>(".gun-lenses-stage")!;
    const canvas = el.querySelector<HTMLCanvasElement>(".gun-lenses-film")!;
    const head = el.querySelector<HTMLElement>(".gun-lenses-head")!;
    const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-line]")).map(line => ({
      line,
      rise: line.querySelector<HTMLElement>(".gun-lenses-rise")!,
      at: LINES[Number(line.dataset.line)].at,
    }));
    const pen = canvas.getContext("2d")!;
    let W = 0;
    let H = 0;
    let phone = false;
    let progress = 0;

    // The stills, sent for as the room approaches: the four sides first, then
    // halving the gaps, so any point of the turn soon has a still near it.
    const frames: (HTMLImageElement | null)[] = new Array(FILM.count).fill(null);
    let folder = "";
    const order = (() => {
      const seen = new Set<number>();
      const out: number[] = [];
      const add = (i: number) => !seen.has(i) && (seen.add(i), out.push(i));
      [0, 30, last].forEach(add);
      for (let step = FILM.count; step > 1; step = Math.ceil(step / 2))
        for (let i = 0; i < FILM.count; i += Math.ceil(step / 2)) add(i);
      for (let i = 0; i < FILM.count; i++) add(i);
      return out;
    })();
    let loading = false;
    let generation = 0;
    const load = () => {
      if (loading) return;
      loading = true;
      const run = ++generation;
      let next = 0;
      const pump = () => {
        if (run !== generation) return;
        const i = order[next++];
        if (i === undefined) return;
        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          if (run !== generation) return;
          frames[i] = image;
          render(progress);
          pump();
        };
        image.onerror = pump;
        image.src = still(folder, i);
      };
      for (let k = 0; k < 6; k++) pump();
    };
    const nearest = (i: number) => {
      for (let d = 0; d < FILM.count; d++) {
        if (frames[i - d]) return frames[i - d];
        if (frames[i + d]) return frames[i + d];
      }
      return null;
    };

    const size = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      phone = W < 768;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      pen.setTransform(dpr, 0, 0, dpr, 0, 0);
      pen.imageSmoothingQuality = "high";
      const wanted = FILM.folder(!phone);
      if (wanted !== folder) {
        folder = wanted;
        frames.fill(null);
        if (loading) {
          loading = false;
          load();
        }
      }
    };

    /** The one driver: scroll progress → the turn and the words. */
    const render = (p: number) => {
      progress = p;
      const f = Math.round(frameAt(p));
      const mirrored = f > last;
      const image = nearest(mirrored ? 2 * last - f : f);
      pen.clearRect(0, 0, W, H);
      if (image) {
        // The film across the page, the frame at its middle, the words clear below.
        const w = phone ? W * 1.08 : Math.min(W * 0.94, (H * 0.92 * FILM.width) / FILM.height);
        const h = (w * FILM.height) / FILM.width;
        const y = H * (phone ? 0.44 : 0.47) - h / 2;
        if (mirrored) {
          const t = smooth((f - last) / last);
          const drift = FILM.drift[0] + (FILM.drift[1] - FILM.drift[0]) * t;
          pen.save();
          pen.translate((W + w) / 2 + drift * w, 0);
          pen.scale(-1, 1);
          pen.drawImage(image, 0, y, w, h);
          pen.restore();
        } else pen.drawImage(image, (W - w) / 2, y, w, h);
      }
      head.style.opacity = String(1 - smooth(clamp((p - 0.04) / 0.08)));
      for (const { line, rise, at } of lines) {
        const enter = smooth(clamp((p - at[0]) / 0.05));
        const exit = at[1] >= 1 ? 0 : smooth(clamp((p - at[1]) / 0.05));
        line.style.opacity = String(enter * (1 - exit));
        rise.style.transform = `translate3d(0, ${(1 - enter) * 118 - exit * 50}%, 0)`;
      }
    };

    el.dataset.live = "";
    size();
    render(0);
    const near = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: "100% 0px" });
    near.observe(el);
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
        onRefresh: self => {
          size();
          render(self.progress);
        },
      });
      kill = () => trigger.kill();
    });
    return () => {
      cancelled = true;
      generation++;
      kill();
      near.disconnect();
      delete el.dataset.live;
    };
  }, [reduced]);

  return (
    <section ref={root} className="gun-lenses" data-chrome="paper" data-scroll="pin" aria-labelledby="gun-lenses-title">
      <div className="gun-lenses-stage">
        <h2 id="gun-lenses-title" className="gun-lenses-head">
          Maharajah, front on.
        </h2>
        {/* The turn, printed into the paper: its white ground drops away. */}
        <div className="gun-lenses-picture" data-product>
          <canvas className="gun-lenses-film" aria-hidden="true" />
          {/* Before the script, and for a page that keeps still: the four sides as stills. */}
          <div className="gun-lenses-sides">
            {[0, 30, last, 30].map((i, k) => (
              <img
                key={k}
                style={k === 3 ? { scale: "-1 1" } : undefined}
                src={still(FILM.folder(true), i)}
                width={FILM.width}
                height={FILM.height}
                alt={
                  [
                    "Maharajah front on: two engraved gold octagons with red lenses",
                    "The right side: the temple is a whole rifle, barrels at the hinge, an engraved lock and trigger guard, a carved wooden stock",
                    "From behind: the backs of the octagonal rims and the two rifle stocks",
                    "The left side: the other temple, the same rifle",
                  ][k]
                }
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </div>
        {LINES.map((line, i) => (
          <p key={i} className="gun-lenses-line" data-line={i} data-last={i === LINES.length - 1 || undefined} style={reduced ? undefined : { opacity: 0 }}>
            <span className="gun-lenses-mask">
              <span className="gun-lenses-rise">{line.words}</span>
            </span>
          </p>
        ))}
      </div>
    </section>
  );
}
