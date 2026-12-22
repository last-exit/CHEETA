import { useEffect, useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import "./HomeWorld.css";

/**
 * The garden: a Mughal pleasure garden painted in code (scripts/painting),
 * kept as one walk of 152 paintings from a morning at the falls to dusk in
 * the pavilion and out to the marble cheetah behind it. Each stretch of the
 * homepage walks one part of it, and a small night card says one thing there.
 */
export const WORLD = {
  count: 152,
  wide: { folder: "/world/1440", width: 1440, height: 810 },
  tall: { folder: "/world/640", width: 640, height: 1136 },
};
const file = (folder: string, i: number) => `${folder}/${String(i).padStart(3, "0")}.webp`;

export default function HomeWorld({
  from,
  to,
  still,
  alt,
  id,
  children,
}: {
  /** The first and last painting of this stretch. */
  from: number;
  to: number;
  /** The painting shown before the walk starts, and when motion is reduced. */
  still: number;
  alt: string;
  id?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const canvas = el.querySelector("canvas")!;
    const pen = canvas.getContext("2d");
    if (!pen) return;
    const total = to - from + 1;
    const frames: (HTMLImageElement | null)[] = new Array(total).fill(null);
    let set = WORLD.wide;
    let run = 0;
    let wanted = false;
    let visible = false;
    let raf = 0;
    let at = -1;
    let painted = "";

    // The ends first, then halving the gaps, so a near painting is soon there.
    const order: number[] = [];
    const seen = new Set<number>();
    const add = (i: number) => !seen.has(i) && (seen.add(i), order.push(i));
    add(0);
    add(total - 1);
    for (let step = 16; step >= 1; step /= 2) for (let i = 0; i < total; i += step) add(i);

    const load = () => {
      const mine = ++run;
      let next = 0;
      const pump = () => {
        if (mine !== run) return;
        const i = order[next++];
        if (i === undefined) return;
        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          if (mine !== run) return;
          frames[i] = image;
          painted = "";
          wake();
          pump();
        };
        image.onerror = pump;
        image.src = file(set.folder, from + i);
      };
      for (let k = 0; k < 6; k++) pump();
    };
    const near = (i: number) => {
      for (let d = 0; d < total; d++) {
        if (frames[i - d]) return i - d;
        if (frames[i + d]) return i + d;
      }
      return -1;
    };
    const draw = (i: number, alpha: number) => {
      const image = frames[i]!;
      const s = Math.max(canvas.width / set.width, canvas.height / set.height);
      const w = set.width * s;
      const h = set.height * s;
      pen.globalAlpha = alpha;
      pen.drawImage(image, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };
    const goal = () => {
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      return Math.min(1, Math.max(0, -r.top / Math.max(1, run))) * (total - 1);
    };
    // One loop: the walk follows the scroll with a little weight behind it.
    const tick = () => {
      raf = 0;
      const target = goal();
      at = at < 0 ? target : at + (target - at) * 0.16;
      if (Math.abs(target - at) < 0.01) at = target;
      const low = Math.floor(at);
      const a = near(low);
      const b = frames[Math.min(total - 1, low + 1)] ? Math.min(total - 1, low + 1) : a;
      if (a >= 0) {
        // One painting turns into the next quickly, so two are never read at once.
        const t = a === low ? Math.min(1, Math.max(0, (at - low - 0.35) / 0.3)) : 0;
        const mix = t * t * (3 - 2 * t);
        const key = `${a}:${b}:${mix.toFixed(2)}`;
        if (key !== painted) {
          painted = key;
          draw(a, 1);
          if (mix > 0.01 && b !== a) draw(b, mix);
          canvas.dataset.ready = "";
        }
      }
      if (at !== target) wake();
    };
    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };
    const size = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      painted = "";
      const right = canvas.clientWidth / canvas.clientHeight < 0.9 ? WORLD.tall : WORLD.wide;
      if (right !== set) {
        set = right;
        frames.fill(null);
        delete canvas.dataset.ready;
        if (wanted) load();
      }
      wake();
    };

    size();
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || wanted) return;
        wanted = true;
        load();
      },
      { rootMargin: "120% 0px" }
    );
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    approach.observe(el);
    sight.observe(el);
    const resized = new ResizeObserver(size);
    resized.observe(canvas);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      run++;
      cancelAnimationFrame(raf);
      approach.disconnect();
      sight.disconnect();
      resized.disconnect();
      window.removeEventListener("scroll", wake);
    };
  }, [from, to, reduced]);

  return (
    <section ref={root} id={id} className="world" data-home-dark="true" data-still={reduced || undefined}>
      <div className="world-stage">
        <picture>
          <source media="(max-aspect-ratio: 9/10)" srcSet={file(WORLD.tall.folder, still)} />
          <img
            src={file(WORLD.wide.folder, still)}
            width={WORLD.wide.width}
            height={WORLD.wide.height}
            alt={alt}
            loading="lazy"
            decoding="async"
          />
        </picture>
        {!reduced && <canvas aria-hidden="true" />}
      </div>
      <div className="world-walk">{children}</div>
    </section>
  );
}

/** One small night card, held at the middle of the painting for a while. */
export function WorldCard({ children, picture, labelledBy }: { children: ReactNode; picture?: ReactNode; labelledBy?: string }) {
  return (
    <div className="world-stop">
      <article className="world-card" aria-labelledby={labelledBy}>
        {picture && <div className="world-card-picture">{picture}</div>}
        {children}
      </article>
    </div>
  );
}
