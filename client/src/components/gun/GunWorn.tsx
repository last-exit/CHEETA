import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { responsiveImage } from "@/lib/responsiveImage";
import { CURTAIN, riseLines, useGunMotion } from "./gunMotion";
import "./GunWorn.css";

/**
 * Three of the campaign photographs of Maharajah, from closest to farthest:
 * the face, the whole figure, the courtyard. `rate` is how far each drifts
 * against the scroll, in shares of the screen's height.
 */
const PHOTOS = [
  {
    id: "close",
    src: "/gun/worn/close-1920.webp",
    width: 1920,
    height: 1080,
    sizes: "(max-width: 767px) 100vw, 62vw",
    rate: 0.04,
    alt: "Maharajah worn under a gold turban with a jewelled sarpech, the octagonal rims level with the eyes",
  },
  {
    id: "figure",
    src: "/gun/worn/figure-810.webp",
    width: 810,
    height: 1080,
    sizes: "(max-width: 767px) 64vw, 26vw",
    rate: 0.16,
    alt: "The same man standing in a courtyard of white cusped arches, a gold shawl over one shoulder",
  },
  {
    id: "courtyard",
    src: "/gun/worn/courtyard-1280.webp",
    width: 1920,
    height: 1080,
    sizes: "(max-width: 767px) 80vw, 40vw",
    rate: 0.26,
    alt: "Seen from farther back, his shawl lifting in the wind between the marble columns",
  },
] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - Math.pow(1 - v, 3);

/**
 * The second room: Maharajah worn. The campaign photographs set out like a
 * spread in an album, nearest first: the face fills the right of the page, the
 * figure and the courtyard step back below it. The camera pulls away here so
 * the next room can come close to the frame itself.
 */
export default function GunWorn() {
  const root = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Arriving: the words rise line by line, and a curtain lifts off each
  // photograph from its foot, the picture itself holding still behind it.
  useGunMotion(
    root,
    (motion, el) => {
      riseLines(motion, el.querySelector(".gun-worn-words h2"), { start: "top 86%" });
      riseLines(motion, el.querySelector(".gun-worn-words p"), { start: "top 90%", delay: 0.3, stagger: 0.07 });
      for (const figure of Array.from(el.querySelectorAll(".gun-worn-photo"))) {
        motion.gsap
          .timeline({ scrollTrigger: { trigger: figure, start: "top 94%", once: true } })
          .from(figure.querySelector(".gun-worn-veil"), { yPercent: 100, duration: 1.8, ease: CURTAIN })
          .from(figure.querySelector(".gun-worn-pane"), { yPercent: -100, duration: 1.8, ease: CURTAIN }, 0);
      }
    },
    [reduced]
  );

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const shots = PHOTOS.map(photo => {
      const frame = el.querySelector<HTMLElement>(`[data-photo="${photo.id}"]`)!;
      return { photo, frame, image: frame.querySelector<HTMLElement>("img")! };
    });

    /** The one driver: the section's pass across the screen → each photograph's drift and settle. */
    const render = (p: number) => {
      const vh = window.innerHeight;
      // On a phone the pictures are stacked, so they drift less.
      const reach = window.innerWidth < 768 ? 0.35 : 1;
      for (const { photo, frame, image } of shots) {
        frame.style.transform = `translate3d(0, ${(0.5 - p) * photo.rate * reach * vh}px, 0)`;
        // Each picture arrives a little close and settles to its own framing.
        const top = frame.getBoundingClientRect().top;
        const settle = ease(clamp(1 - top / vh));
        image.style.transform = `scale(${1.1 - 0.1 * settle})`;
      }
    };
    render(0);
    let kill = () => {};
    let cancelled = false;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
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
  }, [reduced]);

  return (
    <section ref={root} className="gun-worn" data-chrome="paper" aria-labelledby="gun-worn-title">
      <header className="gun-worn-words">
        <h2 id="gun-worn-title">Maharajah, worn.</h2>
        <p>Under a gold turban and its jewelled sarpech, in a courtyard of white arches.</p>
      </header>
      {PHOTOS.map(photo => (
        <figure key={photo.id} className="gun-worn-photo" data-photo={photo.id}>
          <span className="gun-worn-veil">
            <span className="gun-worn-pane">
              <img
                {...responsiveImage(photo.src, photo.sizes)}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
              />
            </span>
          </span>
        </figure>
      ))}
    </section>
  );
}
