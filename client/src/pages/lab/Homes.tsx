/** Development only: four homepages to choose between, at /lab/rider, /lab/palace, /lab/leaf and /lab/maharajah. */
import { useEffect, useRef, type RefObject } from "react";
import { Link } from "wouter";
import { RETAIL_PRODUCTS } from "@/data/retailCatalog";
import maharajah from "./maharajah-cut.webp";
import "./Homes.css";

export const piece = (slug: string) => RETAIL_PRODUCTS.find(p => p.slug === slug)!;
export const [necklace, frame, ring] = ["atrium", "savanah", "zumurrud"].map(piece);
const MASK = { src: "/stills/masquerade-still-3.jpg", width: 1440, height: 1080, alt: "A masked guest by candlelight, wearing the Masquerade frame" };
export const MAHARAJAH_ALT = "The Maharajah frame: red octagonal lenses and temples shaped as rifles";

export const Go = ({ to, children }: { to: string; children: string }) => (
  <Link href={to} className="house-cartouche">{children}</Link>
);
export const Piece = ({ p, className }: { p: typeof necklace; className?: string }) => (
  <Link href={`/product/${p.slug}`} className={`h-piece ${className ?? ""}`}>
    <img {...p.hung} alt="" />
    <span>{p.name}</span>
  </Link>
);
/* TEMPORARY: the 832x464 file. Swap for the graded original; do not regrade. */
const Film = () => (
  <video src="/videos/barrel.mp4" poster="/home/films/horseback.webp" autoPlay muted loop playsInline
    aria-label="Eisa Saidi on horseback, wearing the Maharajah frame" />
);

/** Calls back with 0 to 1 as a tall section passes; reduced motion gets the end state once. */
export function useProgress(ref: RefObject<HTMLElement | null>, onChange: (p: number) => void) {
  const latest = useRef(onChange);
  latest.current = onChange;
  useEffect(() => {
    let frame = 0;
    const sync = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const run = el.offsetHeight - window.innerHeight;
      latest.current(run > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run)) : 0);
    };
    const schedule = () => { frame ||= requestAnimationFrame(sync); };
    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref]);
}

/* ---------- 1. The Rider: the Treasury's idea in daylight ---------- */
export function Rider() {
  return (
    <>
      <header className="rider">
        <img src="/gun/lineage/amar-singh-riding.webp" width="1547" height="1856"
          alt="A Mughal-era painting of Maharana Amar Singh riding a blue horse, his attendants running beside him" />
        <h1 className="caps">Cheeta <small>Jewels</small></h1>
      </header>
      <section className="rider-gun">
        <div className="rider-words">
          <h2>The Gun Collection</h2>
          <Go to="/collection/barrel">View the collection</Go>
        </div>
        <img className="rider-frame" src={maharajah} alt={MAHARAJAH_ALT} />
        <div className="rider-film">
          <Film />
          <p className="lab-temp">Temporary film</p>
        </div>
      </section>
      <section className="rider-mask">
        <img {...MASK} />
        <div className="rider-words">
          <h2>The Masquerade</h2>
          <Go to="/collection/masquerade">Enter the collection</Go>
        </div>
      </section>
      <section className="rider-treasury">
        <Piece p={necklace} className="hangs" />
        <div className="rider-words">
          <h2>The Treasury</h2>
          <Go to="/retail">Shop the pieces</Go>
        </div>
        <Piece p={frame} />
        <Piece p={ring} />
      </section>
    </>
  );
}

/* ---------- 2. Through the Name: the palace seen through the letters ---------- */
export function Palace() {
  const run = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const draw = (p: number) => {
    const el = svg.current;
    if (!el) return;
    const texts = Array.from(el.querySelectorAll<SVGTextElement>("text"));
    const shown = texts.find(t => getComputedStyle(t).display !== "none");
    const group = el.querySelector<SVGGElement>("mask g");
    if (!shown || !group) return;
    // Pass through the upright of the first E, the solid stroke nearest the centre.
    const e = shown.getExtentOfChar(2);
    const at = { x: e.x + e.width * 0.3, y: e.y + e.height * 0.52 };
    const t = Math.min(1, p / 0.8);
    const scale = Math.exp(Math.log(70) * t * t);
    const pull = 1 - 1 / scale;
    const to = { x: at.x + (el.clientWidth / 2 - at.x) * pull, y: at.y + (el.clientHeight / 2 - at.y) * pull };
    group.setAttribute("transform", `translate(${to.x} ${to.y}) scale(${scale}) translate(${-at.x} ${-at.y})`);
    el.style.visibility = t >= 1 ? "hidden" : "";
    el.parentElement!.style.setProperty("--in", String(t));
  };
  useProgress(run, draw);
  useEffect(() => { void document.fonts.ready.then(() => window.dispatchEvent(new Event("resize"))); }, []);
  return (
    <>
      <header className="palace" ref={run}>
        <div className="palace-stage">
          <picture>
            <source media="(max-width: 767px)" srcSet="/home/paintings/palace-tall.webp" />
            <img src="/home/paintings/palace.webp" width="2250" height="1540"
              alt="A painting of a white and red palace, its terraces and gardens running back to a river" />
          </picture>
          <h1 className="sr-only">Cheeta Jewels</h1>
          <svg ref={svg} aria-hidden="true">
            <mask id="palace-name" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="white" />
              <g fill="black">
                <text className="wide" x="50%" y="50%">CHEETA</text>
                <text className="tall" x="50%" y="50%"><tspan x="50%" dy="-.38em">CHE</tspan><tspan x="50%" dy=".82em">ETA</tspan></text>
              </g>
            </mask>
            <rect width="100%" height="100%" fill="white" mask="url(#palace-name)" />
          </svg>
          <p className="palace-line">Jewels</p>
        </div>
      </header>
      <section className="room">
        <h2><Link href="/collection/barrel">The Gun</Link></h2>
        <img src={maharajah} alt={MAHARAJAH_ALT} />
        <Go to="/collection/barrel">View the collection</Go>
      </section>
      <section className="room room-mask">
        <h2><Link href="/collection/masquerade">Masquerade</Link></h2>
        <img {...MASK} />
        <Go to="/collection/masquerade">Enter the collection</Go>
      </section>
      <section className="room room-treasury">
        <h2><Link href="/retail">Treasury</Link></h2>
        <img {...necklace.hung} alt="The Atrium emerald drop necklace" />
        <Go to="/retail">Shop the pieces</Go>
      </section>
    </>
  );
}

/* ---------- 3. The Leaf: a page from his father's gallery ---------- */
export function Leaf() {
  return (
    <>
      <header className="leaf">
        <img src="/hayrat/wall/elephant.webp" width="1400" height="1097"
          alt="An elephant and rider drawn in calligraphy on gold paper, Deccan, 18th century, from Hayrat" />
        <h1 className="caps">Cheeta <small>Jewels</small></h1>
      </header>
      <section className="plate">
        <img src={maharajah} alt={MAHARAJAH_ALT} />
        <h2>The Gun Collection</h2>
        <Go to="/collection/barrel">View the collection</Go>
      </section>
      <section className="plate plate-mask">
        <img {...MASK} />
        <h2>The Masquerade</h2>
        <Go to="/collection/masquerade">Enter the collection</Go>
      </section>
      <section className="plate plate-treasury">
        <div><Piece p={frame} /><Piece p={necklace} className="hangs" /><Piece p={ring} /></div>
        <h2>The Treasury</h2>
        <Go to="/retail">Shop the pieces</Go>
      </section>
      <section className="leaf-gallery">
        <img src="/hayrat/wall/warrior.webp" width="1200" height="1500" alt="A painting of a mailed horseman with a lance, from Hayrat" />
        <img src="/hayrat/wall/saif-khan.webp" width="1300" height="1886" alt="An album page with a portrait of Saif Khan in a flowered border, from Hayrat" />
        <div>
          <h2>Hayrat</h2>
          <p>The gallery of Mughal antiques that belongs to Eisa Saidi’s father.</p>
          <Go to="/hayrat">Visit Hayrat</Go>
        </div>
      </section>
    </>
  );
}

/* ---------- 4. The Maharajah: the real frame, turned by the scroll ---------- */
const LAST = 40; // front of the glasses to the side of the rifles
/** Loads the real frame film onto a canvas; the returned call shows a turn from 0 (front) to 1 (side). */
export function useFrameTurn(canvas: RefObject<HTMLCanvasElement | null>) {
  const frames = useRef<HTMLImageElement[]>([]);
  const wanted = useRef(0);
  const paint = () => {
    const c = canvas.current;
    // The nearest picture that has arrived, so the turn never blinks.
    for (let i = wanted.current; i >= 0; i--) {
      const img = frames.current[i];
      if (c && img?.complete && img.naturalWidth) {
        if (c.width !== img.naturalWidth) { c.width = img.naturalWidth; c.height = img.naturalHeight; }
        c.getContext("2d")!.drawImage(img, 0, 0);
        return;
      }
    }
  };
  useEffect(() => {
    const size = window.innerWidth < 768 ? 640 : 1280;
    frames.current = Array.from({ length: LAST + 1 }, (_, i) => {
      const img = new Image();
      img.onload = () => { if (i <= wanted.current) paint(); };
      img.src = `/gun/frame-film/${size}/${String(i).padStart(3, "0")}.webp`;
      return img;
    });
  }, []);
  return (turn: number) => { wanted.current = Math.round(turn * LAST); paint(); };
}

export function Maharajah() {
  const run = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const show = useFrameTurn(canvas);
  useProgress(run, p => {
    const turn = Math.min(1, Math.max(0, (p - 0.12) / 0.66));
    run.current!.dataset.step = turn < 0.3 ? "front" : turn > 0.8 ? "side" : "turn";
    show(turn);
  });
  return (
    <>
      <header className="turn" ref={run} data-step="front">
        <div className="turn-stage">
          <h1 className="caps">Cheeta <small>Jewels</small></h1>
          <canvas ref={canvas} width="1280" height="720" role="img" aria-label={MAHARAJAH_ALT} />
          <p className="turn-front">Glasses from the front.</p>
          <p className="turn-side">Rifles from the side.</p>
          <Go to="/collection/barrel">The Gun Collection</Go>
        </div>
      </header>
      <section className="turn-hunt">
        <img src="/home/paintings/hunt.webp" width="2185" height="1420"
          alt="A Mughal hunt: horsemen and keepers watch their cheetahs bring down blackbuck beside a river" />
      </section>
      <section className="turn-emperors">
        <h2>Kept by emperors.</h2>
        <div>
          <p>The Mughal emperors hunted with trained cheetahs. The house carries the same name: “The Cheetah” was Eisa Saidi’s name in the ring.</p>
          <Go to="/founder">Meet Eisa Saidi</Go>
        </div>
      </section>
      <section className="turn-pair">
        <div className="turn-mask">
          <img {...MASK} />
          <h2>The Masquerade</h2>
          <Go to="/collection/masquerade">Enter the collection</Go>
        </div>
        <div className="turn-treasury">
          <Piece p={necklace} className="hangs" />
          <h2>The Treasury</h2>
          <Go to="/retail">Shop the pieces</Go>
        </div>
      </section>
    </>
  );
}
