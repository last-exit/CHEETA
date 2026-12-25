/**
 * Development only: homepages at /lab/ride, /lab/hunt and /lab/names (the chosen one is in Album.tsx).
 * Each opens with the homepage's own Icon Livin' hero, unchanged, and differs only below it.
 */
import { useRef } from "react";
import HomeCinema from "@/components/HomeCinema";
import "../Home.css";
import "../HomeGallery.css";
import { Go, MAHARAJAH_ALT, Piece, frame, necklace, ring, useProgress } from "./Homes";
import glasses from "./maharajah-cut.webp";
import metal from "./maharajah-metal.webp";
import lens from "./maharajah-lens.webp";
import "./Four.css";

const HUNT = { src: "/home/paintings/hunt.webp", width: 2185, height: 1420, alt: "A Mughal hunt: horsemen and keepers watch their cheetahs bring down blackbuck beside a river" };
const MASKED = { src: "/home/masquerade-ring/06.webp", width: 600, height: 800, alt: "A masked guest in black, wearing the Masquerade frame" };
const MASKED_SIDE = { src: "/home/masquerade-ring/01.webp", width: 600, height: 800, alt: "The Masquerade frame from the side, by candlelight" };
const ignoreTone = () => {};

/** The real hero in the wrapper the real homepage gives it. */
export const Hero = () => (
  <div className="home-page home-editorial home-art-direction">
    <h1 className="sr-only">Cheeta Jewels</h1>
    <HomeCinema onTone={ignoreTone} />
  </div>
);
export const Emperors = () => (
  <>
    <p>The Mughal emperors hunted with trained cheetahs. The house carries the same name: “The Cheetah” was Eisa Saidi’s name in the ring.</p>
    <Go to="/founder">Meet Eisa Saidi</Go>
  </>
);

/* ---------- 1. Two Riders: from Eisa on his horse to a king on his ---------- */
export function Ride() {
  return (
    <>
      <Hero />
      <section className="ride">
        <img src="/gun/lineage/amar-singh-riding.webp" width="1547" height="1856"
          alt="A painting of Maharana Amar Singh riding a blue horse, his attendants running beside him" />
        <h2>Kept by emperors.</h2>
      </section>
      <section className="ride-gun">
        <div className="f-words f-story"><Emperors /></div>
        <img src={glasses} alt={MAHARAJAH_ALT} />
        <div className="f-words">
          <h2>The Gun Collection</h2>
          <Go to="/collection/barrel">View the collection</Go>
        </div>
      </section>
      <section className="ride-mask">
        <img {...MASKED_SIDE} />
        <div className="f-words">
          <h2>The Masquerade</h2>
          <Go to="/collection/masquerade">Enter the collection</Go>
        </div>
        <img {...MASKED} />
      </section>
      <section className="ride-treasury">
        <div className="f-words">
          <h2>The Treasury</h2>
          <Go to="/retail">Shop the pieces</Go>
        </div>
        <Piece p={necklace} className="hangs" />
        <Piece p={frame} />
        <Piece p={ring} />
      </section>
    </>
  );
}

/* ---------- 2. The Hunt: the hero's film continues inside a painting ---------- */
// Where the view rests: a point of the painting (0 to 1) and how close it stands.
const STOPS = [
  { x: 0.16, y: 0.16, z: 1.9 }, // the emperor on his horse
  { x: 0.46, y: 0.6, z: 1.75 }, // the two running cheetahs
  { x: 0.8, y: 0.26, z: 1.9 }, // the catch
  { x: 0.5, y: 0.5, z: 1 }, // the whole hunt
];
const ease = (t: number) => t * t * (3 - 2 * t);
export function Hunt() {
  const run = useRef<HTMLElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  useProgress(run, p => {
    const img = picture.current;
    const stage = img?.parentElement;
    if (!img || !stage) return;
    const still = run.current!.offsetHeight <= window.innerHeight + 1;
    const w = stage.clientWidth, h = stage.clientHeight;
    const phone = w < 768;
    // Phones already stand close, and end on the catch instead of pulling back.
    const stops = phone ? STOPS.slice(0, 3).map(s => ({ ...s, z: 1.12 })) : STOPS;
    const at = still ? stops.length - 1 : Math.min(1, p / 0.94) * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(at));
    const t = ease(at - i);
    const mix = (k: "x" | "y" | "z") => stops[i][k] + (stops[i + 1][k] - stops[i][k]) * t;
    const scale = Math.max(w / HUNT.width, h / HUNT.height) * mix("z");
    const iw = HUNT.width * scale, ih = HUNT.height * scale;
    const left = Math.min(0, Math.max(w - iw, w / 2 - mix("x") * iw));
    const top = Math.min(0, Math.max(h - ih, h / 2 - mix("y") * ih));
    img.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${scale})`;
  });
  return (
    <>
      <Hero />
      <section className="hunt" ref={run}>
        <div className="hunt-stage"><img ref={picture} {...HUNT} /></div>
      </section>
      <section className="hunt-words">
        <h2>Kept by emperors.</h2>
        <div className="f-words f-story"><Emperors /></div>
      </section>
      <section className="hunt-rooms">
        <div>
          <img src="/stills/maharaja-still-1.jpg" alt="A king in a gold turban wearing the Maharajah frame" />
          <h2>The Gun Collection</h2>
          <Go to="/collection/barrel">View the collection</Go>
        </div>
        <div>
          <img {...MASKED} />
          <h2>The Masquerade</h2>
          <Go to="/collection/masquerade">Enter the collection</Go>
        </div>
        <div>
          <span className="hunt-jewel"><img {...necklace.hung} alt="The Atrium emerald drop necklace" /><img {...ring.hung} alt="The Zumurrud emerald signet ring" /></span>
          <h2>The Treasury</h2>
          <Go to="/retail">Shop the pieces</Go>
        </div>
      </section>
    </>
  );
}

/* ---------- 4. The Names: one great word each, the piece standing in front of it ---------- */
export function Names() {
  const gun = useRef<HTMLElement>(null);
  useProgress(gun, p => gun.current!.style.setProperty("--p", p.toFixed(4)));
  return (
    <>
      <Hero />
      <section className="name name-gun" ref={gun}>
        <div className="name-stage">
          <h2>The Gun</h2>
          <img className="name-lens" src={lens} alt="" />
          <img src={metal} alt={MAHARAJAH_ALT} />
          <Go to="/collection/barrel">View the collection</Go>
        </div>
      </section>
      <section className="name name-mask">
        <h2>Masquerade</h2>
        <img {...MASKED} />
        <Go to="/collection/masquerade">Enter the collection</Go>
      </section>
      <section className="name name-treasury">
        <h2>Treasury</h2>
        <img {...necklace.hung} alt="The Atrium emerald drop necklace" />
        <Go to="/retail">Shop the pieces</Go>
      </section>
      <section className="name-emperors">
        <img {...HUNT} />
        <div>
          <h2>Kept by emperors.</h2>
          <div className="f-words f-story"><Emperors /></div>
        </div>
      </section>
    </>
  );
}
