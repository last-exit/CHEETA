import { useEffect, useRef, useState } from "react";
import { Link, Redirect, useParams } from "wouter";
import CampaignImageDialog from "@/components/CampaignImageDialog";
import MasqueradeCampaign from "@/components/MasqueradeCampaign";
import MasqueradeCinema from "@/components/MasqueradeCinema";
import MasqueradeSculpture from "@/components/MasqueradeSculpture";
import MasqueradeArcade from "@/components/MasqueradeArcade";
import MasqueradeCoda from "@/components/MasqueradeCoda";
import CollectionShowroom from "@/components/CollectionShowroom";
import { MASQUERADE_CINEMA, cinemaPreview } from "@/lib/masqueradeCinema";
import GunCollection from "@/components/gun/GunCollection";
import { useChromeTone } from "@/hooks/useChromeTone";
import { useChromeVeil } from "@/hooks/useChromeVeil";
import CollectionCampaign from "@/components/CollectionCampaign";
import { HouseFooter } from "@/components/HouseFooter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import { collectionTitle } from "@/lib/collectionPresentation";
import { readBrandAnchors } from "@/lib/brandChrome";
import { useEditorialMotion } from "@/hooks/useEditorialMotion";
import { COLLECTIONS } from "@/data/collections";
import NotFound from "./NotFound";
import "./CollectionDetail.css";

export default function CollectionDetail() {
  const params = useParams<{ id: string }>();
  const rawId = (params.id || "barrel").toLowerCase();
  if (["maharaja", "maharajah", "gun"].includes(rawId))
    return (
      <Redirect
        to={`/collection/barrel${typeof window === "undefined" ? "" : window.location.hash}`}
        replace
      />
    );
  if (rawId !== "barrel" && rawId !== "masquerade") return <NotFound />;
  return <ActiveCollection key={rawId} id={rawId} />;
}

function ActiveCollection({ id }: { id: "barrel" | "masquerade" }) {
  const collection = COLLECTIONS[id];
  const next = COLLECTIONS[collection.nextId];
  const opening = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLElement>(null);
  useEditorialMotion(page, collection.id === "masquerade" && collection.id);
  const [activePhotograph, setActivePhotograph] = useState<number | null>(null);
  const [lightPaw, setLightPaw] = useState(true);
  const [lightMonogram, setLightMonogram] = useState(true);
  const gun = collection.id === "barrel";
  // On the Gun page the monogram and paw take the tone of the room beneath
  // them, and step aside while words or a product pass under them.
  const chromeTone = useChromeTone();
  const chromeVeil = useChromeVeil(page, ":is(h1, h2, h3, p, a, button, figure, [data-product], .lin-plate, .lin-crown)");

  // Each collection names itself in the tab and in search results.
  useEffect(() => {
    const before = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const described = meta?.content;
    document.title = gun
      ? "Maharajah, The Gun Collection · Cheeta Jewels"
      : `${collectionTitle(collection.title)} · Cheeta Jewels`;
    if (meta && gun)
      meta.content =
        "Maharajah: gold eyewear drawn from the double-barrel guns of the Mughal hunt. Shown only at the Cheeta Jewels showroom.";
    return () => {
      document.title = before;
      if (meta && described !== undefined) meta.content = described;
    };
  }, [gun, collection.title]);
  const title = collectionTitle(collection.title);
  const cinematic =
    collection.id === "masquerade" &&
    (MASQUERADE_CINEMA.available ||
      cinemaPreview(
        typeof window === "undefined" ? "" : window.location.search
      ));

  useEffect(() => {
    let frame = 0;
    const syncNavigation = () => {
      frame = 0;
      const filmBottom = opening.current?.getBoundingClientRect().bottom ?? 0;
      const cinema = page.current?.querySelector<HTMLElement>(
        "[data-cinema-visual]"
      );
      const cinemaRect = cinema?.getBoundingClientRect();
      const cinemaAt = (x: number, y: number) =>
        Boolean(
          cinemaRect &&
            cinemaRect.left <= x &&
            cinemaRect.right >= x &&
            cinemaRect.top <= y &&
            cinemaRect.bottom >= y
        );
      const lightCinema =
        cinema?.closest<HTMLElement>(".masquerade-cinema-sequence")?.dataset
          .monogram === "light";
      const images = Array.from(
        page.current?.querySelectorAll<HTMLElement>(
          '[data-campaign-dark="true"]'
        ) ?? []
      );
      const onDarkImage = (x: number, y: number) =>
        images.some(image => {
          if (
            image instanceof HTMLImageElement &&
            (!image.complete || !image.naturalWidth)
          )
            return false;
          const rect = image.getBoundingClientRect();
          if (image.dataset.campaignShape === "circle") {
            const dx = (x - rect.left - rect.width / 2) / (rect.width / 2);
            const dy = (y - rect.top - rect.height / 2) / (rect.height / 2);
            return dx * dx + dy * dy <= 1;
          }
          return (
            rect.left <= x &&
            rect.right >= x &&
            rect.top <= y &&
            rect.bottom >= y
          );
        });
      const { paw, monogram } = readBrandAnchors();
      setLightPaw(
        cinemaAt(paw.x, paw.y)
          ? window.innerWidth < 768 && lightCinema
          : filmBottom > paw.y || onDarkImage(paw.x, paw.y)
      );
      setLightMonogram(
        cinemaAt(monogram.x, monogram.y)
          ? lightCinema
          : filmBottom > monogram.y || onDarkImage(monogram.x, monogram.y)
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(syncNavigation);
    };
    syncNavigation();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    page.current?.addEventListener("load", schedule, true);
    const root = page.current;
    const toneObserver = new MutationObserver(schedule);
    if (root)
      toneObserver.observe(root, {
        subtree: true,
        attributes: true,
        attributeFilter: ["data-campaign-dark"],
      });
    return () => {
      toneObserver.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root?.removeEventListener("load", schedule, true);
    };
  }, [collection.id, cinematic]);

  return (
    <main
      ref={page}
      className={`collection-page collection-${collection.id}`}
    >
      {gun && (
        <a className="gun-skip-link" href="#gun-collection">
          Skip to the collection
        </a>
      )}
      <CheetahBar
        tone={gun ? (chromeTone.paw === "night" ? "light" : "dark") : cinematic || lightPaw ? "light" : "dark"}
        veiled={gun && chromeVeil.paw}
      />
      <HeaderWordmark
        dark={gun ? chromeTone.monogram === "night" : cinematic || lightMonogram}
        veiled={gun && chromeVeil.monogram}
      />
      {!cinematic && collection.id !== "barrel" && (
        <div ref={opening}>
          <CollectionCampaign key={collection.id} collection={collection} />
        </div>
      )}

      {cinematic ? (
        <MasqueradeCinema key={`${collection.id}-cinema`} />
      ) : collection.id === "masquerade" ? (
        <MasqueradeCampaign
          key={collection.id}
          collection={collection}
          inspect={setActivePhotograph}
        />
      ) : (
        <GunCollection key={collection.id} />
      )}

      {cinematic && (
        <>
          <MasqueradeSculpture />
          <MasqueradeArcade />
          <MasqueradeCoda />
          <CollectionShowroom collection="masquerade" tone="gold" />
        </>
      )}

      {!gun && (
      <nav
        id="collection-next"
        className="collection-next house-container"
        aria-label="Next collection"
      >
        <p className="collection-next-label">Next</p>
        <Link
          href={`/collection/${collection.nextId}`}
          className="house-cartouche"
          data-tone={collection.id === "masquerade" ? "gold" : undefined}
        >
          <h2>{collectionTitle(next?.title ?? collection.nextName)}</h2>
        </Link>
      </nav>
      )}
      <HouseFooter lace={!cinematic && !gun} tone={gun ? "paper" : undefined} />
      {activePhotograph !== null && (
        <CampaignImageDialog
          key={`${collection.id}-photographs`}
          title={title}
          images={collection.stills}
          initial={activePhotograph}
          dismiss={() => setActivePhotograph(null)}
        />
      )}
    </main>
  );
}
