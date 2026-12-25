/** Development only: test screens: four homepages, the Gun opening and the Masquerade opening. */
import { useEffect, useState } from "react";
import { Redirect, useParams } from "wouter";
import CheetahBar from "@/components/CheetahBar";
import HeaderWordmark from "@/components/HeaderWordmark";
import { HouseFooter } from "@/components/HouseFooter";
import GunHunt from "@/components/gun/GunHunt";
import MasqueradeCinema from "@/components/MasqueradeCinema";
import { Link } from "wouter";
import { Leaf, Maharajah, Palace, Rider } from "./Homes";
import { Hunt, Names, Ride } from "./Four";
import OldHome from "./OldHome";
import { FRAMED, Framed } from "./Frame";
import "./Lab.css";

/** The four that open with the Icon Livin' hero, then the earlier four that did not. */
const KEPT = { ride: Ride, hunt: Hunt, names: Names } as const;
const HOMES = { ...KEPT, rider: Rider, palace: Palace, leaf: Leaf, maharajah: Maharajah } as const;
type HomeName = keyof typeof HOMES;

export default function Lab() {
  const { screen = "" } = useParams<{ screen?: string }>();
  if (screen === "album") return <Redirect to="/" />;
  if (screen === "old") return <OldHome />;
  const page = screen.replace(/^in-/, "");
  return page !== screen && page in FRAMED ? <Framed page={page} /> : <Screen />;
}

function Screen() {
  const { screen = "ride" } = useParams<{ screen?: string }>();
  const night = screen === "masquerade";
  const [top, setTop] = useState(true);
  useEffect(() => {
    const sync = () => setTop(window.scrollY < window.innerHeight * (screen in KEPT ? 0.95 : 0.5));
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [screen]);
  const Home = screen in HOMES ? HOMES[screen as HomeName] : undefined;
  const overPicture = night || (screen in KEPT && top);
  return (
    <main className={`lab lab-${screen}`} data-night={night || undefined} data-paw-paper={!top || undefined}>
      <CheetahBar tone={overPicture ? "light" : "dark"} />
      <HeaderWordmark dark={overPicture} veiled={Home !== undefined && (!top || screen === "leaf")} />
      {screen === "gun" ? <GunHunt /> : night ? <div className="collection-masquerade"><MasqueradeCinema /></div> : Home ? <Home /> : null}
      <HouseFooter />
      {Home && (
        <nav className="lab-pick" aria-label="Homepage designs">
          {Object.keys(KEPT).map((name, i) => (
            <Link key={name} href={`/lab/${name}`} aria-current={name === screen ? "page" : undefined}>{i + 1}</Link>
          ))}
        </nav>
      )}
    </main>
  );
}
