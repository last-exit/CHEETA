import { useRef } from "react";
import Lace from "@/components/Lace";
import GunLenses from "./GunLenses";
import GunCase from "./GunCase";
import GunHunt from "./GunHunt";
import GunInvitation from "./GunInvitation";
import GunLineage from "./GunLineage";
import GunWorn from "./GunWorn";
import { CURTAIN, SETTLE, useGunMotion } from "./gunMotion";
import "./GunCollection.css";

/**
 * The join between two rooms: a gilt rule and the house's gold clasp. As it
 * comes into view the rule is drawn out from the centre, like a gilder's line,
 * and the clasp is set down on it.
 */
function Seam() {
  const root = useRef<HTMLDivElement>(null);
  useGunMotion(root, ({ gsap }, el) => {
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top 92%", once: true } })
      .from(el.querySelector(".gun-seam-rule"), { scaleX: 0, duration: 2, ease: CURTAIN })
      .from(el.querySelector(".lace"), { y: -14, scale: 0.6, opacity: 0, duration: 1.3, ease: SETTLE }, 0.75);
  });
  return (
    <div ref={root} className="gun-seam" aria-hidden="true">
      <span className="gun-seam-rule" />
      <Lace hang="down" />
    </div>
  );
}

/**
 * The Gun Collection: one walk through a toshakhana in six rooms. The hunt,
 * whose cheetahs run out of the painting; Maharajah worn, in the campaign
 * photographs; the frame itself, close; the album of its lineage; the case;
 * the invitation to see it in person.
 */
export default function GunCollection() {
  return (
    <>
      <GunHunt />
      <Seam />
      <GunWorn />
      <Seam />
      <GunLenses />
      <Seam />
      <GunLineage />
      <Seam />
      <GunCase />
      <Seam />
      <GunInvitation />
    </>
  );
}
