import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { HouseFooter } from "@/components/HouseFooter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import HomeCinema from "@/components/HomeCinema";
import HomeObjectStudy from "@/components/HomeObjectStudy";
import HomeMasquerade from "@/components/HomeMasquerade";
import HomeRetail from "@/components/HomeRetail";
import HomeWorld, { WorldCard } from "@/components/HomeWorld";
import CheetahCrest from "@/components/CheetahCrest";
import { responsiveImage } from "@/lib/responsiveImage";
import { useEditorialMotion } from "@/hooks/useEditorialMotion";
import { readBrandAnchors } from "@/lib/brandChrome";
import "./Home.css";
import "./HomeGallery.css";

/** A room on album paper, laid over the garden painting at either side. */
function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="home-sheet-stage">
      <span className="home-sheet-gutter home-sheet-gutter-left" data-home-dark="true" aria-hidden="true" />
      <span className="home-sheet-gutter home-sheet-gutter-right" data-home-dark="true" aria-hidden="true" />
      <div className="home-sheet">{children}</div>
    </div>
  );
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
      setLightPaw(dark(paw.x, paw.y));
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
              ".world-card, .home-sheet :is(h2, p, a, img, figure, .home-masquerade-arcade, .home-masquerade-pendant, .home-retail-ledge)"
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

      {/* The painted garden, walked in three stretches, with the house's
          rooms standing between them. */}
      <HomeWorld
        from={0}
        to={57}
        still={54}
        alt="A painted Mughal garden: a river, a marble pavilion among cypresses, and a cheetah running after deer."
      >
        <WorldCard
          labelledBy="home-cheetahs-title"
          picture={
            <img
              {...responsiveImage("/mughal/akbar-cheetahs.webp", "640px")}
              className="home-akbar"
              alt="Part of a page from the Akbarnama, about 1604: a cheetah springing on a deer at the emperor's hunt."
              width="804"
              height="1262"
              loading="lazy"
              decoding="async"
            />
          }
        >
          <h2 id="home-cheetahs-title">Kept by emperors.</h2>
          <p>The Mughal emperors hunted with trained cheetahs, and had them painted in the chronicles of their reigns.</p>
        </WorldCard>
        <WorldCard>
          <CheetahCrest className="world-crest" />
          <p>The house carries the same name. “The Cheetah” was Eisa Saidi’s name in the ring.</p>
          <Link href="/founder" className="house-cartouche" data-tone="gold">
            Meet Eisa Saidi
          </Link>
        </WorldCard>
      </HomeWorld>

      <Sheet>
        <HomeObjectStudy />
      </Sheet>

      <HomeWorld
        from={58}
        to={109}
        still={84}
        alt="The same garden at dusk: the marble pavilion, its arches lit from within."
      >
        <WorldCard>
          <p className="world-card-line">
            In the old palaces, carved stone screens let the women of the court watch without being seen. The Masquerade is worn the same way.
          </p>
        </WorldCard>
      </HomeWorld>

      <Sheet>
        <HomeMasquerade />
        <HomeRetail />
      </Sheet>

      <HomeWorld
        from={110}
        to={151}
        still={151}
        alt="A marble cheetah at rest on a red stone plinth in the garden behind the pavilion."
      >
        <WorldCard labelledBy="home-house-title">
          <h2 id="home-house-title">Diamonds are made in the rough.</h2>
          <Link href="/philosophy" className="house-cartouche" data-tone="gold">
            Read the philosophy
          </Link>
        </WorldCard>
      </HomeWorld>

      <HouseFooter garden={false} />
    </main>
  );
}
