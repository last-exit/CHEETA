import { useRef } from "react";
import { Link } from "wouter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import { HouseFooter } from "@/components/HouseFooter";
import { useVeiledMark } from "@/hooks/useVeiledMark";
import "./Philosophy.css";

const ART = "/philosophy/collage";

/**
 * The philosophy as one long night: each picture is a whole photograph or
 * painting in its own place, under the same lamplight, falling into the same
 * dark. Nothing is cut out and set on another background; where a title passes
 * behind a figure, it does so inside that figure's own photograph.
 */
export default function Philosophy() {
  const page = useRef<HTMLElement>(null);
  const veiled = useVeiledMark(page, ".ph h1, .ph h2, .ph-words, .cheetah-crest");
  // The night takes light chrome, the footer's paper takes dark.
  const onPaper = useVeiledMark(page, ".house-footer");
  return (
    <main ref={page} className="ph">
      <CheetahBar tone={onPaper ? "dark" : "light"} />
      <HeaderWordmark dark={!onPaper} veiled={veiled} />

      <div className="ph-night">
        <header className="ph-garden">
          <img
            className="ph-scene"
            src={`${ART}/garden.webp`}
            width="1800"
            height="1201"
            alt="A Mughal painting of white garden pavilions among dense trees, under a slate blue sky"
            fetchPriority="high"
          />
          <h1 id="philosophy-title">
            <span>Diamonds are</span> <span>made in the rough.</span>
          </h1>
          <img className="ph-scene ph-front" src={`${ART}/garden-front.webp`} width="1800" height="1201" alt="" />
        </header>

        <section className="ph-hayrat" aria-labelledby="ph-hayrat-title">
          <img
            src={`${ART}/rug.webp`}
            alt="Two blocky spotted animals in collars, woven in yellow on a worn grey cotton rug"
            width="1000"
            height="1194"
            loading="lazy"
            decoding="async"
          />
          <div className="ph-words">
            <h2 id="ph-hayrat-title">Hayrat means wonder in Urdu.</h2>
            <p>It is the name of the gallery that belongs to Eisa Saidi’s father.</p>
            <p>Cotton dhurrie, India, early 1900s.</p>
            <Link href="/hayrat" className="house-cartouche" data-tone="gold">
              Visit Hayrat
            </Link>
          </div>
        </section>

        <section className="ph-revival" aria-labelledby="vintage-revival-title">
          <div className="ph-court">
            <img
              className="ph-scene"
              src={`${ART}/king.webp`}
              width="1600"
              height="900"
              alt="A man in a gold turban and shawl wearing the octagonal Maharajah glasses in a marble palace courtyard"
              loading="lazy"
              decoding="async"
            />
            <h2 id="vintage-revival-title">
              <span>Vintage</span> <span>revival</span>
            </h2>
            <img className="ph-scene ph-front" src={`${ART}/king-front.webp`} width="1600" height="900" alt="" loading="lazy" decoding="async" />
          </div>
          <div className="ph-words">
            <p>Cheeta brings the shapes and details of the seventies and nineties into eyewear and jewellery.</p>
            <p>Maharajah has octagonal lenses, and each of its temples is a rifle.</p>
            <Link href="/collection/barrel" className="house-cartouche" data-tone="gold">
              The Gun Collection
            </Link>
          </div>
        </section>

        <section className="ph-mask" aria-labelledby="ph-mask-title">
          <img
            src={`${ART}/masquerade.webp`}
            alt="A woman in dark Masquerade glasses edged with black lace, among candles"
            width="1440"
            height="1080"
            loading="lazy"
            decoding="async"
          />
          <div className="ph-words">
            <h2 id="ph-mask-title">To see, and not be seen.</h2>
            <Link href="/collection/masquerade" className="house-cartouche" data-tone="gold">
              The Masquerade
            </Link>
          </div>
        </section>

        <section className="ph-eisa" aria-labelledby="ph-eisa-title">
          <img
            src={`${ART}/room.webp`}
            width="1500"
            height="947"
            alt="Eisa Saidi, founder of Cheeta Jewels, on a leather sofa in a room with flowered walls"
            loading="lazy"
            decoding="async"
          />
          <div className="ph-words">
            <h2 id="ph-eisa-title">The Cheetah was Eisa Saidi’s name in the ring. It gave the house its own.</h2>
            <div>
              <blockquote>
                “Feeling out of place never stopped me from being who I was. And neither should it stop anyone.”
              </blockquote>
              <Link href="/founder" className="house-cartouche" data-tone="gold">
                Meet Eisa Saidi
              </Link>
            </div>
          </div>
        </section>
      </div>
      <HouseFooter />
    </main>
  );
}
