import { useEffect, useState } from "react";

type Tone = "night" | "paper";

/**
 * Which room is under the fixed CJ monogram and the paw: the nearest element
 * there that declares `data-chrome="night"` or `"paper"` and is more than half
 * visible. The marks are drawn light on night and dark on paper.
 */
export function useChromeTone(fallback: Tone = "night") {
  const [tone, setTone] = useState({ monogram: fallback, paw: fallback });

  useEffect(() => {
    let frame = 0;
    const under = (selector: string, x: number, y: number): Tone => {
      const mark = document.querySelector(selector)?.getBoundingClientRect();
      const px = mark && mark.width ? mark.left + mark.width / 2 : x;
      const py = mark && mark.width ? mark.top + mark.height / 2 : y;
      for (const el of document.elementsFromPoint(px, py)) {
        const value = (el as HTMLElement).dataset?.chrome;
        if (value !== "night" && value !== "paper") continue;
        if (Number(getComputedStyle(el).opacity) < 0.5) continue;
        return value;
      }
      return fallback;
    };
    const sync = () => {
      frame = 0;
      const monogram = under(".house-wordmark-symbol", window.innerWidth / 2, 48);
      const paw = under(".house-paw-artwork", 40, 72);
      setTone(prev => (prev.monogram === monogram && prev.paw === paw ? prev : { monogram, paw }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    sync();
    const settle = window.setTimeout(sync, 400);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [fallback]);

  return tone;
}
