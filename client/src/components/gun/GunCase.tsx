import { useState } from "react";
import CollectorCase from "@/components/CollectorCase";
import "./GunCase.css";

/**
 * Scene 4, the case. The collector's case (its logic unchanged) seen through
 * a cusped arch set in a wall of gold-flowered velvet. The room takes the
 * colour of the lenses chosen: ruby, smoke or amber.
 */
export default function GunCase() {
  const [lens, setLens] = useState("ruby");
  return (
    <div className="gun-case" data-chrome="paper" data-lens={lens} data-scroll="pin">
      <div className="gun-case-room" aria-hidden="true">
        <span data-glow="ruby" />
        <span data-glow="smoke" />
        <span data-glow="amber" />
      </div>
      <CollectorCase niche title="Maharajah, in its case." onLens={setLens} />
    </div>
  );
}
