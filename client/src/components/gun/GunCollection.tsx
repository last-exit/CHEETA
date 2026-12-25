import GunLenses from "./GunLenses";
import GunCase from "./GunCase";
import GunHunt from "./GunHunt";
import GunInvitation from "./GunInvitation";
import GunLineage from "./GunLineage";
import GunWorn from "./GunWorn";
import "./GunCollection.css";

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
      <GunWorn />
      <GunLenses />
      <GunLineage />
      <GunCase />
      <GunInvitation />
    </>
  );
}
