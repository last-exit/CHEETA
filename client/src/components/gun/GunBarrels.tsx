import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { responsiveImage } from "@/lib/responsiveImage";
import "./GunBarrels.css";

/**
 * Scene 2, the barrels. You look down a double-barrelled gun; scrolling turns
 * the two round muzzles into the two octagonal lenses of Maharajah, and they
 * land on the real frame.
 *
 * The SVG shares the photograph's coordinate system (viewBox = the photo's
 * pixels), so the drawn octagons sit on the real lenses at every screen size.
 */
const PHOTO = "/home/still-life/manani-v1.webp";
const PHOTO_W = 1448;
const PHOTO_H = 1086;
/** Measured on the photo: the centres of the two lenses, and the outer gold
 *  octagon's circumradius (a flat-topped octagon). */
const LENS_L = { x: 570, y: 797 };
const LENS_R = { x: 877, y: 797 };
const LENS_R_OUT = 122;
const MID = { x: (LENS_L.x + LENS_R.x) / 2, y: LENS_L.y };
/** The rim band: the frame's gold is about 14px wide on the photo. */
const RIM = LENS_R_OUT - 7;
const BORE = LENS_R_OUT - 14;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (v: number) => v * v * (3 - 2 * v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** A circle (t = 0) or a flat-topped octagon (t = 1), both as eight cubic
 *  segments through the same eight points, so one becomes the other. */
function shape(cx: number, cy: number, r: number, t: number) {
  const h = (4 / 3) * Math.tan(Math.PI / 16) * r; // a 45° arc's handle
  const angle = (k: number) => ((22.5 + 45 * k) * Math.PI) / 180;
  const point = (k: number) => [cx + r * Math.cos(angle(k)), cy + r * Math.sin(angle(k))];
  const f = (n: number) => n.toFixed(2);
  let d = "";
  for (let k = 0; k < 8; k++) {
    const [x0, y0] = point(k);
    const [x1, y1] = point(k + 1);
    const a0 = angle(k);
    const a1 = angle(k + 1);
    const c1x = lerp(x0 - h * Math.sin(a0), x0 + (x1 - x0) / 3, t);
    const c1y = lerp(y0 + h * Math.cos(a0), y0 + (y1 - y0) / 3, t);
    const c2x = lerp(x1 + h * Math.sin(a1), x0 + (2 * (x1 - x0)) / 3, t);
    const c2y = lerp(y1 - h * Math.cos(a1), y0 + (2 * (y1 - y0)) / 3, t);
    if (k === 0) d += `M${f(x0)} ${f(y0)}`;
    d += `C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(x1)} ${f(y1)}`;
  }
  return `${d}Z`;
}

/** Looking down the bore: rings receding into the dark, each a little off
 *  centre towards the light, with the lands' twist as short arcs. */
function rifling(cx: number, cy: number) {
  const rings = [0.86, 0.68, 0.53, 0.41, 0.32, 0.25].map((k, i) => {
    const r = BORE * k;
    const ox = cx - i * 1.2;
    const oy = cy - i * 1.6;
    return `M${ox + r} ${oy}A${r} ${r} 0 1 0 ${ox - r} ${oy}A${r} ${r} 0 1 0 ${ox + r} ${oy}`;
  });
  const twist = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const b = a + (18 * Math.PI) / 180;
    const r0 = BORE * 0.86;
    const r1 = BORE * 0.55;
    return `M${cx + r0 * Math.cos(a)} ${cy + r0 * Math.sin(a)}Q${cx + BORE * 0.74 * Math.cos(a + 0.2)} ${cy + BORE * 0.74 * Math.sin(a + 0.2)} ${cx + r1 * Math.cos(b)} ${cy + r1 * Math.sin(b)}`;
  });
  return [...rings, ...twist].join("");
}

const BARRELS = [
  { id: "l", ...LENS_L, toMid: 1 },
  { id: "r", ...LENS_R, toMid: -1 },
] as const;

export default function GunBarrels() {
  const root = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const phone = useMediaQuery("(max-width: 767px)");
  const photo = responsiveImage(PHOTO, "(max-width: 767px) 250vw, max(100vw, 134vh)");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = <T extends Element>(s: string) => Array.from(el.querySelectorAll<T>(s));
    const rims = q<SVGPathElement>("[data-ring]");
    const barrels = q<SVGGElement>("[data-barrel]");
    const pair = el.querySelector<SVGGElement>("[data-pair]")!;
    const set = (s: string, v: number) => q<SVGElement | HTMLElement>(s).forEach(n => (n.style.opacity = String(v)));
    // At the start the muzzles touch, as on a side-by-side gun, and come
    // closer to the eye on a wide screen.
    const barrelStart = phone ? 1.1 : 1.25;
    const pairStart = phone ? 1 : 1.3;

    /** The one driver: scroll progress 0..1 → every visual of the scene. */
    const render = (p: number) => {
      const t = ease(seg(p, 0.04, 0.5)); // circle → octagon
      const lit = ease(seg(p, 0.1, 0.5)); // black → ruby
      const settle = ease(seg(p, 0, 0.7)); // onto the real lenses
      const shown = ease(seg(p, 0.45, 0.7)); // the photograph
      const gone = ease(seg(p, 0.8, 0.9)); // the drawing leaves
      const line = ease(seg(p, 0.86, 0.98));
      for (const ring of rims) {
        const b = BARRELS[Number(ring.dataset.i)];
        ring.setAttribute("d", shape(b.x, b.y, Number(ring.dataset.ring), t));
      }
      const s = lerp(barrelStart, 1, settle);
      barrels.forEach((g, i) => {
        const b = BARRELS[i];
        // Drawn towards the middle until the two crowns touch.
        const x = b.x + b.toMid * (Math.abs(MID.x - b.x) - s * LENS_R_OUT) * (1 - settle);
        g.setAttribute("transform", `translate(${x} ${b.y}) scale(${s}) translate(${-b.x} ${-b.y})`);
      });
      const ps = lerp(pairStart, 1, settle);
      pair.setAttribute("transform", `translate(${MID.x} ${MID.y}) scale(${ps}) translate(${-MID.x} ${-MID.y})`);
      set("[data-rifling]", 0.38 * (1 - t));
      set("[data-spark]", 1 - lit);
      set("[data-ruby]", lit * (1 - shown));
      set("[data-bore]", 1 - shown);
      // The drawn crown dissolves into the real gold; a hairline stays on it.
      set("[data-band]", 1 - shown);
      set("[data-hairline]", shown);
      set("[data-rib]", 1 - ease(seg(p, 0.12, 0.45)));
      set("[data-photo]", shown);
      set("[data-drawing]", 1 - gone);
      const words = el.querySelector<HTMLElement>("[data-line]")!;
      words.style.opacity = String(line);
      words.style.transform = `translateY(${(1 - line) * 18}px)`;
      el.style.setProperty("--glow", String(lit));
    };

    if (reduced) {
      render(1);
      return;
    }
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
  }, [reduced, phone]);

  return (
    <section ref={root} className="gun-barrels-scene" data-chrome="night" aria-labelledby="gun-barrels-line" data-scroll="pin">
      <div className="gun-barrels-stage">
        <div className="gun-barrels-room" aria-hidden="true" />
        <div className="gun-barrels-plate">
          <img
            data-photo
            data-chrome="paper"
            className="gun-barrels-photo"
            {...photo}
            alt="Maharajah seen front on: two octagonal ruby lenses in engraved gold, with small gold barrels at each temple"
            width={PHOTO_W}
            height={PHOTO_H}
            loading="lazy"
            decoding="async"
          />
          <svg
            className="gun-barrels-drawing"
            data-drawing
            viewBox={`0 0 ${PHOTO_W} ${PHOTO_H}`}
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient id="gb-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" style={{ stopColor: "color-mix(in srgb, var(--album-gold) 55%, var(--album-paper))" }} />
                <stop offset="0.35" style={{ stopColor: "var(--album-gold)" }} />
                <stop offset="0.7" style={{ stopColor: "var(--album-gold-deep)" }} />
                <stop offset="1" style={{ stopColor: "var(--album-gold)" }} />
              </linearGradient>
              <radialGradient id="gb-bore" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" style={{ stopColor: "var(--album-night)" }} />
                <stop offset="0.72" style={{ stopColor: "var(--album-night)" }} />
                <stop offset="1" style={{ stopColor: "color-mix(in srgb, var(--album-gold-deep) 55%, var(--album-night))" }} />
              </radialGradient>
              <radialGradient id="gb-ruby" cx="0.42" cy="0.38" r="0.65">
                <stop offset="0" style={{ stopColor: "color-mix(in srgb, var(--album-maroon) 62%, var(--album-paper))" }} />
                <stop offset="0.55" style={{ stopColor: "color-mix(in srgb, var(--album-maroon) 85%, var(--album-paper))" }} />
                <stop offset="1" style={{ stopColor: "var(--album-maroon)" }} />
              </radialGradient>
              <radialGradient id="gb-spark" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" style={{ stopColor: "var(--album-paper)" }} />
                <stop offset="0.25" style={{ stopColor: "color-mix(in srgb, var(--album-maroon) 60%, var(--album-paper))" }} />
                <stop offset="1" style={{ stopColor: "var(--album-maroon)", stopOpacity: 0 }} />
              </radialGradient>
            </defs>
            <g data-pair>
              {/* The gold rib between the touching muzzles. */}
              <path
                data-rib
                d={`M${MID.x - 30} ${MID.y - 118}Q${MID.x} ${MID.y - 96} ${MID.x + 30} ${MID.y - 118}L${MID.x + 30} ${MID.y + 118}Q${MID.x} ${MID.y + 96} ${MID.x - 30} ${MID.y + 118}Z`}
                fill="var(--album-gold-deep)"
              />
              {BARRELS.map((b, i) => (
                <g key={b.id} data-barrel>
                  <path data-ring={BORE} data-i={i} data-bore fill="url(#gb-bore)" d={shape(b.x, b.y, BORE, 0)} />
                  <path
                    data-rifling
                    d={rifling(b.x, b.y)}
                    fill="none"
                    stroke="var(--album-gold-deep)"
                    strokeWidth={1.4}
                    strokeLinecap="round"
                  />
                  <circle data-spark className="gun-barrels-spark" cx={b.x} cy={b.y} r={BORE * 0.34} fill="url(#gb-spark)" />
                  <path data-ring={BORE} data-i={i} data-ruby fill="url(#gb-ruby)" d={shape(b.x, b.y, BORE, 0)} style={{ opacity: 0 }} />
                  {/* The crown: a shadow, a dark band, the gold band, its
                      engraving, a bevel, and the light catching its top. */}
                  <path data-ring={RIM + 6} data-i={i} data-band d={shape(b.x, b.y, RIM + 6, 0)} fill="none" stroke="var(--album-night)" strokeWidth={10} strokeOpacity={0.7} />
                  <path data-ring={RIM} data-i={i} data-band d={shape(b.x, b.y, RIM, 0)} fill="none" stroke="var(--album-gold-deep)" strokeWidth={17} />
                  <path data-ring={RIM} data-i={i} data-band d={shape(b.x, b.y, RIM, 0)} fill="none" stroke="url(#gb-gold)" strokeWidth={12} />
                  <path
                    data-ring={RIM}
                    data-i={i}
                    data-band
                    d={shape(b.x, b.y, RIM, 0)}
                    fill="none"
                    stroke="var(--album-gold-deep)"
                    strokeWidth={3}
                    strokeDasharray="1.5 5"
                    strokeLinecap="round"
                  />
                  <path data-ring={BORE + 0.5} data-i={i} data-band d={shape(b.x, b.y, BORE + 0.5, 0)} fill="none" stroke="var(--album-gold-deep)" strokeWidth={1.5} />
                  <path
                    data-ring={RIM + 3}
                    data-i={i}
                    data-band
                    d={shape(b.x, b.y, RIM + 3, 0)}
                    fill="none"
                    stroke="var(--album-paper)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="16 84"
                    strokeDashoffset={-40}
                    opacity={0.55}
                  />
                  <path
                    data-ring={LENS_R_OUT}
                    data-i={i}
                    data-hairline
                    d={shape(b.x, b.y, LENS_R_OUT, 0)}
                    fill="none"
                    stroke="color-mix(in srgb, var(--album-gold) 70%, var(--album-paper))"
                    strokeWidth={2}
                    style={{ opacity: 0 }}
                  />
                </g>
              ))}
            </g>
          </svg>
        </div>
        <h2 id="gun-barrels-line" className="gun-barrels-line" data-line style={{ opacity: 0 }}>
          Two barrels. Two octagons.
        </h2>
      </div>
    </section>
  );
}
