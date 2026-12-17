import { useEffect, useRef, type ReactNode } from "react";
import { useParams } from "wouter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import GunBarrels from "@/components/gun/GunBarrels";
import GunCase from "@/components/gun/GunCase";
import GunFilm from "@/components/gun/GunFilm";
import GunInvitation from "@/components/gun/GunInvitation";
import { HouseFooter } from "@/components/HouseFooter";
import GunLineage from "@/components/gun/GunLineage";
import { useChromeTone } from "@/hooks/useChromeTone";
import { useChromeVeil } from "@/hooks/useChromeVeil";
import NotFound from "./NotFound";
import "@/components/GunCampaign.css";

/**
 * A workbench for the Gun Collection's scenes: each one is built and checked
 * here on its own before it joins /collection/barrel. Removed at assembly.
 */
const SCENES: Record<string, { name: string; render: () => ReactNode }> = {
  "scene-1": { name: "The film", render: () => <GunFilm /> },
  "scene-2": { name: "The barrels", render: () => <GunBarrels /> },
  "scene-3": { name: "The lineage", render: () => <GunLineage /> },
  "scene-4": { name: "The case", render: () => <GunCase /> },
  "scene-5": {
    name: "The invitation",
    render: () => (
      <>
        <GunInvitation />
        <HouseFooter lace={false} />
      </>
    ),
  },
};

export default function GunLab() {
  const { scene = "" } = useParams<{ scene: string }>();
  const entry = SCENES[scene];
  const stage = useRef<HTMLDivElement>(null);
  // The chrome never sits on a heading, a line, a control or a product.
  const veil = useChromeVeil(stage, ":is(h1, h2, h3, p, a, button, figure, [data-product])");
  const tone = useChromeTone();

  useEffect(() => {
    const before = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const described = meta?.content;
    document.title = "Maharajah, The Gun Collection · Cheeta Jewels";
    if (meta)
      meta.content =
        "Maharajah: gold eyewear drawn from the double-barrel guns of the Mughal hunt. Shown only at the Cheeta Jewels showroom.";
    return () => {
      document.title = before;
      if (meta && described !== undefined) meta.content = described;
    };
  }, []);

  if (!entry) return <NotFound />;
  return (
    <main className="collection-page collection-barrel gun-lab" data-scene={scene}>
      <CheetahBar tone={tone.paw === "night" ? "light" : "dark"} veiled={veil.paw} />
      <HeaderWordmark dark={tone.monogram === "night"} veiled={veil.monogram} />
      <div ref={stage}>{entry.render()}</div>
      {/* Room to scroll the scene through and out of view. */}
      <div className="gun-lab-after" aria-hidden="true" />
    </main>
  );
}
