import CollectorCase from "@/components/CollectorCase";
import "./GunCase.css";

/**
 * Scene 4, the case. The collector's case (its logic unchanged) seen through
 * a cusped arch, on paper where the flowering tree of a palampore is printed
 * faintly.
 */
export default function GunCase() {
  return (
    <div className="gun-case" data-chrome="paper" data-scroll="pin">
      <div className="gun-case-room" aria-hidden="true" />
      <CollectorCase niche lenses={false} title="Maharajah, in its case." />
    </div>
  );
}
