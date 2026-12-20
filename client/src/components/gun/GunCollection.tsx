import Lace from "@/components/Lace";
import GunLenses from "./GunLenses";
import GunCase from "./GunCase";
import GunHunt from "./GunHunt";
import GunInvitation from "./GunInvitation";
import GunLineage from "./GunLineage";
import GunWorn from "./GunWorn";
import "./GunCollection.css";

/** The join between two rooms: a gilt rule and the house's gold clasp. */
function Seam() {
  return (
    <div className="gun-seam" aria-hidden="true">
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
