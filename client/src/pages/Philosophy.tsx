import { useRef } from "react";
import { Link } from "wouter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import { HouseFooter } from "@/components/HouseFooter";
import { useVeiledMark } from "@/hooks/useVeiledMark";
import AlbumMount from "@/components/AlbumMount";
import "./Philosophy.css";

/**
 * The philosophy. A Mughal hall painted in code (scripts/painting), open to its
 * garden, with the marble cheetah and the rug that proves the founder's line
 * hung on its wall; then the rug itself, the vintage revival, the Masquerade.
 */
export default function Philosophy() {
  const page = useRef<HTMLElement>(null);
  const veiled = useVeiledMark(page, ".ph-rug > *, .ph-revival > *, .ph-mask, .cheetah-crest");
  return (
    <main ref={page} className="ph">
      <CheetahBar tone="dark" />
      <HeaderWordmark veiled={veiled} />

      <header className="ph-hall">
        <picture>
          <source media="(max-aspect-ratio: 9/10)" srcSet="/world/hall-tall.webp" width="900" height="1500" />
          <img
            src="/world/hall.webp"
            width="2000"
            height="1250"
            alt="A painted Mughal hall open to a garden, with a marble cheetah at rest on its checkered floor and a yellow rug on the wall"
            fetchPriority="high"
          />
        </picture>
        <h1 id="philosophy-title">Diamonds are made in the rough.</h1>
      </header>

      <section className="ph-rug" aria-label="The rug">
        <img
          src="/hayrat/wall/cats-dhurrie.webp"
          alt="A worn cotton rug with a yellow border and three blocky spotted animals in collars, one above another"
          width={886}
          height={1600}
          loading="lazy"
          decoding="async"
        />
        <p>
          Cotton dhurrie, India, early 1900s. From <Link href="/hayrat">Hayrat</Link>, the gallery of Eisa Saidi’s
          father.
        </p>
      </section>

      <section className="ph-revival" aria-labelledby="vintage-revival-title">
        <AlbumMount>
          <img
            src="/home/films/horseback.webp"
            alt="Maharajah worn on horseback in the Gun Collection film"
            width={1280}
            height={714}
            loading="lazy"
            decoding="async"
          />
        </AlbumMount>
        <div className="ph-words">
          <h2 id="vintage-revival-title">Vintage revival</h2>
          <p>Cheeta brings the shapes and details of the seventies and nineties into eyewear and jewellery.</p>
          <p>Maharajah has octagonal lenses, and each of its temples is a rifle.</p>
          <Link href="/collection/barrel" className="house-cartouche">
            The Gun Collection
          </Link>
        </div>
      </section>

      <section className="ph-mask" aria-labelledby="ph-mask-title">
        <span className="ph-mask-corner" data-corner="tl" aria-hidden="true" />
        <span className="ph-mask-corner" data-corner="tr" aria-hidden="true" />
        <img
          src="/stills/masquerade-still-2.jpg"
          alt="A woman in dark Masquerade glasses by candlelight"
          width={864}
          height={1080}
          loading="lazy"
          decoding="async"
        />
        <div className="ph-words">
          <h2 id="ph-mask-title">To see, and not be seen.</h2>
          <Link href="/collection/masquerade" className="house-cartouche" data-tone="gold">
            The Masquerade
          </Link>
          <Link href="/founder" className="house-cartouche" data-tone="gold">
            Meet Eisa Saidi
          </Link>
        </div>
      </section>
      <HouseFooter />
    </main>
  );
}
