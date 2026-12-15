import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import MaharajahReferences from "@/components/MaharajahReferences";

export default function HomeObjectStudy() {
  const section = useRef<HTMLElement>(null);
  const motion = useMediaQuery(
    "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
  );
  const staticStudy = !motion;

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    if (staticStudy) {
      root.style.removeProperty("--object-scale");
      return;
    }
    let frame = 0;
    let visible = false;
    const render = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const progress =
        (innerHeight - rect.top) / Math.max(1, rect.height + innerHeight);
      const scale = Math.max(0, Math.min(1, progress)) * 0.012;
      root.style.setProperty("--object-scale", String(1 + scale));
    };
    const schedule = () => {
      if (visible && !document.hidden && !frame)
        frame = requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
        else {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { rootMargin: "100px 0px" }
    );
    const resize = new ResizeObserver(schedule);
    observer.observe(root);
    resize.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);
    render();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [staticStudy]);

  return (
    <section
      ref={section}
      id="characters"
      className="home-object-study"
      data-static={staticStudy}
      aria-labelledby="home-maharajah-title"
    >
      <span id="pieces" className="home-hash-alias" aria-hidden="true" />
      <span id="collections" className="home-hash-alias" aria-hidden="true" />
      <div className="home-object-stage">
        <header className="home-gun-heading" data-editorial-reveal>
          <h2 id="home-maharajah-title">
            The Gun Collection
          </h2>
        </header>
        <MaharajahReferences caption="Maharajah" />
        <Link
          href="/collection/barrel"
          className="house-cartouche home-gun-entry"
        >
          Explore the Gun Collection
        </Link>
      </div>
    </section>
  );
}
