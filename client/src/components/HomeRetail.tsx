import Garden from "@/components/Garden";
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
      <Garden
        className="home-retail-garden"
        plants={[
          { name: "tulip", h: 23, x: 5 },
          { name: "daisy", h: 15, x: 13, wide: true },
          { name: "lily", h: 22, x: 21, wide: true },
          { name: "quails", h: 11, x: 30 },
          { name: "mallow", h: 18, x: 39, wide: true },
          { name: "anemone", h: 12, x: 48 },
          { name: "lily-yellow", h: 18, x: 57, wide: true },
          { name: "wagtails", h: 11, x: 67 },
          { name: "lily-scarlet", h: 23, x: 77, wide: true },
          { name: "daisy", h: 16, x: 86, flip: true, wide: true },
          { name: "tulip", h: 23, x: 95, flip: true },
        ]}
      />
      <div className="home-retail-frieze" aria-hidden="true" />
    </section>
  );
}
