import { useRef } from "react";
import { Link } from "wouter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import { HouseFooter } from "@/components/HouseFooter";
import { useVeiledMark } from "@/hooks/useVeiledMark";
import "./Philosophy.css";

const ART = "/philosophy/collage";

/**
 * The philosophy as a run of posters. Each is one large lettered title with a
 * figure standing in front of the letters. The words never move.
 */
export default function Philosophy() {
  const page = useRef<HTMLElement>(null);
  const veiled = useVeiledMark(page, ".ph-title, .ph-figure, .ph-words, .cheetah-crest");
  // The hunt and the footer are light, the rest dark: the mark and the paw follow the ground.
  const onLight = useVeiledMark(page, ".ph-revival, .house-footer");
  return (
    <main ref={page} className="ph">
      <CheetahBar tone={onLight ? "dark" : "light"} />
      <HeaderWordmark dark={!onLight} veiled={veiled} />

      <header className="ph-poster ph-garden">
        <img
          className="ph-scene"
          src="/mughal/garden.webp"
          width="1850"
          height="1480"
          alt="A Mughal painting of white garden pavilions among dense trees, under a slate blue sky"
          fetchPriority="high"
        />
        <h1 id="philosophy-title">
          <span className="ph-title">Diamonds</span> <span className="ph-line">are made in the rough.</span>
        </h1>
        <img className="ph-scene ph-scene-front" src={`${ART}/garden-front.webp`} width="1850" height="1480" alt="" />
        <img className="ph-figure" src="/mughal/cheetah.webp" width="625" height="206" alt="A painted cheetah in a red collar, running" />
      </header>

      <section className="ph-poster ph-hayrat" aria-labelledby="ph-hayrat-title">
        <h2 id="ph-hayrat-title" className="ph-title">
          Hayrat
        </h2>
        <img
          className="ph-figure"
          src="/hayrat/wall/cats-dhurrie.webp"
          alt="A worn cotton rug with a yellow border and three blocky spotted animals in collars, one above another"
          width={886}
          height={1600}
          loading="lazy"
          decoding="async"
        />
        <img className="ph-bouquet" src={`${ART}/bouquet.webp`} width="2000" height="1150" alt="" loading="lazy" decoding="async" />
        <div className="ph-words">
          <p className="ph-lead">means wonder in Urdu.</p>
          <p>It is the name of the gallery that belongs to Eisa Saidi’s father.</p>
          <p>Cotton dhurrie, India, early 1900s.</p>
          <Link href="/hayrat" className="house-cartouche" data-tone="gold">
            Visit Hayrat
          </Link>
        </div>
      </section>

      <section className="ph-poster ph-revival" aria-labelledby="vintage-revival-title">
        <img className="ph-scene" src={`${ART}/hunt.webp`} width="1900" height="1240" alt="" loading="lazy" decoding="async" />
        <h2 id="vintage-revival-title" className="ph-title">
          Vintage <span>revival</span>
        </h2>
        <img
          className="ph-figure"
          src={`${ART}/maharaja.webp`}
          width="648"
          height="671"
          alt="A man in a gold turban and shawl wearing the octagonal Maharajah glasses"
          loading="lazy"
          decoding="async"
        />
        <div className="ph-words">
          <p>Cheeta brings the shapes and details of the seventies and nineties into eyewear and jewellery.</p>
          <p>Maharajah has octagonal lenses, and each of its temples is a rifle.</p>
          <Link href="/collection/barrel" className="house-cartouche">
            The Gun Collection
          </Link>
        </div>
      </section>

      <section className="ph-poster ph-mask" aria-labelledby="ph-mask-title">
        <h2 id="ph-mask-title">
          <span className="ph-title">To see,</span> <span className="ph-line">and not be seen.</span>
        </h2>
        <img
          className="ph-figure"
          src={`${ART}/masquerade.webp`}
          alt="A woman in dark Masquerade glasses edged with black lace"
          width={864}
          height={1059}
          loading="lazy"
          decoding="async"
        />
        <div className="ph-words">
          <Link href="/collection/masquerade" className="house-cartouche" data-tone="gold">
            The Masquerade
          </Link>
        </div>
      </section>

      <section className="ph-poster ph-eisa" aria-labelledby="ph-eisa-title">
        <div className="ph-print">
          <img
            src={`${ART}/eisa-halftone.webp`}
            width="1440"
            height="1337"
            alt="Eisa Saidi, founder of Cheeta Jewels, in a white shirt"
            loading="lazy"
            decoding="async"
          />
          <img className="ph-lens" src={`${ART}/eisa.webp`} width="545" height="506" alt="" loading="lazy" decoding="async" />
        </div>
        <h2 id="ph-eisa-title" className="ph-title">
          The Cheetah
        </h2>
        <div className="ph-words">
          <p className="ph-lead">was Eisa Saidi’s name in the ring. It gave the house its own.</p>
          <blockquote>
            “Feeling out of place never stopped me from being who I was. And neither should it stop anyone.”
          </blockquote>
          <Link href="/founder" className="house-cartouche" data-tone="gold">
            Meet Eisa Saidi
          </Link>
        </div>
      </section>
      <HouseFooter />
    </main>
  );
}
