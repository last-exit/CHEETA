import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import {
  GUN_JOURNEY,
  GUN_LENSES,
  gunCaseOpen,
  gunLensIndex,
} from "@/lib/gunJourney";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useScrollCinema } from "@/hooks/useScrollCinema";
import { cuspedArchPath } from "@/lib/palaceGeometry";
import "./CollectorCase.css";

/** A wide cusped arch, for the case seen through a palace niche. */
const NICHE_ARCH = cuspedArchPath({ aspect: 1.24, spring: 0.34, lobes: 9 });

/** One continuous scene, separate from the retail catalogue and bag. */
export default function CollectorCase({
  niche = false,
  title = "Maharajah",
  onLens,
  lenses = true,
}: {
  /** Offer the lens colour studies (their tints and selector). */
  lenses?: boolean;
  /** Show the case through a cusped arch, as a niche in a wall. */
  niche?: boolean;
  title?: string;
  /** Told the lens study's id whenever it changes, to light the room. */
  onLens?: (id: string) => void;
} = {}) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const compact = useMediaQuery("(max-width: 1023px)");
  const staticView = reduced || compact || !GUN_JOURNEY.available;
  const [attempt, setAttempt] = useState(0);
  const { root, player, screen, poster, painted, failed } = useScrollCinema(
    GUN_JOURNEY,
    staticView,
    attempt
  );
  const [lens, setLens] = useState(0);
  const [inspecting, setInspecting] = useState(false);
  const [immediate, setImmediate] = useState(false);
  const [endPainted, setEndPainted] = useState(false);
  const [stillReady, setStillReady] = useState(false);
  const [stillFailed, setStillFailed] = useState(false);
  const [near, setNear] = useState(false);
  const frameButton = useRef<HTMLButtonElement>(null);
  const restoreRetryFocus = useRef(false);
  const filterId = useId().replace(/:/g, "");
  const radios = useRef<(HTMLButtonElement | null)[]>([]);
  const stillView = staticView || failed;
  const open = stillView ? stillReady : endPainted && stillReady;
  const ready = stillView ? stillReady : painted;
  const selected = GUN_LENSES[lens];
  const InspectIcon = inspecting ? ZoomOut : ZoomIn;
  const closing = `${GUN_JOURNEY.closing}${attempt ? `?attempt=${attempt}` : ""}`;

  useEffect(() => {
    onLens?.(selected.id);
  }, [onLens, selected.id]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [root]);

  useEffect(() => {
    if (!near) return;
    let cancelled = false;
    const image = new Image();
    setStillReady(false);
    setStillFailed(false);
    image.onload = async () => {
      try {
        await image.decode();
        if (!cancelled && image.naturalWidth) setStillReady(true);
      } catch {
        if (!cancelled) setStillFailed(true);
      }
    };
    image.onerror = () => {
      if (!cancelled) setStillFailed(true);
    };
    image.src = closing;
    return () => {
      cancelled = true;
      image.onload = image.onerror = null;
    };
  }, [near, closing]);

  useEffect(() => {
    const element = root.current,
      canvas = screen.current;
    if (!element || !canvas || stillView) return;
    const update = () => {
      const isOpen = gunCaseOpen(
        Number(element.dataset.progress),
        Number(canvas.dataset.time),
        player.current?.duration ?? 0
      );
      setEndPainted(isOpen);
      if (!isOpen) setInspecting(false);
    };
    const observer = new MutationObserver(update);
    observer.observe(element, {
      attributes: true,
      attributeFilter: ["data-progress"],
    });
    observer.observe(canvas, {
      attributes: true,
      attributeFilter: ["data-time"],
    });
    update();
    return () => observer.disconnect();
  }, [root, screen, player, stillView, attempt]);

  useEffect(() => {
    if (ready && restoreRetryFocus.current) {
      frameButton.current?.focus({ preventScroll: true });
      restoreRetryFocus.current = false;
    }
  }, [ready]);

  const inspect = (keyboard: boolean) => {
    if (!ready) return;
    setImmediate(keyboard || reduced);
    if (!open) {
      const element = root.current;
      if (!element) return;
      window.scrollTo({
        top:
          window.scrollY +
          element.getBoundingClientRect().top +
          (element.offsetHeight - window.innerHeight) * 0.9,
        behavior: keyboard || reduced ? "instant" : "smooth",
      });
      return;
    }
    setInspecting(value => !value);
  };
  const keys = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && inspecting) {
      event.preventDefault();
      event.stopPropagation();
      setImmediate(true);
      setInspecting(false);
      frameButton.current?.focus({ preventScroll: true });
    } else if (
      open &&
      lenses &&
      [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End",
      ].includes(event.key)
    ) {
      event.preventDefault();
      event.stopPropagation();
      setImmediate(true);
      const next = gunLensIndex(lens, event.key);
      setLens(next);
      if ((event.target as HTMLElement).closest(".collector-case-lenses"))
        radios.current[next]?.focus({ preventScroll: true });
    }
  };
  const retry = () => {
    restoreRetryFocus.current = true;
    setEndPainted(false);
    setInspecting(false);
    setAttempt(value => value + 1);
  };

  return (
    <>
      <section
        ref={root}
        id="collectors-case"
        className="collector-case"
        data-campaign-chapter="the-collectors-case"
        data-static={staticView}
        data-fallback={stillView}
        data-painted={painted && !stillView}
        data-inspecting={inspecting}
        data-immediate={immediate || reduced}
        data-open={open}
        data-lens={selected.id}
        style={
          { "--case-scroll": `${GUN_JOURNEY.scrollVh}svh` } as CSSProperties
        }
        aria-labelledby="collector-case-title"
        aria-describedby="collector-case-instructions"
        onKeyDown={keys}
      >
        <div
          className="collector-case-stage"
          data-campaign-dark={inspecting && !compact}
          aria-busy={!ready && !failed && !stillFailed}
        >
          {niche && (
            <svg width="0" height="0" className="collector-case-defs" aria-hidden="true" focusable="false">
              <clipPath id={`${filterId}-arch`} clipPathUnits="objectBoundingBox">
                <path d={NICHE_ARCH} />
              </clipPath>
            </svg>
          )}
          <div
            className="collector-case-window"
            style={niche ? { clipPath: `url(#${filterId}-arch)` } : undefined}
          >
          <div className="collector-case-world">
            <img
              ref={poster}
              className="collector-case-poster"
              src={stillView ? closing : GUN_JOURNEY.opening}
              alt="A wood and brass collector’s case in a pale Mughal-inspired palace, holding one octagonal Maharajah frame"
              width={GUN_JOURNEY.width}
              height={GUN_JOURNEY.height}
              loading={near ? "eager" : "lazy"}
              decoding="async"
            />
            {!staticView && (
              <>
                <video
                  ref={player}
                  className="collector-case-source"
                  muted
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  tabIndex={-1}
                />
                <canvas
                  ref={screen}
                  className="collector-case-screen"
                  aria-hidden="true"
                />
              </>
            )}
            {/* One tinted glass per lens study; switching cross-fades them. */}
            {lenses && GUN_LENSES.filter(study => study.filter !== "none").map(study => (
              <svg
                key={study.id}
                className="collector-case-lens-tint"
                viewBox={`0 0 ${GUN_JOURNEY.width} ${GUN_JOURNEY.height}`}
                aria-hidden="true"
                data-visible={open && selected.id === study.id}
                style={{ filter: study.filter }}
              >
                <defs>
                  <clipPath id={`${filterId}-lenses-${study.id}`}>
                    <path d={GUN_JOURNEY.lensMask} />
                  </clipPath>
                </defs>
                <image
                  href={near ? closing : undefined}
                  width={GUN_JOURNEY.width}
                  height={GUN_JOURNEY.height}
                  clipPath={`url(#${filterId}-lenses-${study.id})`}
                />
              </svg>
            ))}
          </div>
          </div>
          {niche && (
            <svg className="collector-case-arch" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d={NICHE_ARCH} vectorEffect="non-scaling-stroke" />
            </svg>
          )}
          <button
            ref={frameButton}
            type="button"
            className="collector-case-inspect"
            aria-label={
              !open
                ? "Open the Maharajah case"
                : inspecting
                  ? "Return to the full case"
                  : "Look closer at Maharajah"
            }
            aria-pressed={inspecting}
            disabled={!ready}
            onFocus={event => {
              if (event.currentTarget.matches(":focus-visible"))
                setImmediate(true);
            }}
            onClick={event => inspect(event.detail === 0)}
          >
            {open && (
              <span className="collector-case-inspect-icon" aria-hidden="true">
                <InspectIcon size={17} strokeWidth={1.25} />
              </span>
            )}
          </button>
          <header className="collector-case-heading">
            <h2 id="collector-case-title">{title}</h2>
            {niche && !stillView && (
              <p className="collector-case-hint" aria-hidden="true">
                {open ? "Select the frame to look closer." : "Scroll to open the case."}
              </p>
            )}
          </header>
          {lenses && (
          <div className="collector-case-selection" hidden={!open}>
            <span className="collector-case-lenses-label" id={`${filterId}-lenses-label`}>
              Lenses
            </span>
            <div
              className="collector-case-lenses"
              role="radiogroup"
              aria-labelledby={`${filterId}-lenses-label`}
            >
              {GUN_LENSES.map((study, index) => (
                <button
                  key={study.id}
                  ref={node => {
                    radios.current[index] = node;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected.id === study.id}
                  tabIndex={selected.id === study.id ? 0 : -1}
                  data-lens={study.id}
                  onClick={event => {
                    setImmediate(event.detail === 0);
                    setLens(index);
                  }}
                >
                  <span className="collector-case-swatch" aria-hidden="true" />
                  {study.label}
                </button>
              ))}
            </div>
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              {open ? `${selected.label} lenses` : ""}
            </span>
          </div>
          )}
          {(failed || stillFailed) && (
            <div className="collector-case-error" role="status">
              <span>
                {stillFailed
                  ? "the view couldn’t load"
                  : "the film couldn’t load"}
              </span>
              <button type="button" onClick={retry}>
                retry
              </button>
            </div>
          )}
        </div>
        <p id="collector-case-instructions" className="sr-only">
          {!stillView && "Scroll to open the case, or activate it to open. "}
          One pair is shown at a time.{" "}
          {lenses && "Choose Ruby, Smoke or Amber lenses; arrow keys, Home and End change them. "}
          Select the frame for a closer view; Escape returns to the full case.
        </p>
      </section>
    </>
  );
}
