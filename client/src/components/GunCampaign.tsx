import { useRef, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import CollectorCase from "@/components/CollectorCase";
import CollectionShowroom from "@/components/CollectionShowroom";
import MaharajahReferences from "@/components/MaharajahReferences";
import { useEditorialMotion } from "@/hooks/useEditorialMotion";
import { LINEAGE, labelLine, type LineagePiece } from "@/lib/gunLineage";
import "./GunCampaign.css";

/** A museum label: the object's name, where and when, and its record. */
function MuseumLabel({ piece }: { piece: LineagePiece }) {
  return (
    <figcaption className="gun-label">
      <span className="gun-label-title">{piece.title}</span>
      <span>{labelLine(piece)}</span>
      {piece.medium && <span>{piece.medium}</span>}
      <a href={piece.url} target="_blank" rel="noreferrer">
        The Metropolitan Museum of Art, {piece.accession}
      </a>
    </figcaption>
  );
}

/** A real object photographed by the museum, set as a plate with its label. */
function Plate({
  piece,
  className = "",
  sizes,
}: {
  piece: LineagePiece;
  className?: string;
  sizes: string;
}) {
  return (
    <figure className={`gun-plate ${className}`.trim()}>
      <img
        src={piece.src}
        srcSet={`${piece.small} 1200w, ${piece.src} ${piece.width}w`}
        sizes={sizes}
        alt={piece.alt}
        width={piece.width}
        height={piece.height}
        loading="lazy"
        decoding="async"
      />
      <MuseumLabel piece={piece} />
    </figure>
  );
}

/**
 * A gun laid in a vitrine the full width of the screen. On a phone the band
 * scrolls sideways, so the visitor runs a thumb along the barrel.
 */
function Vitrine({ piece, chapter }: { piece: LineagePiece; chapter: string }) {
  return (
    <figure className="gun-vitrine" data-campaign-chapter={chapter}>
      <div
        className="gun-vitrine-case"
        tabIndex={0}
        role="group"
        aria-label={`${piece.title}, scroll sideways to follow the barrel`}
      >
        <img
          src={piece.src}
          srcSet={`${piece.small} 1200w, ${piece.src} ${piece.width}w`}
          sizes="(max-width: 767px) 260vw, 100vw"
          alt={piece.alt}
          width={piece.width}
          height={piece.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="gun-vitrine-label house-container">
        <MuseumLabel piece={piece} />
        <span className="gun-vitrine-hint" aria-hidden="true">
          Swipe along the barrel
        </span>
      </div>
    </figure>
  );
}

/** Two things that answer each other: the old piece and Maharajah. */
function Pair({
  chapter,
  title,
  children,
  className = "",
}: {
  chapter: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`gun-pair house-container ${className}`.trim()}
      data-campaign-chapter={chapter}
      aria-label={title}
      data-editorial-reveal
    >
      <h2 className="gun-pair-title">{title}</h2>
      {children}
    </section>
  );
}

export default function GunCampaign() {
  const presentation = useRef<HTMLDivElement>(null);
  useEditorialMotion(presentation);
  return (
    <div ref={presentation} className="gun-exhibition">
      <header
        className="gun-introduction house-container"
        data-campaign-chapter="prologue"
        data-editorial-reveal
      >
        <h1>
          The Gun <span>Collection</span>
        </h1>
        <p>
          Maharajah, the octagonal frame, inspired by vintage double-barrel
          sporting guns. Below, the pieces it descends from.
        </p>
      </header>

      <Vitrine piece={LINEAGE.matchlock} chapter="the-barrel" />

      <Pair chapter="barrel-and-hinge" title="Two barrels" className="gun-pair-barrels">
        <figure className="gun-detail">
          <img
            src="/gun/lineage/matchlock-lock.webp"
            alt="The lock of the matchlock: a gold-chased barrel above a stock painted with a deer among flowers"
            width={1000}
            height={300}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="gun-label">
            <span className="gun-label-title">The lock and barrel</span>
            <span>Matchlock gun, {labelLine(LINEAGE.matchlock)}</span>
          </figcaption>
        </figure>
        <figure className="gun-detail gun-detail-frame">
          <div className="gun-detail-crop">
            <img
              src="/home/still-life/manani-v1.webp"
              alt="Maharajah's octagonal ruby lenses, each temple ending in a pair of small gold gun barrels"
              width={1448}
              height={1086}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="gun-label">
            <span className="gun-label-title">Maharajah</span>
            <span>Each temple ends in two small gold barrels</span>
          </figcaption>
        </figure>
      </Pair>

      <div className="gun-case-room">
        <CollectorCase />
      </div>

      <Pair chapter="frame-detail" title="The hunt" className="gun-pair-hunt">
        <Plate
          piece={LINEAGE.hunt}
          className="gun-plate-painting"
          sizes="(max-width: 767px) 92vw, 62vw"
        />
        <figure className="gun-portrait">
          <img
            src="/home/films/king.webp"
            alt="A turbaned man in a palace courtyard wearing Maharajah"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="gun-label">
            <span className="gun-label-title">Maharajah</span>
            <span>The house crest’s cheetah was cut from the painting beside it</span>
          </figcaption>
        </figure>
      </Pair>

      <Pair chapter="the-ride" title="The ride" className="gun-pair-ride">
        <Plate
          piece={LINEAGE.rider}
          className="gun-plate-painting"
          sizes="(max-width: 767px) 92vw, 34vw"
        />
        <figure className="gun-portrait gun-portrait-wide">
          <img
            src="/stills/barrel-founder-portrait-2.jpg"
            alt="Side view of the Maharajah eyewear worn in the horseback film"
            width={832}
            height={464}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="gun-label">
            <span className="gun-label-title">Maharajah</span>
            <span>From the horseback film</span>
          </figcaption>
        </figure>
      </Pair>

      <Vitrine piece={LINEAGE.matchlockTwo} chapter="the-second-barrel" />

      <section
        className="gun-kit house-container"
        data-campaign-chapter="the-kit"
        aria-label="The hunting kit"
        data-editorial-reveal
      >
        <h2 className="gun-pair-title">The hunting kit</h2>
        <Plate piece={LINEAGE.flask} sizes="(max-width: 767px) 92vw, 34vw" />
        <Plate piece={LINEAGE.primer} sizes="(max-width: 767px) 92vw, 26vw" />
        <Plate piece={LINEAGE.shield} sizes="(max-width: 767px) 92vw, 30vw" />
      </section>

      <details
        open
        className="gun-design-references house-container"
        data-campaign-chapter="design-references"
      >
        <summary>
          Design references
          <ChevronDown size={20} strokeWidth={1.25} aria-hidden="true" />
        </summary>
        <p>
          Campaign studies of three antique designs that inspired Maharajah.
        </p>
        <MaharajahReferences />
      </details>
      <CollectionShowroom
        collection="barrel"
        title="See Maharajah in person"
        linkLabel="Book a visit"
      />
    </div>
  );
}
