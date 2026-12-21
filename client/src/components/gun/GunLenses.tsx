import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { riseLines, useGunMotion } from "./gunMotion";
import "./GunLenses.css";

/** Maharajah photographed front on, cut out (1983 x 793). */
const FRAME = { src: "/campaigns/gun/folio/maharajah-front-v2.webp", width: 1983, height: 793 };

/**
 * A camera move made in Google Flow (Veo) from the hinge of that photograph:
 * it swings round the right temple to the two engraved barrels. Kept as 96
 * stills, so scroll can run it forward and back without a stutter. Its first
 * still shows exactly this part of the photograph, at 16:9.
 */
const FILM = {
  count: 96,
  width: 1280,
  height: 720,
  folder: (wide: boolean) => `/gun/frame-film/${wide ? 1280 : 640}`,
  opening: { x: 1834 - 0.42 * 700, y: 361 - (700 * 9) / 16 / 2, w: 700 },
};
const still = (folder: string, i: number) => `${folder}/${String(i).padStart(3, "0")}.webp`;

/**
 * Where each part of the scroll goes: a breath on the whole frame, one
 * unbroken glide across the photograph to its hinge, the film taking over
 * there, and the film's last frame held.
 */
const TIME = { glide: [0.05, 0.42], swap: [0.36, 0.42], film: [0.44, 0.94] } as const;

/** The words, and when each is said. */
const LINES = [
  { at: [0.09, 0.19], words: "The engraving runs the whole way round each rim." },
  { at: [0.34, 0.5], words: "Two red stones are set at each hinge." },
  { at: [0.8, 1], words: "Two barrels. Two octagons." },
] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * v * (v * (v * 6 - 15) + 10);
const span = (p: number, [a, b]: readonly [number, number]) => clamp((p - a) / (b - a));

/**
 * Scene 2, the frame. Maharajah itself, large on the album page. Scrolling,
 * the camera glides from the whole frame to its right hinge, then round the
 * temple to the two barrels it is named for.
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
    const plate = el.querySelector<HTMLElement>(".gun-lenses-plate")!;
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

    // The film's stills, sent for as the room approaches: first, last, then
    // halving the gaps, so any point of the scroll soon has a still near it.
    const frames: (HTMLImageElement | null)[] = new Array(FILM.count).fill(null);
    let folder = "";
    const order = (() => {
      const seen = new Set<number>();
      const out: number[] = [];
      const add = (i: number) => !seen.has(i) && (seen.add(i), out.push(i));
      add(0);
      add(FILM.count - 1);
      for (let step = FILM.count; step > 1; step = Math.ceil(step / 2))
        for (let i = 0; i < FILM.count; i += Math.ceil(step / 2)) add(i);
      for (let i = 0; i < FILM.count; i++) add(i);
      return out;
    })();
    let loading = false;
    const load = () => {
      if (loading) return;
      loading = true;
      let next = 0;
      const pump = () => {
        const i = order[next++];
        if (i === undefined) return;
        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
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

    /** Where the film sits on the screen: covering it, or on a phone, wide across its middle. */
    const filmRect = () => {
      if (!phone) {
        const s = Math.max(W / FILM.width, H / FILM.height);
        return { x: (W - FILM.width * s) / 2, y: (H - FILM.height * s) / 2, w: FILM.width * s, h: FILM.height * s };
      }
      const w = W * 1.55;
      const h = (w * FILM.height) / FILM.width;
      return { x: W / 2 - w * 0.44, y: H * 0.42 - h / 2, w, h };
    };

    /** The camera on the photograph: its scale, and where the photograph's corner sits. */
    const camera = (e: number) => {
      // The whole frame, front on.
      const fw = phone ? W * 0.94 : Math.min(W * 0.84, 1440, H * (FRAME.width / FRAME.height) * 0.6);
      const k0 = fw / FRAME.width;
      const c0 = { x: FRAME.width / 2 - (W / 2 - W / 2) / k0, y: FRAME.height / 2 - (H * (phone ? 0.44 : 0.47) - H / 2) / k0 };
      // The hinge, framed exactly as the film's first still.
      const film = filmRect();
      const k1 = film.w / FILM.opening.w;
      const c1 = { x: FILM.opening.x + (W / 2 - film.x) / k1, y: FILM.opening.y + (H / 2 - film.y) / k1 };
      // One glide: the centre moves in a straight line while the scale grows evenly.
      const k = Math.exp(Math.log(k0) + (Math.log(k1) - Math.log(k0)) * e);
      const cx = c0.x + (c1.x - c0.x) * e;
      const cy = c0.y + (c1.y - c0.y) * e;
      return { k, tx: W / 2 - cx * k, ty: H / 2 - cy * k };
    };

    const size = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      phone = W < 768;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      pen.setTransform(dpr, 0, 0, dpr, 0, 0);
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

    /** The one driver: scroll progress → the camera, the film and the words. */
    const render = (p: number) => {
      progress = p;
      const e = smooth(span(p, TIME.glide));
      const cam = camera(e);
      plate.style.transform = `translate3d(${cam.tx}px, ${cam.ty}px, 0) scale(${cam.k})`;

      // The film: its first still fades in exactly over the hinge as the camera
      // arrives, then the scroll runs it.
      const swap = smooth(span(p, TIME.swap));
      const t = smooth(span(p, TIME.film));
      pen.clearRect(0, 0, W, H);
      if (swap > 0) {
        const image = nearest(Math.round(t * (FILM.count - 1)));
        if (image) {
          const film = filmRect();
          const k = cam.k;
          const r =
            p < TIME.glide[1]
              ? { x: cam.tx + FILM.opening.x * k, y: cam.ty + FILM.opening.y * k, w: FILM.opening.w * k, h: ((FILM.opening.w * FILM.height) / FILM.width) * k }
              : film;
          pen.globalAlpha = swap;
          pen.drawImage(image, r.x, r.y, r.w, r.h);
          pen.globalAlpha = 1;
          // Where the film stops short of the screen (a phone), its edges melt
          // into the white the paper shows through.
          if (phone && (r.y > 0 || r.y + r.h < H)) {
            const feather = r.h * 0.16;
            for (const [from, to] of [[r.y, r.y + feather], [r.y + r.h, r.y + r.h - feather]]) {
              const fade = pen.createLinearGradient(0, from, 0, to);
              fade.addColorStop(0, `rgba(255, 255, 255, ${swap})`);
              fade.addColorStop(1, "rgba(255, 255, 255, 0)");
              pen.fillStyle = fade;
              pen.fillRect(r.x, Math.min(from, to), r.w, feather);
            }
          }
        }
      }
      plate.style.visibility = p > TIME.film[0] && nearest(0) ? "hidden" : "";

      head.style.opacity = String(1 - smooth(span(p, [0.07, 0.13])));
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
      kill();
      near.disconnect();
      delete el.dataset.live;
      plate.style.transform = "";
      plate.style.visibility = "";
    };
  }, [reduced]);

  return (
    <section ref={root} className="gun-lenses" data-chrome="paper" data-scroll="pin" aria-labelledby="gun-lenses-title">
      <div className="gun-lenses-stage">
        <h2 id="gun-lenses-title" className="gun-lenses-head">
          Maharajah, front on.
        </h2>
        {/* The photograph and the film, printed into the paper together. */}
        <div className="gun-lenses-picture" data-product>
          <div className="gun-lenses-plate">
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
          <canvas className="gun-lenses-film" aria-hidden="true" />
          <img
            className="gun-lenses-still"
            src={still(FILM.folder(true), FILM.count - 1)}
            width={FILM.width}
            height={FILM.height}
            alt="The right temple of Maharajah seen from the side: two engraved gold barrels running back from the hinge"
            loading="lazy"
            decoding="async"
          />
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
