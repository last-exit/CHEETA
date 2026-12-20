import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { responsiveImage } from "@/lib/responsiveImage";
import "./GunHunt.css";

/**
 * The Met's Shah Jahan Hunting Blackbuck with Trained Cheetahs (2019.445.2,
 * CC0), its four running animals lifted out and their places repainted with
 * the ground around them. Sizes are the painting's own pixels.
 */
const PAINTING = { src: "/gun/hunt/hunt-1600.webp", width: 2400, height: 1590 };
type Animal = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Mid-chase: where on the screen it is (shares of the screen), how big, and
   *  when it gets there; then it runs off to the right. Its stride and leap. */
  run: { tx: number; ty: number; grow: number; start: number; mid: number; stride: number; lift: number };
};
/** The deer bolt first; the cheetahs close in behind them. */
const ANIMALS: Animal[] = [
  { id: "does", x: 1516, y: 112, w: 326, h: 241, run: { tx: 0.74, ty: 0.22, grow: 1.7, start: 0.02, mid: 0.5, stride: 260, lift: 34 } },
  { id: "buck", x: 1422, y: 582, w: 331, h: 167, run: { tx: 0.6, ty: 0.44, grow: 2, start: 0.05, mid: 0.54, stride: 280, lift: 40 } },
  { id: "cheetah-a", x: 842, y: 747, w: 429, h: 135, run: { tx: 0.34, ty: 0.5, grow: 2.1, start: 0.1, mid: 0.6, stride: 220, lift: 16 } },
  { id: "cheetah-b", x: 860, y: 1022, w: 395, h: 138, run: { tx: 0.22, ty: 0.68, grow: 1.9, start: 0.14, mid: 0.64, stride: 230, lift: 14 } },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

/**
 * Scene 1, the opening. The page opens on the hunt itself, painted at Udaipur
 * about 1710. As you scroll the deer bolt and the cheetahs break out of the
 * painting after them, across the page: the chase the meadow takes up later.
 */
export default function GunHunt() {
  const root = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const painting = responsiveImage(PAINTING.src, "(max-width: 767px) 160vw, min(86vw, 112svh)");

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const plate = el.querySelector<HTMLElement>(".gun-hunt-plate")!;
    const layer = el.querySelector<HTMLElement>(".gun-hunt-animals")!;
    const words = el.querySelector<HTMLElement>(".gun-hunt-words")!;
    const credit = el.querySelector<HTMLElement>(".gun-hunt-credit")!;
    const animals = ANIMALS.map(a => ({ a, node: el.querySelector<HTMLElement>(`[data-animal="${a.id}"]`)!, x0: 0, y0: 0, w0: 0 }));
    const phone = window.matchMedia("(max-width: 767px)");

    // Where each animal starts on the screen: its place in the painting.
    const measure = () => {
      const box = layer.getBoundingClientRect();
      for (const m of animals) {
        m.x0 = box.left + (m.a.x / PAINTING.width) * box.width;
        m.y0 = box.top + (m.a.y / PAINTING.height) * box.height;
        m.w0 = (m.a.w / PAINTING.width) * box.width;
      }
    };

    /** The one driver: scroll progress → the painting, the words, the chase. */
    const render = (p: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // The painting draws back to the left, leaving the page to the chase.
      const back = ease(clamp((p - 0.06) / 0.5));
      const shrink = phone.matches ? 0.42 : 0.38;
      plate.style.transform = `translate3d(${phone.matches ? 0 : -back * 0.08 * vw}px, ${-back * 0.04 * vh}px, 0) scale(${1 - shrink * back})`;
      credit.style.opacity = String(1 - back);
      const leave = ease(clamp((p - 0.78) / 0.22));
      words.style.opacity = String(1 - leave);
      for (const m of animals) {
        const { tx, ty, grow, start, mid, stride, lift } = m.a.run;
        const scale = phone.matches ? grow * 1.25 : grow;
        // Out of the painting to its place in the chase…
        const t = ease(clamp((p - start) / (mid - start)));
        let x = (tx * vw - m.x0) * t;
        const y = (ty * vh - m.y0) * t;
        // …then on and off the right of the page.
        const off = clamp((p - mid) / (1 - mid));
        x += off * (vw * 1.1 - tx * vw + m.w0 * scale);
        const run = Math.hypot(x, y);
        const hop = Math.abs(Math.sin((run / stride) * Math.PI)) * lift * Math.min(1, t * 5);
        node(m).style.transform = `translate3d(${x}px, ${y - hop}px, 0) scale(${1 + (scale - 1) * t})`;
      }
    };
    const node = (m: (typeof animals)[number]) => m.node;
    measure();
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
        onRefresh: self => {
          measure();
          render(self.progress);
        },
      });
      kill = () => trigger.kill();
    });
    return () => {
      cancelled = true;
      kill();
    };
  }, [reduced]);

  return (
    <section ref={root} id="gun-collection" className="gun-hunt" data-chrome="paper" data-scroll="pin" aria-labelledby="gun-hunt-title">
      <link rel="preload" as="image" href={painting.src} imageSrcSet={painting.srcSet} imageSizes={painting.sizes} fetchPriority="high" />
      <div className="gun-hunt-stage">
        <header className="gun-hunt-words">
          <div>
            <p className="gun-hunt-label">
              <span className="gun-hunt-rise">The Gun Collection</span>
            </p>
            {/* The name rises letter by letter as the page opens; it is read as one word. */}
            <h1 id="gun-hunt-title" aria-label="Maharajah">
              <span className="gun-hunt-letters" aria-hidden="true">
                {Array.from("Maharajah", (letter, i) => (
                  <span key={i} style={{ ["--i" as string]: i }}>
                    {letter}
                  </span>
                ))}
              </span>
            </h1>
          </div>
          <p className="gun-hunt-line">Gold eyewear drawn from the double-barrel guns of the Mughal hunt.</p>
        </header>
        <figure className="gun-hunt-figure">
          <div className="gun-hunt-plate">
            <img
              className="gun-hunt-painting"
              {...painting}
              alt="Shah Jahan on horseback with his court, as trained cheetahs are loosed on blackbuck across a green plain"
              width={PAINTING.width}
              height={PAINTING.height}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          {/* The animals lie on their places in the painting, in a layer of their own so they can leave it. */}
          <div className="gun-hunt-animals" aria-hidden="true">
            {ANIMALS.map(a => (
              <img
                key={a.id}
                data-animal={a.id}
                className="gun-hunt-animal"
                src={`/gun/hunt/${a.id}.webp`}
                width={a.w}
                height={a.h}
                alt=""
                aria-hidden="true"
                decoding="async"
                style={{
                  left: `${(a.x / PAINTING.width) * 100}%`,
                  top: `${(a.y / PAINTING.height) * 100}%`,
                  width: `${(a.w / PAINTING.width) * 100}%`,
                }}
              />
            ))}
          </div>
          <figcaption className="gun-hunt-credit">
            Shah Jahan Hunting Blackbuck with Trained Cheetahs, Udaipur, 1710 to 1715. The Met, 2019.445.2
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
