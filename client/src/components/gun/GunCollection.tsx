import Lace from "@/components/Lace";
import GunBarrels from "./GunBarrels";
import GunCase from "./GunCase";
import GunFilm from "./GunFilm";
import GunInvitation from "./GunInvitation";
import GunLineage from "./GunLineage";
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
 * The Gun Collection: one walk through a toshakhana in five rooms. The film;
 * the barrels that become Maharajah's lenses; the album of its lineage; the
 * case; the invitation to see it in person.
 */
export default function GunCollection() {
  return (
    <>
      <GunFilm />
      <Seam />
      <GunBarrels />
      <Seam />
      <GunLineage />
      <Seam />
      <GunCase />
      <Seam />
      <GunInvitation />
    </>
  );
}
