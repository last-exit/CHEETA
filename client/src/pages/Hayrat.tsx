import { useEffect, useRef, type CSSProperties } from "react";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import { InformationFooter } from "@/components/HouseFooter";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import "./Hayrat.css";

const HAYRAT_SITE = "https://fine-arts.hayratdubai.com/";

/** The ten descents of Vishnu, in order, as Hayrat's catalogue lists them. */
const LEAVES = [
  ["matsya", "Matsya", "the fish"],
  ["kurma", "Kurma", "the tortoise"],
  ["varaha", "Varaha", "the boar"],
  ["narasimha", "Narasimha", "the man-lion"],
  ["vamana", "Vamana", "the dwarf"],
  ["parashurama", "Parashurama", "with his axe"],
  ["rama", "Rama", "bow in hand"],
  ["krishna", "Krishna", "with his flute"],
  ["buddha", "Buddha", "in meditation"],
  ["kalki", "Kalki", "yet to come"],
] as const;

/** Silver and glass; `h` is the height of each in centimetres, from the catalogue. */
const SHELF = [
  { src: "ewer", w: 700, height: 972, h: 38, name: "Ewer", from: "Mughal India, 18th century" },
  { src: "bottle", w: 544, height: 1320, h: 20, name: "Glass bottle", from: "North India, 18th to 19th century" },
  { src: "qashqool", w: 700, height: 436, h: 17, name: "Kashkul", from: "Kashmir, 1800s" },
  { src: "sprinkler", w: 700, height: 1897, h: 38, name: "Rosewater sprinkler", from: "Awadh, 1800s" },
  { src: "paan-dan", w: 700, height: 687, h: 13.5, name: "Betel box", from: "Probably Hyderabad, 18th century" },
  { src: "teapot", w: 700, height: 803, h: 17.5, name: "Teapot", from: "Kashmir, 1800s" },
  { src: "gulab-pash", w: 460, height: 1746, h: 29, name: "Rosewater sprinkler", from: "Cuttack, 1800s" },
];

/** What hangs on the wall, in centimetres: from the middle of the screen, and from its top. */
const WALL = [
  { src: "carpet", w: 1400, height: 1649, x: -326, y: 50, cm: 322, alt: "An indigo Agra carpet of the 1800s, hung from a rail" },
  { src: "cats-dhurrie", w: 886, height: 1600, x: 22, y: 166, cm: 118, alt: "A yellow-bordered cotton dhurrie with three spotted animals, early 1900s" },
  { src: "saif-khan", w: 1300, height: 1886, x: 176, y: 178, cm: 22, alt: "Saiyyed Saif Khan Barha within a border of flowers, Mughal, 17th century" },
  { src: "elephant", w: 1400, height: 1097, x: 214, y: 186, cm: 31, alt: "An elephant and rider drawn in calligraphy, Deccan, 18th century" },
  { src: "warrior", w: 1200, height: 1500, x: 262, y: 182, cm: 23, alt: "A warrior in chainmail on horseback, Mewar" },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const cm = (n: number) => `calc(var(--cm) * ${n})`;

/**
 * Hayrat, the Dubai gallery of Eisa Saidi's father. Its largest and smallest
 * things hang on one wall at their true sizes; scrolling walks the visitor up
 * to the smallest. Every picture and measurement is from Hayrat's catalogue.
 */
export default function Hayrat() {
  const room = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const el = room.current;
    if (!el || reduced) return;
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const wall = q(".hy-wall");
    const small = q(".hy-small");
    const words = q(".hy-words");
    const leaves = q(".hy-leaves");
    const list = q(".hy-leaves ol");
    el.dataset.live = "";
    let from = { x: 0, y: 0 };
    let to = { x: 0, y: 0 };
    let zoom = 1;
    let frame = 0;
    const measure = () => {
      from = { x: small.offsetLeft, y: small.offsetTop };
      to = { x: list.offsetLeft + leaves.offsetLeft, y: list.offsetTop + leaves.offsetTop };
      zoom = list.offsetWidth / small.offsetWidth;
    };
    const render = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const p = clamp(-box.top / (box.height - window.innerHeight));
      const e = smooth(clamp((p - 0.08) / 0.7));
      const s = Math.exp(Math.log(zoom) * e);
      // Walk straight at the ten leaves: they grow in place and end where the
      // full-size ones are waiting.
      const t = zoom === 1 ? 0 : (s - 1) / (zoom - 1);
      const x = from.x + (to.x - from.x) * t - from.x * s;
      const y = from.y + (to.y - from.y) * t - from.y * s;
      wall.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      words.style.opacity = String(1 - smooth(clamp((p - 0.06) / 0.14)));
      const arrive = smooth(clamp((p - 0.76) / 0.08));
      leaves.style.opacity = String(arrive);
      leaves.style.visibility = arrive > 0 ? "visible" : "hidden";
      wall.style.visibility = arrive === 1 ? "hidden" : "visible";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const resize = () => {
      measure();
      schedule();
    };
    measure();
    render();
    const sizes = new ResizeObserver(resize);
    sizes.observe(list);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      delete el.dataset.live;
      for (const node of [wall, words, leaves]) node.removeAttribute("style");
    };
  }, [reduced]);

  return (
    <main className="hy">
      <CheetahBar tone="dark" />
      <HeaderWordmark />

      <section ref={room} className="hy-room" aria-labelledby="hayrat-title">
        <div className="hy-stage">
          <div className="hy-wall">
            {WALL.map(piece => (
              <img
                key={piece.src}
                className={`hy-${piece.src}`}
                src={`/hayrat/wall/${piece.src}.webp`}
                alt={piece.alt}
                width={piece.w}
                height={piece.height}
                fetchPriority={piece.src === "carpet" ? "high" : undefined}
                style={{ "--x": cm(piece.x), top: cm(piece.y), width: cm(piece.cm) } as CSSProperties}
              />
            ))}
            <div className="hy-small hy-grid" aria-hidden="true">
              {LEAVES.map(([file]) => (
                <img key={file} src={`/hayrat/leaves/${file}.webp`} alt="" width={760} height={516} />
              ))}
            </div>
          </div>
          <div className="hy-words">
            <h1 id="hayrat-title">
              <img src="/hayrat/hayrat-wordmark.webp" alt="Hayrat" />
            </h1>
            <p>
              The word means wonder in Urdu. It is the gallery of Eisa Saidi’s father, and everything on this wall hangs
              at its true size.
            </p>
          </div>
          <div className="hy-leaves">
            <h2>Ten paintings, each smaller than a playing card</h2>
            <ol className="hy-grid">
              {LEAVES.map(([file, name, what]) => (
                <li key={file}>
                  <img src={`/hayrat/leaves/${file}.webp`} alt="" width={760} height={516} />
                  <span>
                    <b>{name}</b> {what}
                  </span>
                </li>
              ))}
            </ol>
            <p>The ten descents of Vishnu. Kangra, 1800s, gouache on paper, each leaf 7.8 × 6 cm.</p>
          </div>
        </div>
      </section>

      <section className="hy-paintings" aria-label="Two paintings">
        <figure>
          <img src="/hayrat/wall/saif-khan.webp" alt="A nobleman in a saffron turban with a red staff, set in a wide border of flowers" width={1300} height={1886} loading="lazy" decoding="async" />
          <figcaption>
            <b>Saiyyed Saif Khan Barha</b>
            A noble of Emperor Jahangir’s court. 17th century, gouache and gold, 33 × 22 cm.
          </figcaption>
        </figure>
        <figure>
          <img src="/hayrat/wall/warrior.webp" alt="A rider in grey chainmail on a dark horse in a pink and white coat, against green" width={1200} height={1500} loading="lazy" decoding="async" />
          <figcaption>
            <b>Warrior on horseback</b>
            Mewar, late 18th to early 19th century, gouache on paper, 28 × 23 cm.
          </figcaption>
        </figure>
      </section>

      <section className="hy-silver" aria-labelledby="hy-silver-title">
        <h2 id="hy-silver-title">Silver and glass, to the same scale</h2>
        <ul>
          {SHELF.map(piece => (
            <li key={piece.src}>
              <img
                src={`/hayrat/silver/${piece.src}.webp`}
                alt=""
                width={piece.w}
                height={piece.height}
                loading="lazy"
                decoding="async"
                style={{ height: `calc(var(--scm) * ${piece.h})` }}
              />
              <p>
                <b>{piece.name}</b>
                {piece.from}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="hy-visit" aria-labelledby="hy-visit-title">
        <img src="/hayrat/wall/gallery.webp" alt="The gallery’s front desk, the name Hayrat lit on the wall behind it" width={1635} height={842} loading="lazy" decoding="async" />
        <div>
          <h2 id="hy-visit-title">Gallery 3, Al Khayat Avenue, Al Quoz 1, Dubai</h2>
          <p>
            Naved Saidi keeps the paintings, carpets and silver. His partner Zaheer Ansari keeps the coloured gemstones
            beside them.
          </p>
          <a href={HAYRAT_SITE} className="house-cartouche" target="_blank" rel="noopener noreferrer">
            Visit Hayrat Fine Arts
          </a>
        </div>
      </section>

      <InformationFooter lace={false} tone="paper" />
    </main>
  );
}
