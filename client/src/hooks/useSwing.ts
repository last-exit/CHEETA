import { useEffect, type RefObject } from "react";

/**
 * Hangs an element like a pendant: scrolling sets it swinging, a passing pointer nudges it, and it
 * comes to rest by itself. It works only while it is on the screen and still moving.
 */
export function useSwing(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const PULL = 26; // how quickly it falls back: about one swing in 1.2 seconds
    const DRAG = 1.3; // how soon it tires
    const MOST = 8; // degrees
    let angle = 0;
    let speed = 0;
    let frame = 0;
    let last = 0;
    let seen = false;
    let scrolled = window.scrollY;

    const step = (time: number) => {
      frame = 0;
      // Small, even steps keep the swing true on a slow screen.
      let left = last ? Math.min(0.064, (time - last) / 1000) : 0.016;
      last = time;
      while (left > 0) {
        const dt = Math.min(0.008, left);
        speed += (-PULL * angle - DRAG * speed) * dt;
        angle += speed * dt;
        left -= dt;
      }
      if (Math.abs(angle) > MOST) {
        angle = Math.sign(angle) * MOST;
        speed *= 0.5;
      }
      if (Math.abs(angle) < 0.03 && Math.abs(speed) < 0.1) {
        angle = 0;
        speed = 0;
        last = 0;
      } else wake();
      el.style.transform = `rotate(${angle.toFixed(3)}deg)`;
    };
    const wake = () => {
      if (seen) frame ||= requestAnimationFrame(step);
    };
    const push = (force: number) => {
      // Always with the swing, never against it, so a steady scroll builds it up.
      speed += force * (speed < 0 ? -1 : 1);
      speed = Math.max(-46, Math.min(46, speed));
      wake();
    };
    const onScroll = () => {
      const moved = Math.abs(window.scrollY - scrolled);
      scrolled = window.scrollY;
      if (seen) push(Math.min(1.8, moved * 0.05));
    };
    const onPointer = (event: Event) => {
      speed += Math.max(-9, Math.min(9, (event as PointerEvent).movementX * 0.8));
      wake();
    };
    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      last = 0;
      if (seen) push(24);
    });
    watch.observe(el);
    const target = el.parentElement!;
    window.addEventListener("scroll", onScroll, { passive: true });
    target.addEventListener("pointermove", onPointer);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener("scroll", onScroll);
      target.removeEventListener("pointermove", onPointer);
    };
  }, [ref]);
}
