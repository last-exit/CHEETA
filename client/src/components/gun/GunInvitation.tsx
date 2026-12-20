import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Lace from "@/components/Lace";
import { CHEETA_EMAIL, CHEETA_PHONE_DISPLAY, CHEETA_PHONE_HREF } from "@/lib/cheetaContact";
import { responsiveImage } from "@/lib/responsiveImage";
import { arrive, breeze, riseLines, useGunMotion } from "./gunMotion";
import "./GunInvitation.css";

/** The Davis Album flowers (CC0), gilded in the house golds for the night. */
const GOLD = {
  rose: [658, 649],
  tulip: [471, 649],
  iris: [444, 630],
  hyacinth: [308, 649],
  anemone: [296, 626],
} as const;
type Flower = keyof typeof GOLD;

function GoldFlower({ flower, className = "", style }: { flower: Flower; className?: string; style?: React.CSSProperties }) {
  return (
    <img
      className={`gun-invite-flower ${className}`.trim()}
      src={`/gun/garden/${flower}-gold.webp`}
      width={GOLD[flower][0]}
      height={GOLD[flower][1]}
      alt=""
      loading="lazy"
      decoding="async"
      style={style}
    />
  );
}

/** A toran: a gold cord hung in three swags, sprays at its knots, a drop at each dip. */
const SWAGS = 3;
const DIP = 0.62; // of the garland's height
const KNOTS: Flower[] = ["rose", "tulip", "iris", "rose"];
const ALONG: Flower[] = ["anemone", "rose", "anemone"];

function Garland() {
  const cord = Array.from({ length: SWAGS }, (_, s) => {
    const x0 = (s / SWAGS) * 1000;
    const x1 = ((s + 1) / SWAGS) * 1000;
    return `M${x0} 0Q${(x0 + x1) / 2} ${DIP * 2 * 100} ${x1} 0`;
  }).join("");
  return (
    <div className="gun-invite-garland" aria-hidden="true">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" focusable="false">
        <path d={cord} vectorEffect="non-scaling-stroke" />
        <path d={cord} vectorEffect="non-scaling-stroke" transform="translate(0 3)" />
      </svg>
      {KNOTS.map((flower, k) => (
        <span key={`k${k}`} className="gun-invite-knot" style={{ left: `${(k / SWAGS) * 100}%` }}>
          <GoldFlower flower={flower} />
        </span>
      ))}
      {Array.from({ length: SWAGS }, (_, s) =>
        ALONG.map((flower, i) => {
          const t = (i + 1) / (ALONG.length + 1);
          const depth = DIP * (1 - (2 * t - 1) ** 2);
          return (
            <span
              key={`a${s}${i}`}
              className="gun-invite-bead"
              style={{ left: `${((s + t) / SWAGS) * 100}%`, top: `${depth * 100}%`, ["--tilt" as string]: `${(t - 0.5) * -50}deg` }}
            >
              <GoldFlower flower={flower} />
            </span>
          );
        })
      )}
      {Array.from({ length: SWAGS }, (_, s) => (
        <span key={`d${s}`} className="gun-invite-drop" style={{ left: `${((s + 0.5) / SWAGS) * 100}%`, top: `${DIP * 100}%` }}>
          <GoldFlower flower="hyacinth" />
        </span>
      ))}
    </div>
  );
}

function Growth({ side }: { side: "left" | "right" }) {
  const plants: Array<[Flower, number, number]> = [
    ["hyacinth", 0.5, -2],
    ["iris", 1, 4],
    ["rose", 0.62, 13],
    ["tulip", 0.8, 22],
    ["anemone", 0.46, 31],
  ];
  return (
    <div className={`gun-invite-growth gun-invite-growth-${side}`} aria-hidden="true">
      {plants.map(([flower, scale, x], i) => (
        <GoldFlower
          key={flower}
          flower={flower}
          style={{
            [side]: `${x}%`,
            height: `calc(var(--grow-h) * ${scale})`,
            transitionDelay: `${i * 90}ms`,
            ...(side === "right" ? { transform: "scaleX(-1)" } : {}),
          }}
        />
      ))}
    </div>
  );
}

/**
 * Scene 5, the invitation. A garden in gold on the album's paper: a garland hung from the
 * top, flowers growing in from the corners, the invitation to the showroom
 * between them; then the way on to the Masquerade.
 */
export default function GunInvitation() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.in = "";
          seen.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  // The invitation is spoken as the garden comes in: the label, then the
  // title line by line, then the way to book. The gold flowers stir.
  useGunMotion(root, (motion, el) => {
    arrive(motion, Array.from(el.querySelectorAll(".gun-invite-label")), { start: "top 70%", trigger: el });
    riseLines(motion, el.querySelector("#gun-invite-title"), { start: "top 70%", delay: 0.2, trigger: el });
    arrive(motion, Array.from(el.querySelectorAll(".gun-invite-cta, .gun-invite-contact")), { start: "top 70%", delay: 0.75, trigger: el });
    return breeze(motion, el, Array.from(el.querySelectorAll<HTMLElement>(".gun-invite-growth img")), 1.1);
  });
  const still = responsiveImage("/stills/masquerade-still-2.jpg", "(max-width: 767px) 40vw, 300px");

  return (
    <>
      <section
        ref={root}
        className="gun-invite"
        data-chrome="paper"
        data-campaign-chapter="the-showroom"
        aria-labelledby="gun-invite-title"
      >
        <Garland />
        <Growth side="left" />
        <Growth side="right" />
        <div className="gun-invite-words">
          <p className="gun-invite-label">The Gun Collection is shown only at our showroom</p>
          <h2 id="gun-invite-title">See Maharajah in person</h2>
          <Link href="/contact?collection=barrel" className="house-cartouche gun-invite-cta">
            Book a visit
          </Link>
          <p className="gun-invite-contact">
            <a href={CHEETA_PHONE_HREF}>{CHEETA_PHONE_DISPLAY}</a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${CHEETA_EMAIL}`}>{CHEETA_EMAIL}</a>
          </p>
        </div>
      </section>
      <nav id="collection-next" className="gun-next" data-chrome="paper" aria-label="Next collection">
        <Link href="/collection/masquerade" className="gun-next-link">
          <span className="gun-next-label">Next</span>
          <span className="gun-next-title">
            <span className="house-cartouche">The Masquerade</span>
          </span>
          <span className="gun-next-still" aria-hidden="true">
            <img {...still} alt="" width={810} height={1013} loading="lazy" decoding="async" />
          </span>
        </Link>
        {/* The seam to the close: the house's gold clasp on the gilt rule. */}
        <Lace hang="down" className="lace-below" />
      </nav>
    </>
  );
}
