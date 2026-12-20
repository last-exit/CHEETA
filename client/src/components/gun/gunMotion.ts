import { useEffect, type DependencyList, type RefObject } from "react";

/**
 * The Gun Collection's motion: things arrive slowly and settle, lines rise from
 * behind their own edge, curtains lift, the garden stirs. Nothing bounces or
 * flashes, and none of it runs when the visitor asks for reduced motion.
 */
export type Motion = {
  gsap: typeof import("gsap")["gsap"];
  ScrollTrigger: typeof import("gsap/ScrollTrigger")["ScrollTrigger"];
  SplitText: typeof import("gsap/SplitText")["SplitText"];
};

/** An arrival that slows to rest. */
export const SETTLE = "expo.out";
/** A curtain or a gilt line: unhurried at both ends. */
export const CURTAIN = "power3.inOut";

let loading: Promise<Motion> | null = null;
export function loadMotion() {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]).then(
    ([{ gsap }, { ScrollTrigger }, { SplitText }]) => {
      gsap.registerPlugin(ScrollTrigger, SplitText);
      return { gsap, ScrollTrigger, SplitText };
    }
  );
  return loading;
}

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Runs `setup` once GSAP has loaded, inside a context scoped to `root`, so all
 * it made is undone when the room unmounts. Skipped under reduced motion.
 */
export function useGunMotion(
  root: RefObject<HTMLElement | null>,
  setup: (motion: Motion, el: HTMLElement) => void | (() => void),
  deps: DependencyList = []
) {
  useEffect(() => {
    const el = root.current;
    if (!el || still()) return;
    let cancelled = false;
    let context: ReturnType<Motion["gsap"]["context"]> | undefined;
    let undo: void | (() => void);
    void loadMotion().then(motion => {
      if (cancelled) return;
      context = motion.gsap.context(() => {
        undo = setup(motion, el);
      }, el);
    });
    return () => {
      cancelled = true;
      undo?.();
      context?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Lines that rise into place from behind their own edge, one after another,
 * the first time they come into view. The text stays whole for screen readers.
 */
export function riseLines(
  { gsap, SplitText }: Motion,
  targets: Element | Element[] | null,
  { start = "top 88%", delay = 0, stagger = 0.09, duration = 1.35, trigger }: { start?: string; delay?: number; stagger?: number; duration?: number; trigger?: Element } = {}
) {
  if (!targets || (Array.isArray(targets) && !targets.length)) return;
  SplitText.create(targets, {
    type: "lines",
    linesClass: "gm-line",
    mask: "lines",
    aria: "none",
    autoSplit: true,
    onSplit: self =>
      gsap.from(self.lines, {
        yPercent: 120,
        duration,
        ease: SETTLE,
        stagger,
        delay,
        scrollTrigger: { trigger: trigger ?? (self.elements[0] as Element), start, once: true },
      }),
  });
}

/** Elements that come up a little and settle as they come into view. */
export function arrive(
  { gsap }: Motion,
  targets: Element[],
  { start = "top 90%", delay = 0, stagger = 0.12, y = 18, trigger }: { start?: string; delay?: number; stagger?: number; y?: number; trigger?: Element } = {}
) {
  if (!targets.length) return;
  const tween = gsap.from(targets, {
    y,
    opacity: 0,
    duration: 1.2,
    ease: SETTLE,
    stagger,
    delay,
    // Once settled, the element is left exactly as its own styles have it.
    clearProps: "transform,opacity",
    scrollTrigger: { trigger: trigger ?? targets[0], start, once: true },
  });
  // Reached by the keyboard before its moment: it arrives at once.
  for (const target of targets) target.addEventListener("focusin", () => tween.progress(1), { once: true });
}

/**
 * A breeze through painted flowers: each sways about its foot at its own pace,
 * and the whole bed leans a little against the scroll, settling when it stops.
 * One function on GSAP's clock, running only while `root` is on screen.
 */
export function breeze({ gsap, ScrollTrigger }: Motion, root: HTMLElement, flowers: HTMLElement[], amplitude = 1.6) {
  if (!flowers.length) return;
  const swaying = flowers.map((el, i) => {
    el.style.transformOrigin = "50% 100%";
    // A fixed spread of periods and phases, so no two stems keep time.
    const period = 4.2 + ((i * 0.618) % 1) * 2.8;
    return { el, speed: (Math.PI * 2) / period, phase: (i * 2.399) % (Math.PI * 2), reach: amplitude * (0.7 + ((i * 0.37) % 1) * 0.6) };
  });
  let lean = 0;
  let velocity = () => 0;
  const tick = (time: number) => {
    const push = Math.max(-1, Math.min(1, -velocity() / 3000));
    lean += (push * 3 - lean) * 0.04;
    for (const s of swaying) s.el.style.rotate = `${(Math.sin(time * s.speed + s.phase) * s.reach + lean).toFixed(3)}deg`;
  };
  const watch = ScrollTrigger.create({
    trigger: root,
    start: "top bottom",
    end: "bottom top",
    onToggle: self => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
  });
  velocity = () => watch.getVelocity();
  if (watch.isActive) gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    watch.kill();
    for (const s of swaying) s.el.style.rotate = "";
  };
}
