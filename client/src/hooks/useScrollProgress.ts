import { useEffect, useRef, type RefObject } from "react";

type Mode = "pin" | "pass";

/**
 * Calls back with 0 to 1 as an element goes by, eased so the picture never jumps with the wheel.
 * "pin": while a section taller than the screen holds still. "pass": from its top entering the
 * screen to its bottom leaving. The page is only measured while the element is near the screen.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onChange: (p: number) => void, mode: Mode = "pin") {
  const latest = useRef(onChange);
  latest.current = onChange;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let near = true;
    let last = 0;
    let now: number | undefined;
    const read = () => {
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = mode === "pin" ? -top / Math.max(1, height - vh) : (vh - top) / (vh + height);
      return Math.min(1, Math.max(0, p));
    };
    const step = (time: number) => {
      frame = 0;
      const goal = read();
      const elapsed = last ? Math.min(64, time - last) : 16;
      now = now === undefined ? goal : now + (goal - now) * (1 - Math.exp(-elapsed / 90));
      if (Math.abs(goal - now) < 0.0004) now = goal;
      latest.current(now);
      last = now === goal ? 0 : time;
      if (now !== goal) wake();
    };
    const wake = () => {
      if (near) frame ||= requestAnimationFrame(step);
    };
    const watch = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      wake();
    }, { rootMargin: "50% 0px" });
    watch.observe(el);
    step(0);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [ref, mode]);
}
