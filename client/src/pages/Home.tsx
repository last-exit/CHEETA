import { useEffect, useRef, useState } from "react";
import { HouseFooter } from "@/components/HouseFooter";
import AlbumFrame from "@/components/AlbumFrame";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import HomeAlbum from "@/components/HomeAlbum";
import HomeCinema from "@/components/HomeCinema";
import { readBrandAnchors } from "@/lib/brandChrome";
import "./Home.css";
import "./HomeGallery.css";

/** The Icon Livin' hero, then the house as a Mughal album. Purchasing remains in Retail. */
export default function Home() {
  const page = useRef<HTMLElement>(null);
  const [heroLight, setHeroLight] = useState(true);
  /** Past the hero the paw takes a paper plaque and the monogram steps back. */
  const [past, setPast] = useState(false);

  useEffect(() => {
    const root = page.current;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const hero = root?.querySelector(".home-opening")?.getBoundingClientRect();
      if (hero) setPast(hero.bottom < readBrandAnchors().paw.y);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);

    // The painted cheetah runs in along its vine when the foot of the page arrives.
    const foot = root?.querySelector<HTMLElement>(".house-footer .cheetah-crest");
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      foot!.dataset.run = "in";
      watch.disconnect();
    }, { threshold: 0.6 });
    if (foot && foot.getBoundingClientRect().top > window.innerHeight) {
      foot.dataset.run = "wait";
      watch.observe(foot);
    }
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  const onDark = !past && heroLight;
  return (
    <main ref={page} className="home-album album-framed" data-paw-paper={past || undefined}>
      <a className="home-skip-link" href="#collections">
        Skip to the collections
      </a>
      <CheetahBar tone={onDark ? "light" : "dark"} />
      <HeaderWordmark dark={onDark} veiled={past} />
      <h1 className="sr-only">Cheeta Jewels</h1>

      <div className="home-page home-editorial home-art-direction">
        <HomeCinema onTone={setHeroLight} />
      </div>

      <AlbumFrame />
      <HomeAlbum />
      <HouseFooter />
    </main>
  );
}
