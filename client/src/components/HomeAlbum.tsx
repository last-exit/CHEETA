import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";
import { Link } from "wouter";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useSwing } from "@/hooks/useSwing";
import { PRODUCTS } from "@/data/retailCatalog";
import { FULL, clamp, ease, isStill, isUpright, showPicture, type Stop } from "@/lib/albumPicture";
import { HouseLink, toStory } from "./AlbumStory";
import HomeHunt from "./HomeHunt";
import "./HomeAlbum.css";

/**
 * The homepage below the Icon Livin' hero, as a Mughal album between two painted borders:
 * one long sheet of gold paper on which each picture opens to the borders, then settles beside its
 * words. Every movement belongs to the thing that moves: the hunt runs, the glasses turn, the eye
 * draws back from the mask to the face, the emerald swings.
 */

const piece = (id: string) => {
  const p = PRODUCTS.find(item => item.id === id)!;
  return { slug: p.slug, name: p.name, kind: p.kind, hung: p.hung! };
};
const necklace = piece("atrium");
const frame = piece("savanah");
const ring = piece("zumurrud");

/** A title that rises from its own line, once, as it comes onto the screen. */
function Title({ id, children }: { id: string; children: ReactNode }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = title.current;
    if (!el || isStill() || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.rise = "wait";
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.rise = "up";
      watch.disconnect();
    }, { rootMargin: "0px 0px -14% 0px" });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return <h2 id={id} ref={title}><span>{children}</span></h2>;
}

/* ---------- The Gun: the real frame turns until its temples are rifles ---------- */

/** The film of the Maharajah turning: picture 0 is the front, picture 40 the side. */
const SIDE = 40;
const turnPicture = (i: number) => `/gun/frame-film/1280/${String(i).padStart(3, "0")}.webp`;

function GunTurn() {
  const run = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const film = useRef<HTMLImageElement[]>([]);
  const wanted = useRef(0);

  const paint = () => {
    const c = canvas.current;
    // The nearest picture that has arrived, so the turn never blinks.
    for (let i = wanted.current; i >= 0; i--) {
      const img = film.current[i];
      if (!c || !img?.complete || !img.naturalWidth) continue;
      c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
      return;
    }
  };

  // The film is fetched only as the reader comes near it.
  useEffect(() => {
    const el = run.current;
    if (!el) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      const only = isStill() ? [20] : Array.from({ length: SIDE + 1 }, (_, i) => i);
      for (const i of only) {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (i <= wanted.current) paint();
        };
        film.current[i] = img;
        img.src = turnPicture(i);
      }
    }, { rootMargin: "200% 0px" });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  useScrollProgress(run, p => {
    // Still for a moment at each end, so both views can be read.
    const turn = isStill() ? 0.5 : ease(clamp((p - 0.1) / 0.74));
    wanted.current = Math.round(turn * SIDE);
    // On a phone the eye goes in close to the engraving as the frame comes round.
    canvas.current?.style.setProperty("--near", String(isStill() ? 0 : Math.sin(turn * Math.PI)));
    paint();
  });

  return (
    <div className="muraqqa-turn" ref={run}>
      <div className="muraqqa-turn-stage muraqqa-paper">
        <Title id="home-gun-title">The Gun Collection</Title>
        <canvas ref={canvas} width="1280" height="720" role="img" aria-label="The Maharajah frame turns from the front, with red octagonal lenses, to the side, where each temple is an engraved rifle" />
        <HouseLink to="/collection/barrel">View the collection</HouseLink>
      </div>
    </div>
  );
}

/* ---------- A picture that opens out of the paper, and settles back into it ---------- */

/** `settled` is when the words beside it are clear; `passes`, when each next thing beside it comes up. */
type Opening = { art: { w: number; h: number }; wide: Stop[]; tall: Stop[]; settled: number; passes?: [number, number][] };

function Opens({ of, className, label, picture, children }: { of: Opening; className: string; label: string; picture: ReactNode; children: ReactNode }) {
  const run = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  useScrollProgress(run, p => {
    const el = stage.current;
    if (!el) return;
    showPicture(el, of.art, isUpright(el) ? of.tall : of.wide, isStill() ? of.settled : p);
    // The words wait behind the picture until it is wide enough to hide them.
    el.dataset.open = String(isStill() || p >= of.wide[2].at - 0.01);
    const { passes } = of;
    const track = el.querySelector<HTMLElement>("[data-track]");
    if (!track || !passes) return;
    const gone = isStill() ? p * passes.length : passes.reduce((sum, [from, to]) => sum + ease(clamp((p - from) / (to - from))), 0);
    track.style.transform = `translate3d(0, ${(-100 * gone) / (passes.length + 1)}%, 0)`;
    // On a wide screen the name leaves with the first piece; upright, it stands above the painting.
    const name = el.querySelector<HTMLElement>("h2")!;
    name.style.transform = isUpright(el) ? "none" : `translate3d(0, ${-gone * el.clientHeight}px, 0)`;
  });
  return (
    <section className={`muraqqa-run ${className}`} ref={run} aria-labelledby={label}>
      <div className="muraqqa-stage muraqqa-paper" ref={stage}>
        {children}
        <div className="muraqqa-pane" data-pane>{picture}</div>
      </div>
    </section>
  );
}

/** First only the mask, as if seen through a screen; then the room, and all of her. */
const MASK: Opening = {
  settled: 0.9,
  art: { w: 1672, h: 941 },
  wide: [
    { at: 0, pane: { x: 0, y: 0.5, w: 1, h: 0.34 }, look: { wide: 0.6, x: 0.69, y: 0.345 } },
    { at: 0.06, pane: { x: 0, y: 0.5, w: 1, h: 0.34 }, look: { wide: 0.6, x: 0.69, y: 0.345 } },
    { at: 0.42, pane: FULL, look: { wide: 1, x: 0.56, y: 0.5 } },
    { at: 0.56, pane: FULL, look: { wide: 1, x: 0.56, y: 0.5 } },
    { at: 0.9, pane: { x: 0.5, y: 0.1, w: 0.445, h: 0.8 }, look: { wide: 1, x: 0.685, y: 0.5 } },
  ],
  tall: [
    { at: 0, pane: { x: 0, y: 0.4, w: 1, h: 0.2 }, look: { wide: 0.36, x: 0.688, y: 0.345 } },
    { at: 0.06, pane: { x: 0, y: 0.4, w: 1, h: 0.2 }, look: { wide: 0.36, x: 0.688, y: 0.345 } },
    { at: 0.42, pane: { x: 0, y: 0.27, w: 1, h: 0.73 }, look: { wide: 0.36, x: 0.695, y: 0.5 } },
    { at: 0.56, pane: { x: 0, y: 0.27, w: 1, h: 0.73 }, look: { wide: 0.36, x: 0.695, y: 0.5 } },
    { at: 0.9, pane: { x: 0.058, y: 0.27, w: 0.884, h: 0.4 }, look: { wide: 0.5, x: 0.68, y: 0.4 } },
  ],
};

/** Up the garden to the pavilion; then a new corner of the palace beside each piece. */
const PALACE: Opening = {
  art: { w: 2250, h: 1540 },
  settled: 0.48,
  passes: [[0.54, 0.72], [0.78, 0.96]],
  wide: [
    { at: 0, pane: { x: 0, y: 0.5, w: 1, h: 0.34 }, look: { wide: 0.9, x: 0.5, y: 0.85 } },
    { at: 0.03, pane: { x: 0, y: 0.5, w: 1, h: 0.34 }, look: { wide: 0.9, x: 0.5, y: 0.85 } },
    { at: 0.2, pane: FULL, look: { wide: 0.78, x: 0.5, y: 0.6 } },
    { at: 0.32, pane: FULL, look: { wide: 0.5, x: 0.5, y: 0.34 } },
    { at: 0.48, pane: { x: 0.055, y: 0.1, w: 0.42, h: 0.8 }, look: { wide: 0.32, x: 0.5, y: 0.42 } },
    { at: 0.54, pane: { x: 0.055, y: 0.1, w: 0.42, h: 0.8 }, look: { wide: 0.32, x: 0.5, y: 0.42 } },
    { at: 0.72, pane: { x: 0.055, y: 0.1, w: 0.42, h: 0.8 }, look: { wide: 0.25, x: 0.13, y: 0.5 } },
    { at: 0.78, pane: { x: 0.055, y: 0.1, w: 0.42, h: 0.8 }, look: { wide: 0.25, x: 0.13, y: 0.5 } },
    { at: 0.96, pane: { x: 0.055, y: 0.1, w: 0.42, h: 0.8 }, look: { wide: 0.25, x: 0.87, y: 0.36 } },
  ],
  tall: [
    { at: 0, pane: { x: 0, y: 0.4, w: 1, h: 0.2 }, look: { wide: 0.6, x: 0.5, y: 0.85 } },
    { at: 0.03, pane: { x: 0, y: 0.4, w: 1, h: 0.2 }, look: { wide: 0.6, x: 0.5, y: 0.85 } },
    { at: 0.2, pane: { x: 0, y: 0.19, w: 1, h: 0.81 }, look: { wide: 0.36, x: 0.5, y: 0.6 } },
    { at: 0.32, pane: { x: 0, y: 0.19, w: 1, h: 0.81 }, look: { wide: 0.3, x: 0.5, y: 0.36 } },
    { at: 0.48, pane: { x: 0.058, y: 0.19, w: 0.884, h: 0.26 }, look: { wide: 0.4, x: 0.5, y: 0.34 } },
    { at: 0.54, pane: { x: 0.058, y: 0.19, w: 0.884, h: 0.26 }, look: { wide: 0.4, x: 0.5, y: 0.34 } },
    { at: 0.72, pane: { x: 0.058, y: 0.19, w: 0.884, h: 0.26 }, look: { wide: 0.32, x: 0.16, y: 0.48 } },
    { at: 0.78, pane: { x: 0.058, y: 0.19, w: 0.884, h: 0.26 }, look: { wide: 0.32, x: 0.16, y: 0.48 } },
    { at: 0.96, pane: { x: 0.058, y: 0.19, w: 0.884, h: 0.26 }, look: { wide: 0.32, x: 0.84, y: 0.34 } },
  ],
};
/** Where a keyboard finds each piece. */
const atPiece = (p: number) => ({ onFocus: (e: FocusEvent<HTMLElement>) => toStory(e.currentTarget.closest("section"), isStill() ? (p - 0.5) * 2 : p) });

/* ---------- The Treasury's pieces: the emerald swings on its own ring ---------- */

type Piece = typeof necklace;
const Jewel = ({ p, className, children }: { p: Piece; className: string; children?: ReactNode }) => (
  <Link href={`/product/${p.slug}`} className={`muraqqa-jewel ${className}`}>
    {children ?? <img {...p.hung} alt="" loading="lazy" decoding="async" />}
    <span>{p.name}</span>
    <small>{p.kind}</small>
  </Link>
);

function Necklace() {
  const drop = useRef<HTMLImageElement>(null);
  useSwing(drop);
  return (
    <Jewel p={necklace} className="is-hung">
      {/* One photograph, shown twice: the drop alone, then the necklace it hangs from. */}
      <div className="muraqqa-necklace">
        <img ref={drop} className="is-drop" {...necklace.hung} alt="" />
        <img className="is-chain" {...necklace.hung} alt="" />
      </div>
    </Jewel>
  );
}

export default function HomeAlbum() {
  return (
    <div className="muraqqa" id="collections">
      <HomeHunt />

      <section className="muraqqa-gun" aria-labelledby="home-gun-title">
        <GunTurn />
      </section>

      <Opens
        of={MASK}
        className="muraqqa-mask"
        label="home-masquerade-title"
        picture={
          <>
            <div className="muraqqa-camera" data-camera>
              <img src="/campaigns/masquerade/cinema/opening-v1.webp" width="1672" height="941" loading="lazy" decoding="async" alt="A guest in the Masquerade frame, its black lace rising past her temples, in a candlelit palace corridor" />
            </div>
            {/* The same title in white, seen only where the picture is behind it. */}
            <p className="muraqqa-name" aria-hidden="true">The Masquerade</p>
          </>
        }
      >
        <h2 className="muraqqa-name" id="home-masquerade-title">The Masquerade</h2>
        <div className="muraqqa-story" onFocus={e => toStory(e.currentTarget.closest("section"))}>
          <p>In the old palaces, carved stone screens let the women of the court watch without being seen. The Masquerade is worn the same way.</p>
          <HouseLink to="/collection/masquerade">Enter the collection</HouseLink>
        </div>
      </Opens>

      <Opens
        of={PALACE}
        className="muraqqa-palace"
        label="home-treasury-title"
        picture={
          <div className="muraqqa-camera" data-camera>
            <img src="/home/paintings/palace.webp" width="2250" height="1540" loading="lazy" decoding="async" alt="An Indian painting: a white palace, its terraces and flower gardens running down to a river" />
          </div>
        }
      >
        <div className="muraqqa-jewels">
          <h2 className="muraqqa-name" id="home-treasury-title">The Treasury</h2>
          <div className="muraqqa-window"><div className="muraqqa-track" data-track>
            <div {...atPiece(0.51)}><Necklace /></div>
            <div {...atPiece(0.75)}><Jewel p={frame} className="is-frame" /></div>
            <div {...atPiece(1)}>
              <Jewel p={ring} className="is-ring" />
              <HouseLink to="/retail">Shop the pieces</HouseLink>
            </div>
          </div></div>
        </div>
      </Opens>
    </div>
  );
}
