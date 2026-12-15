import { Link } from "wouter";
import { RETAIL_PRODUCTS, type ProductItem } from "@/data/retailCatalog";
import { responsiveImage } from "@/lib/responsiveImage";
import ArchNiche from "./ArchNiche";
import FlowerBed from "./FlowerBed";
import Lace from "./Lace";

/** What the piece is, in one word, for its link: frame, ring, necklace. */
const pieceNoun = (piece: ProductItem) =>
  piece.category === "Eyewear"
    ? "frame"
    : (piece.frame.split(" ").pop() ?? "piece").toLowerCase();

/**
 * Retail as a page from a Mughal album: painted flower margins down each side,
 * and each piece set in its own cusped niche, edged in gilt.
 */
export default function HomeRetail() {
  const pieces = RETAIL_PRODUCTS.slice(0, 4);

  return (
    <section
      id="retail"
      className="home-retail"
      aria-labelledby="home-retail-title"
    >
      <Lace hang="up" />
      <div className="home-retail-frieze" aria-hidden="true" />
      <div className="home-retail-inner">
        <header className="home-retail-head" data-editorial-reveal>
          <h2 id="home-retail-title" className="panel-title">
            From the house treasury
          </h2>
          <p className="home-retail-lede">Eyewear and jewellery, to order online.</p>
          <Link href="/retail" className="house-cartouche">
            View the collection
          </Link>
        </header>

        <ol className="home-retail-ledge" data-editorial-reveal>
          {pieces.map((piece, index) => (
            <li key={piece.id}>
              <Link href={`/product/${piece.slug}`} className="home-retail-piece">
                <ArchNiche
                  {...responsiveImage(piece.productImage, "(max-width: 767px) 45vw, 230px")}
                  className="home-retail-object"
                />
                <span className="home-retail-label">{piece.name}</span>
                <span className="home-retail-meta">
                  <span>
                    {piece.kind ??
                      (piece.category === "Eyewear" ? "Eyewear" : "Jewellery")}
                  </span>
                  <span>{piece.priceDisplay}</span>
                </span>
                <span className="home-retail-discover" aria-hidden="true">
                  See the {pieceNoun(piece)}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
      <FlowerBed place="inside" planting="c" className="home-retail-bed" />
      <div className="home-retail-frieze" aria-hidden="true" />
    </section>
  );
}
