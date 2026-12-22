import { useEffect, useState, type RefObject } from "react";

/** True while something named by `selector` passes under the floating monogram. */
export function useVeiledMark(page: RefObject<HTMLElement | null>, selector: string) {
  const [veiled, setVeiled] = useState(false);
  useEffect(() => {
    let frame = 0;
    const sync = () => {
      frame = 0;
      const mark = document.querySelector(".house-wordmark-symbol")?.getBoundingClientRect();
      if (!mark || !mark.width) return;
      setVeiled(
        Array.from(page.current?.querySelectorAll(selector) ?? []).some(item => {
          const r = item.getBoundingClientRect();
          return r.left < mark.right + 12 && r.right > mark.left - 12 && r.top < mark.bottom + 12 && r.bottom > mark.top - 12;
        })
      );
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [page, selector]);
  return veiled;
}
