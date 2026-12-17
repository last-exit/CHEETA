import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { responsiveImage } from "@/lib/responsiveImage";
import "./GunFilm.css";

const FILM = "/videos/barrel.mp4";
const POSTER = "/home/films/horseback.webp";
/** On a tall screen the landscape poster is cropped to the full height. */
const POSTER_SIZES = "(orientation: portrait) 180vh, 100vw";

/**
 * Scene 1, the film. The horseback film fills the first screen; its poster is
 * a real <img> painted first (the page's LCP), and stays if the film cannot
 * play. The title sits bottom-left over a soft night scrim.
 */
export default function GunFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const root = useRef<HTMLElement>(null);
  const poster = responsiveImage(POSTER, POSTER_SIZES);

  // Leaving: the film pushes in and sinks into the night of the next room.
  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    let kill = () => {};
    let cancelled = false;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = el.querySelector<HTMLElement>(".gun-film-media")!;
      const title = el.querySelector<HTMLElement>(".gun-film-title")!;
      const night = el.querySelector<HTMLElement>(".gun-film-night")!;
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: ({ progress: p }) => {
          media.style.transform = `scale(${1 + p * 0.08})`;
          title.style.transform = `translate3d(0, ${-p * 14}svh, 0)`;
          title.style.opacity = String(1 - Math.min(1, p * 1.6));
          night.style.opacity = String(Math.min(1, p * 1.1));
        },
      });
      kill = () => trigger.kill();
    });
    return () => {
      cancelled = true;
      kill();
    };
  }, [reduced]);

  // Play only while the film is on screen and the tab is visible.
  useEffect(() => {
    const film = video.current;
    if (!film || reduced || failed) return;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) void film.play().catch(() => {});
      else film.pause();
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    seen.observe(film);
    document.addEventListener("visibilitychange", sync);
    return () => {
      seen.disconnect();
      document.removeEventListener("visibilitychange", sync);
      film.pause();
    };
  }, [reduced, failed]);

  const toggleSound = () => {
    const film = video.current;
    if (!film) return;
    film.muted = !film.muted;
    setMuted(film.muted);
    if (!film.muted) void film.play().catch(() => {});
  };

  return (
    <section ref={root} id="gun-collection" className="gun-film" data-chrome="night" aria-labelledby="gun-film-title" data-playing={playing || undefined}>
      <link rel="preload" as="image" href={poster.src} imageSrcSet={poster.srcSet} imageSizes={poster.sizes} fetchPriority="high" />
      <div className="gun-film-media">
      <img
        className="gun-film-poster"
        {...poster}
        alt="A rider on horseback in the open country, from the Gun Collection film"
        width={1280}
        height={714}
        fetchPriority="high"
        decoding="async"
      />
      {!reduced && !failed && (
        <video
          ref={video}
          className="gun-film-video"
          src={FILM}
          poster={poster.src}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onError={() => setFailed(true)}
        />
      )}
      </div>
      {/* A warm gold grade, so the film belongs to the house's light. */}
      <div className="gun-film-grade" aria-hidden="true" />
      <div className="gun-film-scrim" aria-hidden="true" />
      {/* The film mounted as an album painting: a double gilt rule, cusped corners. */}
      <div className="gun-film-frame" aria-hidden="true">
        {(["tl", "tr", "bl", "br"] as const).map(corner => (
          <svg key={corner} className="gun-film-corner" data-corner={corner} viewBox="0 0 64 64" focusable="false">
            <path d="M1 63V14Q1 1 14 1H63" />
            <path d="M8 63V20Q8 8 20 8H63" />
            <circle cx="19" cy="19" r="3.2" />
            <circle cx="19" cy="11.5" r="2" />
            <circle cx="11.5" cy="19" r="2" />
            <circle cx="26.5" cy="19" r="2" />
            <circle cx="19" cy="26.5" r="2" />
          </svg>
        ))}
      </div>
      <div className="gun-film-night" data-chrome="paper" aria-hidden="true" />

      <header className="gun-film-title">
        <p className="gun-film-label">The Gun Collection</p>
        <h1 id="gun-film-title">
          <span className="gun-film-mask">
            <span className="gun-film-word">Maharajah</span>
          </span>
        </h1>
        <p className="gun-film-line">
          Gold eyewear drawn from the double-barrel guns of the Mughal hunt.
        </p>
      </header>

      {/* Sound is offered only once there is a film playing to hear. */}
      {playing && !failed && (
        <button
          type="button"
          className="house-cartouche gun-film-sound"
          data-tone="gold"
          aria-pressed={!muted}
          onClick={toggleSound}
        >
          {muted ? "Sound on" : "Sound off"}
        </button>
      )}
      <span className="gun-film-cue" aria-hidden="true" />
    </section>
  );
}
