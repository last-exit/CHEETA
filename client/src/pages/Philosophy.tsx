import { Link } from "wouter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import { HouseFooter } from "@/components/HouseFooter";
import "./Philosophy.css";

/**
 * The philosophy, in the founder's own line, beside something that proves it:
 * a rough cotton dhurrie from his father's gallery with three spotted animals
 * on it. The words stay while the rug goes by.
 */
export default function Philosophy() {
  return (
    <main className="ph">
      <CheetahBar tone="dark" />
      <HeaderWordmark />

      <header className="ph-cover">
        <h1 id="philosophy-title">Diamonds are made in the rough.</h1>
        <figure>
          <img
            src="/hayrat/wall/cats-dhurrie.webp"
            alt="A worn cotton rug with a yellow border and three blocky spotted animals in collars, one above another"
            width={886}
            height={1600}
            fetchPriority="high"
          />
          <figcaption>
            Cotton dhurrie, India, early 1900s. From <Link href="/hayrat">Hayrat</Link>, the gallery of Eisa Saidi’s
            father.
          </figcaption>
        </figure>
      </header>

      <section className="ph-revival" aria-labelledby="vintage-revival-title">
        <img
          src="/home/films/horseback.webp"
          alt="Maharajah worn on horseback in the Gun Collection film"
          width={1280}
          height={714}
          loading="lazy"
          decoding="async"
        />
        <div>
          <h2 id="vintage-revival-title">Vintage revival</h2>
          <p>Cheeta brings the shapes and details of the seventies and nineties into eyewear and jewellery.</p>
          <p>Maharajah has octagonal lenses, and each of its temples is a rifle.</p>
          <Link href="/collection/barrel" className="house-cartouche">
            The Gun Collection
          </Link>
        </div>
      </section>

      <nav className="ph-on" aria-label="Continue exploring">
        <Link href="/collection/masquerade" className="ph-mask">
          <img src="/stills/masquerade-still-2.jpg" alt="" width={864} height={1080} loading="lazy" decoding="async" />
          <span className="house-cartouche">The Masquerade</span>
        </Link>
        <Link href="/founder" className="house-cartouche">
          Meet Eisa Saidi
        </Link>
      </nav>
      <HouseFooter lace={false} tone="paper" />
    </main>
  );
}
