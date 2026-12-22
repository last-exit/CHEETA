import { Link } from "wouter";
import { RETAIL_PRODUCTS } from "@/data/retailCatalog";
import Lace from "./Lace";

/**
 * Retail as a page from a Mughal album: painted flower margins down each side,
 * and each piece whole on the paper between them.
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
          {pieces.map(piece => (
            <li key={piece.id}>
              <Link href={`/product/${piece.slug}`} className="home-retail-piece">
                <img {...piece.hung} className="home-retail-object" data-piece={piece.slug} alt="" loading="lazy" decoding="async" />
                <span className="home-retail-label">{piece.name}</span>
                <span className="home-retail-meta">
                  <span>
                    {piece.kind ??
                      (piece.category === "Eyewear" ? "Eyewear" : "Jewellery")}
                  </span>
                  <span>{piece.priceDisplay}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
      <div className="home-retail-frieze" aria-hidden="true" />
    </section>
  );
}
