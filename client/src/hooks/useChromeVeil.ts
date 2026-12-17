import { useEffect, useState, type RefObject } from "react";

/**
 * Whether the fixed chrome (the CJ monogram, the paw) would sit on content:
 * true while any element matching `selector` inside `root` passes under it.
 * The chrome then fades out of the way and returns once it is clear.
 */
export function useChromeVeil(root: RefObject<HTMLElement | null>, selector: string) {
  const [veil, setVeil] = useState({ monogram: false, paw: false });

  useEffect(() => {
    let frame = 0;
    const pad = 10;
    const hits = (mark: DOMRect | undefined) => {
      if (!mark || mark.width === 0) return false;
      return Array.from(root.current?.querySelectorAll<HTMLElement>(selector) ?? []).some(item => {
        // The chrome's own links and buttons never count as content under it.
        if (item.closest(".house-wordmark, .house-navigation, .gun-skip-link")) return false;
        const r = item.getBoundingClientRect();
        return (
          r.width > 0 &&
          r.left < mark.right + pad &&
          r.right > mark.left - pad &&
          r.top < mark.bottom + pad &&
          r.bottom > mark.top - pad
        );
      });
    };
    const sync = () => {
      frame = 0;
      const monogram = hits(document.querySelector(".house-wordmark-symbol")?.getBoundingClientRect());
      const paw = hits(document.querySelector(".house-paw-artwork")?.getBoundingClientRect());
      setVeil(prev => (prev.monogram === monogram && prev.paw === paw ? prev : { monogram, paw }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [root, selector]);

  return veil;
}
