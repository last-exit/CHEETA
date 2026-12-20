import "./PageRules.css";

/**
 * The rules of an album page: a gold band, a ruled maroon line and a fine gold
 * line, inset from the edge, with a small gilt quatrefoil where they meet at
 * each corner. Every room of the Gun page is a page of the same book.
 */
export default function PageRules({ className = "" }: { className?: string }) {
  return (
    <div className={`page-rules ${className}`.trim()} aria-hidden="true">
      {(["tl", "tr", "bl", "br"] as const).map(corner => (
        <svg key={corner} className="page-rules-corner" data-corner={corner} viewBox="-10 -10 20 20" focusable="false">
          <circle cx="0" cy="-4.2" r="3.1" />
          <circle cx="4.2" cy="0" r="3.1" />
          <circle cx="0" cy="4.2" r="3.1" />
          <circle cx="-4.2" cy="0" r="3.1" />
          <circle r="2.2" className="page-rules-heart" />
        </svg>
      ))}
    </div>
  );
}
