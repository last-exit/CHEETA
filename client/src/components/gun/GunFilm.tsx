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
  const poster = responsiveImage(POSTER, POSTER_SIZES);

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
    <section className="gun-film" data-chrome="night" aria-labelledby="gun-film-title" data-playing={playing || undefined}>
      <link rel="preload" as="image" href={poster.src} imageSrcSet={poster.srcSet} imageSizes={poster.sizes} fetchPriority="high" />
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
      <div className="gun-film-scrim" aria-hidden="true" />

      <header className="gun-film-title">
        <p className="gun-film-label">The Gun Collection</p>
        <h1 id="gun-film-title">Maharajah</h1>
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
