import { useEffect, useRef } from "react";
import CollectorCase from "@/components/CollectorCase";
import { arrive, riseLines, useGunMotion } from "./gunMotion";
import "./GunCase.css";

/**
 * Scene 4, the case. The collector's case (its logic unchanged) seen through
 * a cusped arch, on paper where the flowering tree of a palampore is printed
 * faintly.
 */
export default function GunCase() {
  const root = useRef<HTMLDivElement>(null);
  // The room's palampore is sent for when the room is a screen or so away.
  useEffect(() => {
    const room = root.current?.querySelector<HTMLElement>(".gun-case-room");
    if (!room) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        room.dataset.near = "";
        near.disconnect();
      },
      { rootMargin: "150% 0px" }
    );
    near.observe(room);
    return () => near.disconnect();
  }, []);
  // The heading rises and the hint follows as the room comes into view.
  useGunMotion(root, (motion, el) => {
    const heading = el.querySelector(".collector-case-heading h2");
    riseLines(motion, heading, { start: "top 80%", trigger: el });
    arrive(motion, Array.from(el.querySelectorAll(".collector-case-hint")), { start: "top 80%", delay: 0.45, trigger: el });
  });
  return (
    <div ref={root} className="gun-case" data-chrome="paper" data-scroll="pin">
      <div className="gun-case-room" aria-hidden="true" />
      <CollectorCase niche lenses={false} title="Maharajah, in its case." />
    </div>
  );
}
