import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Lace from "./Lace";

/**
 * A leaf of the house album (DESIGN.md, "The page shell"): gold-flecked paper
 * between painted floral margins down each side, top and bottom friezes on a
 * phone. Everything below a page's one full-width opening sits in it.
 *
 * `seam` puts the lace and its gold clasp on the top edge, where the leaf
 * meets a full-width opening above it. The leaf always ends in a band of
 * paper, so the footer's flowers grow on paper and every page closes the same
 * way: flowers, the lace seam, the gold diamond, the dark footer.
 */
export function AlbumPage({
  children,
  seam = false,
  className = "",
}: {
  children: ReactNode;
  seam?: boolean;
  className?: string;
}) {
  return (
    <div className={`album-page ${className}`.trim()}>
      {seam && <Lace hang="up" />}
      {children}
      <div className="album-page-end" aria-hidden="true" />
    </div>
  );
}

type RoomProps = ComponentPropsWithoutRef<"section"> & {
  /** `night` is a dark page of the same album: its ground turns to night and
   *  its ink to paper. Give it its own wall with a className. */
  variant?: "paper" | "night";
};

/** One room of the leaf. */
export function AlbumRoom({
  variant = "paper",
  className = "",
  children,
  ...rest
}: RoomProps) {
  return (
    <section
      {...rest}
      className={`album-room ${className}`.trim()}
      data-room={variant}
    >
      {children}
    </section>
  );
}
