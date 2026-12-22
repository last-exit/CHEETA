import { useRef, type CSSProperties } from "react";
import { Link } from "wouter";
import AlbumMount from "@/components/AlbumMount";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import { HouseFooter } from "@/components/HouseFooter";
import { useGunMotion } from "@/components/gun/gunMotion";
import { useVeiledMark } from "@/hooks/useVeiledMark";
import "./Philosophy.css";

const ART = "/philosophy/turn";
/** The Maharajah film: from the lenses round to the rifle, which is one side. */
const GLASSES = { last: 30, file: (i: number) => `/gun/frame-film/1280/${String(i).padStart(3, "0")}.webp` };

/** Both photographs of one object, back to back, with a little depth between. */
function Jewel({ name, front, back, width, height, eager }: {
  name: "bracelet" | "mirror";
  front: { src: string; alt: string };
  back: { src: string; alt: string };
  width: number;
  height: number;
  eager?: boolean;
}) {
  const load = eager ? {} : ({ loading: "lazy", decoding: "async" } as const);
  return (
    <div className="ph-lift">
      <img className="ph-shadow" src={`${ART}/${name}-shadow.webp`} alt="" width={Math.round(width * 1.4)} height={Math.round(height * 1.4)} />
      <div className="ph-jewel" style={{ "--shape": `url("${front.src}")` } as CSSProperties}>
      <img className="ph-face" {...front} {...load} width={width} height={height} fetchPriority={eager ? "high" : undefined} />
      {[-3, -2, -1, 0, 1, 2, 3].map(z => (
        <span key={z} className="ph-edge" style={{ "--z": z } as CSSProperties} aria-hidden="true" />
      ))}
      <span className="ph-side" aria-hidden="true" />
      <img className="ph-face ph-back" {...back} {...load} width={width} height={height} />
      </div>
    </div>
  );
}

/**
 * The philosophy: turn it over. Mughal jewellers finished the hidden side of a
 * jewel as richly as the side that shows, so each object here is met from the
 * front and then turned by the scroll: a bracelet, a mirror, and the Maharajah.
 */
export default function Philosophy() {
  const page = useRef<HTMLElement>(null);
  const veiled = useVeiledMark(page, ".ph h1, .ph h2, .ph-words, .ph-jewel, .ph-glasses, .cheetah-crest");

  useGunMotion(page, ({ gsap, ScrollTrigger }, el) => {
    el.dataset.turning = "";
    el.querySelectorAll<HTMLElement>(".ph-turn").forEach(section => {
      const canvas = section.querySelector("canvas");
      const frames: HTMLImageElement[] = [];
      const pen = canvas?.getContext("2d");
      const state = { turn: 0 };
      const draw = () => {
        if (!canvas || !pen) return section.style.setProperty("--turn", state.turn.toFixed(4));
        const at = Math.round(state.turn * GLASSES.last);
        for (let d = 0; d <= GLASSES.last; d++) {
          const image = [frames[at - d], frames[at + d]].find(f => f?.complete && f.naturalWidth);
          if (!image) continue;
          pen.clearRect(0, 0, canvas.width, canvas.height);
          pen.drawImage(image, 0, 0, canvas.width, canvas.height);
          canvas.dataset.ready = "";
          return;
        }
      };
      if (canvas)
        ScrollTrigger.create({
          trigger: section,
          start: "top 250%",
          once: true,
          onEnter: () => {
            for (let i = 0; i <= GLASSES.last; i++) {
              const image = new Image();
              image.onload = draw;
              image.src = GLASSES.file(i);
              frames[i] = image;
            }
          },
        });
      // It rests on each side for a while, and turns between.
      gsap.timeline({ scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.7 } })
        .to(state, { turn: 1, duration: 0.66, ease: "sine.inOut", onUpdate: draw }, 0.12)
        .set({}, {}, 1);
    });
    return () => delete el.dataset.turning;
  });

  return (
    <main ref={page} className="ph">
      <CheetahBar tone="dark" />
      <HeaderWordmark dark={false} veiled={veiled} />

      <header className="ph-turn ph-bracelet">
        <div className="ph-stage">
          <h1 id="philosophy-title">
            <span>Diamonds are made</span> <span>in the rough.</span>
          </h1>
          <Jewel
            name="bracelet"
            eager
            width={2800}
            height={680}
            front={{ src: `${ART}/bracelet-front.webp`, alt: "The front of a Mughal gold bracelet: carved emeralds and diamonds" }}
            back={{ src: `${ART}/bracelet-back.webp`, alt: "The back of the same bracelet, covered in red and green enamel flowers" }}
          />
          <div className="ph-words">
            <p>The stones face the world. The flowers on the back are for the one who wears it.</p>
            <small>Bracelet, Mughal India, 1700s. The Cleveland Museum of Art.</small>
          </div>
        </div>
      </header>

      <section className="ph-belief" aria-label="What the house believes">
        <p>
          The jewellers of Mughal India finished the side that lies against the skin as richly as the side that shows.
          Only the wearer knew. That is our idea of luxury.
        </p>
      </section>

      <section className="ph-turn ph-mirror" aria-labelledby="ph-mask-title">
        <div className="ph-stage">
          <Jewel
            name="mirror"
            width={1200}
            height={1150}
            front={{ src: `${ART}/mirror-flowers.webp`, alt: "The back of a pale jade hand mirror, inlaid with red flowers in gold" }}
            back={{ src: `${ART}/mirror-glass.webp`, alt: "The glass of the same mirror, holding a woman in the lace-edged Masquerade glasses" }}
          />
          <div className="ph-words">
            <h2 id="ph-mask-title">To see, and not be seen.</h2>
            <Link href="/collection/masquerade" className="house-cartouche">
              The Masquerade
            </Link>
            <small>Jade mirror, India, early 1700s. The Cleveland Museum of Art. The reflection is ours.</small>
          </div>
        </div>
      </section>

      <section className="ph-turn ph-revival" aria-labelledby="vintage-revival-title">
        <div className="ph-stage">
          <h2 id="vintage-revival-title">Vintage revival</h2>
          <div className="ph-glasses">
            <img
              src={GLASSES.file(0)}
              alt="The Maharajah glasses from the front: gold octagonal frames with red lenses"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
            />
            <canvas width="1280" height="720" aria-hidden="true" />
            <img
              className="ph-glasses-side"
              src={GLASSES.file(GLASSES.last)}
              alt="The Maharajah glasses from the side: the temple is an engraved gold rifle with a wooden stock"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="ph-words">
            <p>Cheeta brings the shapes and details of the seventies and nineties into eyewear and jewellery.</p>
            <p>Maharajah has octagonal lenses, and each of its temples is a rifle.</p>
            <Link href="/collection/barrel" className="house-cartouche">
              The Gun Collection
            </Link>
          </div>
        </div>
      </section>

      <section className="ph-eisa" aria-labelledby="ph-eisa-title">
        <AlbumMount>
          <img
            src={`${ART}/eisa.webp`}
            width="816"
            height="512"
            alt="Eisa Saidi, founder of Cheeta Jewels, on a leather sofa in a room with flowered walls"
            loading="lazy"
            decoding="async"
          />
        </AlbumMount>
        <div className="ph-words">
          <h2 id="ph-eisa-title">In the ring, he was The Cheetah.</h2>
          <blockquote>
            “Feeling out of place never stopped me from being who I was. And neither should it stop anyone.”
          </blockquote>
          <p>
            Eisa Saidi gave the house his fighting name. His father’s gallery is{" "}
            <Link href="/hayrat">Hayrat</Link>, which means wonder in Urdu.
          </p>
          <Link href="/founder" className="house-cartouche">
            Meet Eisa Saidi
          </Link>
        </div>
      </section>

      <HouseFooter />
    </main>
  );
}
