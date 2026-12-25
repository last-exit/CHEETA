/** Development only, at /lab/old: the homepage as it was before the album, to compare. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { HouseFooter } from "@/components/HouseFooter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import HomeCinema from "@/components/HomeCinema";
import HomeObjectStudy from "@/components/HomeObjectStudy";
import HomeMasquerade from "@/components/HomeMasquerade";
import HomeRetail from "@/components/HomeRetail";
import Garden, { Vine } from "@/components/Garden";
import HomePainting from "@/components/HomePainting";
import CheetahCrest from "@/components/CheetahCrest";
import { useEditorialMotion } from "@/hooks/useEditorialMotion";
import { readBrandAnchors } from "@/lib/brandChrome";
import "@/components/pawPlaque.css";
import "../Home.css";
import "../HomeGallery.css";

/** A room of its own on album paper, between two paintings. */
function Sheet({ children }: { children: ReactNode }) {
  return <div className="home-sheet">{children}</div>;
}

/** A campaign-led entrance to the house. Purchasing remains in Retail. */
export default function Home() {
  const page = useRef<HTMLElement>(null);
  const [heroLight, setHeroLight] = useState(true);
  const [lightPaw, setLightPaw] = useState(true);
  const [lightMonogram, setLightMonogram] = useState(true);
  const [veilMonogram, setVeilMonogram] = useState(false);
  useEditorialMotion(page);

  useEffect(() => {
    const root = page.current;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const media = root?.querySelectorAll<HTMLElement>(
        '[data-home-dark="true"]'
      );
      const dark = (x: number, y: number) =>
        Array.from(media ?? []).some(item => {
          const r = item.getBoundingClientRect();
          return r.left <= x && r.right >= x && r.top <= y && r.bottom >= y;
        });
      const { paw, monogram } = readBrandAnchors();
      const onDark = dark(paw.x, paw.y);
      setLightPaw(onDark);
      root?.toggleAttribute("data-paw-paper", !onDark);
      // Over a painting the paw takes a small plaque of its own, like the cards.
      root?.toggleAttribute(
        "data-paw-plaque",
        Array.from(root.querySelectorAll(".painting")).some(item => {
          const r = item.getBoundingClientRect();
          return r.top <= paw.y && r.bottom >= paw.y;
        })
      );
      setLightMonogram(dark(monogram.x, monogram.y));
      // The floating monogram steps back while a heading or picture passes
      // under it, so it never sits on a word or a face.
      const mark = document
        .querySelector(".house-wordmark-symbol")
        ?.getBoundingClientRect();
      const pad = 12;
      setVeilMonogram(
        Boolean(mark && mark.width > 0) &&
          Array.from(
            root?.querySelectorAll<HTMLElement>(
              ".painting, .home-sheet :is(h2, p, a, img, figure, .home-masquerade-arcade, .home-masquerade-pendant, .home-retail-ledge, .garden img)"
            ) ?? []
          ).some(item => {
            const r = item.getBoundingClientRect();
            return (
              r.width > 0 &&
              r.left < mark!.right + pad &&
              r.right > mark!.left - pad &&
              r.top < mark!.bottom + pad &&
              r.bottom > mark!.top - pad
            );
          })
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    root?.addEventListener("load", schedule, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root?.removeEventListener("load", schedule, true);
    };
  }, [heroLight]);

  return (
    <main ref={page} className="home-page home-editorial home-art-direction">
      <a className="home-skip-link" href="#characters">
        Skip to the collections
      </a>
      <CheetahBar tone={lightPaw ? "light" : "dark"} />
      <HeaderWordmark dark={lightMonogram} veiled={veilMonogram} />
      <h1 className="sr-only">Cheeta Jewels</h1>

      <HomeCinema onTone={setHeroLight} />

      {/* Real Mughal paintings, edge to edge, with the house's rooms on
          paper between them. */}
      <HomePainting
        name="hunt"
        labelledBy="home-cheetahs-title"
        alt="A Mughal painting of a hunt: horsemen and keepers watch their cheetahs bring down blackbuck beside a river."
      >
        <CheetahCrest className="painting-crest" />
        <h2 id="home-cheetahs-title">Kept by emperors.</h2>
        <p>
          The Mughal emperors hunted with trained cheetahs. The house carries the same name: “The Cheetah” was Eisa
          Saidi’s name in the ring.
        </p>
        <Link href="/founder" className="house-cartouche" data-tone="gold">
          Meet Eisa Saidi
        </Link>
      </HomePainting>

      <Sheet>
        <Vine side="left" />
        <Vine side="right" />
        <HomeObjectStudy />
        <Garden
          plants={[
            { name: "marigold", h: 40, x: 7, phone: 14 },
            { name: "lily", h: 23, x: 15.5, wide: true },
            { name: "daisy", h: 16, x: 22, wide: true },
            { name: "pheasants", h: 11, x: 30, phone: 38 },
            { name: "mallow", h: 19, x: 39, wide: true },
            { name: "anemone", h: 13, x: 46.5, phone: 54 },
            { name: "tulip", h: 22, x: 54, wide: true },
            { name: "wagtails", h: 11, x: 62, wide: true },
            { name: "lily-yellow", h: 19, x: 70, phone: 67 },
            { name: "daisy", h: 16, x: 77.5, flip: true, wide: true },
            { name: "lily-scarlet", h: 23, x: 85, wide: true },
            { name: "marigold", h: 40, x: 93, phone: 86, flip: true },
          ]}
        />
      </Sheet>

      <HomePainting
        name="palace"
        alt="A Mughal painting of a white and red palace, its terraces and flower gardens running back to a river."
      >
        <p className="painting-line">
          In the old palaces, carved stone screens let the women of the court watch without being seen. The Masquerade
          is worn the same way.
        </p>
      </HomePainting>

      <Sheet>
        <HomeMasquerade />
        <HomeRetail />
      </Sheet>

      <HomePainting
        name="terrace"
        labelledBy="home-house-title"
        alt="A Mughal painting of a princess on a palace terrace at night, listening to musicians by candlelight."
      >
        <h2 id="home-house-title">Diamonds are made in the rough.</h2>
        <Link href="/philosophy" className="house-cartouche" data-tone="gold">
          Read the philosophy
        </Link>
      </HomePainting>

      <HouseFooter />
    </main>
  );
}
