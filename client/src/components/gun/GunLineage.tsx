import { Fragment, useEffect, useMemo, useRef } from "react";
import ArchNiche from "@/components/ArchNiche";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { CREDIT, CUT, FOLIOS, LINEAGE, MEADOW_ANIMALS, STILL_SIZE, STILLS, labelLine } from "@/lib/gunLineage";
import { PLACEHOLDER, placeholder } from "@/lib/placeholders";
import { responsiveImage } from "@/lib/responsiveImage";
import GoldVine from "./GoldVine";
import Meadow, { Gutter, meadowItems } from "./Meadow";
import { breeze, riseLines, SETTLE, useGunMotion } from "./gunMotion";
import "./GunLineage.css";

type PieceKey = keyof typeof LINEAGE;
type Folio = (typeof FOLIOS)[number];

/** How many pixels the album travels for each pixel scrolled. */
const SPEED = 1.25;

/** Shah Jahan's shamsa (The Met, 55.121.10.39, CC0), crowning every plate. */
const SHAMSA = "/gun/ornament/shamsa.webp";

/** A real piece, lifted off its museum ground if there is a cut-out, else mounted. */
function Piece({ piece, cut }: { piece: PieceKey; cut?: keyof typeof CUT }) {
  const p = LINEAGE[piece];
  const image = cut
    ? { src: CUT[cut].src, width: CUT[cut].width, height: CUT[cut].height }
    : {
        src: p.small,
        srcSet: `${p.small.replace("-1200.webp", "-700.webp")} 700w, ${p.small} 1200w, ${p.src} 2400w`,
        sizes: "(max-width: 767px) 88vw, 50vh",
        width: p.width,
        height: p.height,
      };
  return (
    <span className="lin-object" data-cut={cut ? "" : undefined} data-piece={piece}>
      <img {...image} alt={p.alt} loading="lazy" decoding="async" style={cut ? undefined : placeholder(p.src)} />
    </span>
  );
}

/** Part of a still life enlarged in an octagonal loupe, the shape of the lens. */
function Detail({ src, x, y, zoom, travel }: { src: string; x: number; y: number; zoom: number; travel: boolean }) {
  return (
    <span className="lin-detail" aria-hidden="true">
      <span className="lin-detail-glass">
        <img
          {...responsiveImage(src, "(max-width: 767px) 420px, 720px")}
          width={STILL_SIZE.width}
          height={STILL_SIZE.height}
          alt=""
          // Lazy loading never fires for a picture clipped inside the moving
          // album, so there it loads at once; in a column it waits its turn.
          loading={travel ? "eager" : "lazy"}
          fetchPriority="low"
          decoding="async"
          style={{
            width: `${zoom * 100}%`,
            left: `${50 - (x / STILL_SIZE.width) * zoom * 100}%`,
            top: `${50 - (y / STILL_SIZE.width) * zoom * 100}%`,
          }}
        />
      </span>
    </span>
  );
}

function Maharajah({ folio, travel }: { folio: Folio; travel: boolean }) {
  if ("still" in folio) {
    const still = STILLS[folio.still];
    return (
      <span className="lin-maharajah lin-still" data-product>
        <img
          {...responsiveImage(still.src, "(max-width: 767px) 80vw, 40vh")}
          style={placeholder(still.src)}
          alt={still.alt}
          width={STILL_SIZE.width}
          height={STILL_SIZE.height}
          loading="lazy"
          decoding="async"
        />
        {"detail" in folio && <Detail src={still.src} {...folio.detail} travel={travel} />}
      </span>
    );
  }
  const image = "film" in folio ? folio.film : folio.portrait;
  return (
    <span className="lin-maharajah lin-arch" data-product>
      <ArchNiche
        src={responsiveImage(image.src, "30vh").src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        placeholder={PLACEHOLDER[image.src]}
        ornate
      />
    </span>
  );
}

/** A small gilt rosette between two fine rules, above each line. */
function Divider() {
  return (
    <span className="lin-divider" aria-hidden="true">
      <svg viewBox="-12 -12 24 24" focusable="false">
        {Array.from({ length: 8 }, (_, k) => (
          <ellipse key={k} cy="-5.6" rx="2.1" ry="5.2" transform={`rotate(${k * 45})`} />
        ))}
        <circle r="2.1" />
      </svg>
    </span>
  );
}

/** The museum plaques on the wall under each plate. */
function Plaques({ folio }: { folio: Folio }) {
  const still = "still" in folio ? STILLS[folio.still] : null;
  return (
    <div className="lin-plaques">
      {(folio.pieces as readonly PieceKey[]).map(piece => {
        const p = LINEAGE[piece];
        return (
          <p key={piece} className="lin-plaque">
            <span className="lin-plaque-title">{p.title}</span>
            <span>{labelLine(p)}</span>
            <span className="lin-plaque-credit">
              The Met, {p.accession}. {CREDIT[piece]}
            </span>
            <a className="lin-link" href={p.url} target="_blank" rel="noopener noreferrer">
              The Met’s record<span className="sr-only"> for {p.title} (opens in a new tab)</span>
            </a>
          </p>
        );
      })}
      <p className="lin-plaque lin-plaque-house">
        <span className="lin-plaque-title">Maharajah</span>
        <span>
          {still
            ? `With ${still.pistol}. Campaign still life.`
            : "film" in folio
              ? "From the Gun Collection film."
              : "Campaign portrait."}
        </span>
      </p>
    </div>
  );
}

function Plate({ folio, travel }: { folio: Folio; travel: boolean }) {
  const cuts = "cut" in folio ? (folio.cut as readonly (keyof typeof CUT)[]) : [];
  return (
    <article className="lin-folio" data-layout={folio.layout} aria-labelledby={`lin-line-${folio.id}`}>
      <div className="lin-plate">
        <img className="lin-crown" src={SHAMSA} width={480} height={480} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="lin-margin">
          {(["tl", "tr", "bl", "br"] as const).map(c => (
            <span key={c} className="lin-corner" data-corner={c} aria-hidden="true" />
          ))}
          <div className="lin-field">
            <div className="lin-pieces">
              {(folio.pieces as readonly PieceKey[]).map((piece, i) => (
                <Piece key={piece} piece={piece} cut={cuts[i]} />
              ))}
            </div>
            <div className="lin-words">
              <Divider />
              <h3 className="lin-line" id={`lin-line-${folio.id}`}>
                <span className="lin-line-mask">
                  <span className="lin-line-rise">{folio.line}</span>
                </span>
              </h3>
            </div>
            <Maharajah folio={folio} travel={travel} />
          </div>
        </div>
      </div>
      <Plaques folio={folio} />
    </article>
  );
}

/**
 * Scene 3, the lineage. A paper room sprinkled with gold, where an album of
 * real Mughal and Rajput treasures passes by, each plate crowned with Shah
 * Jahan's rosette and set beside Maharajah, over a meadow where the painted
 * cheetah of the Shah Jahan hunt runs after its blackbuck.
 */
export default function GunLineage() {
  const root = useRef<HTMLElement>(null);
  const travel = useMediaQuery("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
  const back = useMemo(() => meadowItems(7, 150, 46, 0.85), []);
  const front = useMemo(() => meadowItems(19, 90, 0), []);

  useEffect(() => {
    const el = root.current;
    if (!el || !travel) return;
    const track = el.querySelector<HTMLElement>(".lin-track")!;
    const meadowBack = el.querySelector<HTMLElement>(".lin-meadow-back")!;
    const meadowFront = el.querySelector<HTMLElement>(".lin-meadow-front")!;
    const rule = el.querySelector<HTMLElement>(".lin-progress")!;
    const animals = Array.from(el.querySelectorAll<HTMLElement>("[data-animal]"));
    const plates = Array.from(el.querySelectorAll<HTMLElement>(".lin-folio")).map(folio => ({
      folio,
      pieces: folio.querySelector<HTMLElement>(".lin-pieces")!,
      portrait: folio.querySelector<HTMLElement>(".lin-maharajah")!,
      line: folio.querySelector<HTMLElement>(".lin-line-rise")!,
      centre: 0,
    }));
    let distance = 0;
    let progress = 0;

    const measure = () => {
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      el.style.height = `${distance / SPEED + window.innerHeight}px`;
      meadowBack.style.width = `${track.scrollWidth * 1.12 + window.innerWidth}px`;
      meadowFront.style.width = `${track.scrollWidth * 1.24 + window.innerWidth}px`;
      for (const p of plates) p.centre = p.folio.offsetLeft + p.folio.offsetWidth / 2;
    };

    /** The one driver: scroll progress → the album, its plates, the meadow, the chase. */
    const render = (p: number) => {
      progress = p;
      const x = p * distance;
      const vw = window.innerWidth;
      track.style.transform = `translate3d(${-x}px, 0, 0)`;
      meadowBack.style.transform = `translate3d(${-x * 1.12}px, 0, 0)`;
      meadowFront.style.transform = `translate3d(${-x * 1.24}px, 0, 0)`;
      rule.style.transform = `scaleX(${p})`;
      // Each plate as it passes: its treasure sits a little forward of the
      // page and Maharajah a little behind it; its line rises from behind its
      // edge as the plate comes to the middle of the screen.
      for (const plate of plates) {
        const n = Math.max(-1.5, Math.min(1.5, (plate.centre - x - vw / 2) / vw));
        plate.pieces.style.transform = `translate3d(${-n * 26}px, 0, 0)`;
        plate.portrait.style.transform = `translate3d(${n * 14}px, 0, 0)`;
        const rise = Math.min(1, Math.max(0, (0.72 - n) / 0.42));
        plate.line.style.transform = `translate3d(0, ${(1 - rise * rise * (3 - 2 * rise)) * 118}%, 0)`;
      }
      // The cheetah gains on the deer as the album turns; the deer bound.
      const run: Record<string, [number, number, number, number]> = {
        cheetah: [-0.16, 0.5, 170, 5],
        buck: [0.34, 0.7, 230, 16],
        does: [0.54, 0.84, 260, 20],
      };
      for (const a of animals) {
        const [from, to, stride, lift] = run[a.dataset.animal!];
        const ax = (from + (to - from) * p) * vw;
        const ay = -Math.abs(Math.sin((x / stride) * Math.PI)) * lift;
        a.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
      }
    };

    // Keyboard: a link on a page that is off to the side scrolls its page in.
    const onFocus = (event: FocusEvent) => {
      const folio = (event.target as HTMLElement).closest<HTMLElement>(".lin-folio, .lin-intro, .lin-end");
      if (!folio || !distance) return;
      const centre = folio.offsetLeft + folio.offsetWidth / 2 - window.innerWidth / 2;
      const p = Math.min(1, Math.max(0, centre / distance));
      if (Math.abs(p - progress) < 0.002) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + p * (el.offsetHeight - window.innerHeight), behavior: "instant" as ScrollBehavior });
    };
    el.addEventListener("focusin", onFocus);

    let kill = () => {};
    let cancelled = false;
    measure();
    render(0);
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.addEventListener("refreshInit", measure);
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: self => render(self.progress),
        onRefresh: self => render(self.progress),
      });
      // Pictures arriving late change the album's length.
      const images = Array.from(track.querySelectorAll("img")).filter(i => !i.complete);
      images.forEach(i => i.addEventListener("load", () => ScrollTrigger.refresh(), { once: true }));
      kill = () => {
        trigger.kill();
        ScrollTrigger.removeEventListener("refreshInit", measure);
      };
    });
    return () => {
      cancelled = true;
      kill();
      el.removeEventListener("focusin", onFocus);
      el.style.height = "";
      track.style.transform = "";
      for (const plate of plates) {
        plate.pieces.style.transform = "";
        plate.portrait.style.transform = "";
        plate.line.style.transform = "";
      }
    };
  }, [travel]);

  // The room's title rises as it comes into view; on a phone, where the album
  // is a column, each plate's line rises as it is reached. The painted
  // flowers of the meadow and the gutters stir in a breeze.
  useGunMotion(
    root,
    (motion, el) => {
      riseLines(motion, el.querySelector("#lin-title"), { start: "top 85%" });
      if (!travel) {
        for (const line of Array.from(el.querySelectorAll(".lin-line-rise"))) {
          motion.gsap.from(line, { yPercent: 118, duration: 1.35, ease: SETTLE, scrollTrigger: { trigger: line.parentElement, start: "top 90%", once: true } });
        }
      }
      return breeze(motion, el, Array.from(el.querySelectorAll<HTMLElement>(".meadow-item:has(img), .lin-gutter img")));
    },
    [travel]
  );

  return (
    <section ref={root} className="lin" data-chrome="paper" aria-labelledby="lin-title" data-scroll="pin" data-travel={travel || undefined}>
      <div className="lin-stage">
        <div className="lin-room" aria-hidden="true" />
        <Meadow items={back} className="lin-meadow-back" />
        <div className="lin-chase" aria-hidden="true">
          {(["cheetah", "buck", "does"] as const).map(name => (
            <img
              key={name}
              data-animal={name}
              className={`lin-animal lin-animal-${name}`}
              src={MEADOW_ANIMALS[name].src}
              width={MEADOW_ANIMALS[name].width}
              height={MEADOW_ANIMALS[name].height}
              alt=""
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
        <div className="lin-track">
          <div className="lin-intro">
            <GoldVine className="lin-vine" seed={0.4} />
            <div className="lin-intro-words">
              <h2 id="lin-title">Pieces from The Met, hung beside Maharajah.</h2>
            </div>
          </div>
          {FOLIOS.map((folio, i) => (
            <Fragment key={folio.id}>
              <Gutter seed={i * 31 + 5} />
              <Plate folio={folio} travel={travel} />
            </Fragment>
          ))}
          <Gutter seed={211} />
          <div className="lin-end">
            <p className="lin-credit">
              Works from The Metropolitan Museum of Art, shown under its Open Access policy.
            </p>
            <GoldVine className="lin-vine" seed={2.1} />
          </div>
        </div>
        <Meadow items={front} className="lin-meadow-front" />
        <span className="lin-progress" aria-hidden="true" />
      </div>
    </section>
  );
}
