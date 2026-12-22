import type { ReactNode } from "react";
import "./AlbumMount.css";

/** A picture mounted as the Mughal albums mounted theirs: inside a wide painted margin of flowers. */
export default function AlbumMount({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className ? `album-mount ${className}` : "album-mount"}>
      {(["top", "bottom", "left", "right"] as const).map(side => (
        <span key={side} className="album-mount-margin" data-side={side} aria-hidden="true" />
      ))}
      <div className="album-mount-picture">{children}</div>
    </div>
  );
}
