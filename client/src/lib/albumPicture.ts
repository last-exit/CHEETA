/**
 * How every picture in the homepage album opens and settles. Nothing slides over anything: the
 * picture's own edges move out to the borders and back, while the eye travels inside it.
 */

/** A place on the stage, as shares of its width and height. */
export type Pane = { x: number; y: number; w: number; h: number };
/** Where the eye rests, as shares of the art: how much of its width shows, and the centre. */
export type Look = { wide: number; x: number; y: number };
export type Stop = { at: number; pane: Pane; look: Look };

export const FULL: Pane = { x: 0, y: 0, w: 1, h: 1 };
export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const ease = (t: number) => t * t * (3 - 2 * t);
export const isStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isUpright = (stage: HTMLElement) => stage.clientWidth < stage.clientHeight * 0.9;

const between = <T extends Record<string, number>>(a: T, b: T, t: number) =>
  Object.fromEntries(Object.keys(a).map(k => [k, a[k] + (b[k] - a[k]) * t])) as T;

/** Moves the stage's `[data-pane]` layers (what shows) and `[data-camera]` layers (the art) to `p`. */
export function showPicture(stage: HTMLElement, art: { w: number; h: number }, stops: Stop[], p: number) {
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  let i = 0;
  while (i < stops.length - 2 && p >= stops[i + 1].at) i++;
  const [a, b] = [stops[i], stops[i + 1]];
  const t = ease(clamp((p - a.at) / (b.at - a.at)));
  const pane = between(a.pane, b.pane, t);
  const look = between(a.look, b.look, t);

  const left = pane.x * W;
  const top = pane.y * H;
  const wide = pane.w * W;
  const high = pane.h * H;
  const full = left < 0.5 && top < 0.5 && wide > W - 1 && high > H - 1;
  const clip = full ? "none" : `inset(${top}px ${W - left - wide}px ${H - top - high}px ${left}px)`;
  stage.querySelectorAll<HTMLElement>("[data-pane]").forEach(el => { el.style.clipPath = clip; });

  // The art always covers its pane, whatever the shape of the screen.
  const w = Math.max(wide / look.wide, wide, (high * art.w) / art.h);
  const h = (w * art.h) / art.w;
  const x = Math.min(left, Math.max(left + wide - w, left + wide / 2 - look.x * w));
  const y = Math.min(top, Math.max(top + high - h, top + high / 2 - look.y * h));
  stage.querySelectorAll<HTMLElement>("[data-camera]").forEach(el => {
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${w / el.offsetWidth})`;
  });
}
