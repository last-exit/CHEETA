import { useEffect, useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { FULL, clamp, ease, isStill, isUpright, showPicture, type Stop } from "@/lib/albumPicture";
import { createGallop, type Gait, type Gallop } from "@/lib/gallop";
import { HouseLink, toStory } from "./AlbumStory";

/**
 * The first picture under the hero: the Met's Shah Jahan Hunting Blackbuck with Trained Cheetahs
 * (2019.445.2, CC0). The eye travels across it, and its two running cheetahs and the small buck
 * really run: each is lifted from the painting itself, with the ground beneath it repainted from
 * the ground around it. As the painting settles onto the paper, one cheetah and the buck run on out
 * of it, as figures in Mughal albums cross their borders. Until those pieces arrive, and with
 * reduced motion, it is the painting as it is.
 */
const PAINTING = { w: 2185, h: 1420 };

/** The whole hunt, then the cheetahs let go, then the catch; last, the painting settles beside its story. */
const WIDE: Stop[] = [
  { at: 0.02, pane: FULL, look: { wide: 1, x: 0.5, y: 0.5 } },
  { at: 0.24, pane: FULL, look: { wide: 0.62, x: 0.42, y: 0.56 } },
  { at: 0.46, pane: FULL, look: { wide: 0.53, x: 0.768, y: 0.49 } },
  { at: 0.54, pane: FULL, look: { wide: 0.53, x: 0.768, y: 0.49 } },
  { at: 0.88, pane: { x: 0.055, y: 0.1, w: 0.52, h: 0.8 }, look: { wide: 0.392, x: 0.767, y: 0.352 } },
];
const TALL: Stop[] = [
  { at: 0.02, pane: FULL, look: { wide: 0.3, x: 0.16, y: 0.5 } },
  { at: 0.24, pane: FULL, look: { wide: 0.27, x: 0.44, y: 0.6 } },
  { at: 0.46, pane: FULL, look: { wide: 0.3, x: 0.79, y: 0.5 } },
  { at: 0.54, pane: FULL, look: { wide: 0.3, x: 0.79, y: 0.5 } },
  { at: 0.88, pane: { x: 0.058, y: 0.07, w: 0.78, h: 0.55 }, look: { wide: 0.3, x: 0.808, y: 0.4 } },
];
/** The chase through the painting, then on across the paper. */
const CHASE = [0.02, 0.46];
const BEYOND = [0.42, 0.93];

/** Everything below is in the painting's own pixels. `run` is when it goes (0 to 2, with the eye) and how far; `beyond`, how far past that it runs out of the picture. */
type Runner = { id: string; x: number; y: number; w: number; h: number; run: { from: number; to: number; dx: number; dy: number; arc: number; stride: number; leap: number; beyond?: { wide: number; tall: number; dy: number; arc: number } }; gait: Gait };
const RUNNERS: Runner[] = [
  { id: "buck", x: 1310, y: 480, w: 370, h: 205, run: { from: 0.85, to: 1.98, dx: 310, dy: 62, arc: -46, stride: 205, leap: 15, beyond: { wide: 815, tall: 800, dy: 6, arc: -40 } }, gait: { belly: 0.56, split: [0.5, 0.68], reach: 20, gather: 16, back: 4, tail: 0.36, whip: 15 } },
  { id: "cheetah-a", x: 735, y: 655, w: 460, h: 165, run: { from: 0.3, to: 1.98, dx: 452, dy: -140, arc: -34, stride: 176, leap: 9, beyond: { wide: 745, tall: 590, dy: 42, arc: -30 } }, gait: { belly: 0.5, split: [0.57, 0.66], reach: 30, gather: 15, back: 7, tail: 0.2, whip: 11 } },
  { id: "cheetah-b", x: 720, y: 930, w: 440, h: 165, run: { from: 0.4, to: 1.98, dx: 205, dy: 0, arc: -8, stride: 172, leap: 8 }, gait: { belly: 0.5, split: [0.5, 0.62], reach: 26, gather: 15, back: 6, tail: 0.2, whip: 10 } },
];
const GROUND = [
  { id: "ground-cheetah-a", x: 690, y: 600, w: 560, h: 250 },
  { id: "ground-cheetah-b", x: 700, y: 880, w: 500, h: 240 },
  { id: "ground-buck", x: 1300, y: 440, w: 420, h: 260 },
];
/** The trees they run behind. */
const LEAVES = { id: "leaves", x: 1120, y: 440, w: 610, h: 700 };
/** Room around a runner for its stride to open. */
const ROOM = 44;

const file = (id: string) => `/home/hunt/${id}.webp`;
const place = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => ({
  left: `${(x / PAINTING.w) * 100}%`,
  top: `${(y / PAINTING.h) * 100}%`,
  width: `${(w / PAINTING.w) * 100}%`,
  height: `${(h / PAINTING.h) * 100}%`,
});

export default function HomeHunt() {
  const run = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const gallops = useRef<(Gallop | null)[]>([]);
  const last = useRef(0);

  const chase = (p: number) => {
    last.current = p;
    const el = stage.current;
    if (!el || el.dataset.live !== "true") return;
    const unit = el.querySelector<HTMLElement>("[data-camera]")!.offsetWidth / PAINTING.w;
    const at = clamp((p - CHASE[0]) / (CHASE[1] - CHASE[0])) * 2;
    const onward = ease(clamp((p - BEYOND[0]) / (BEYOND[1] - BEYOND[0])));
    const far = isUpright(el) ? "tall" : "wide";
    RUNNERS.forEach((r, i) => {
      const gallop = gallops.current[i];
      if (!gallop) return;
      const { from, to, dx, dy, arc, stride, leap, beyond } = r.run;
      const t = ease(clamp((at - from) / (to - from)));
      const x = dx * t + (beyond ? beyond[far] * onward : 0);
      const phase = (x / stride) * Math.PI * 2;
      // It breaks from its painted pose into the stride, and settles back into it at the very end.
      const effort = Math.min(1, t * 9, (1 - (beyond ? onward : t)) * 7);
      const path = dy * t + arc * Math.sin(t * Math.PI) + (beyond ? beyond.dy * onward + beyond.arc * Math.sin(onward * Math.PI) : 0);
      const y = path - leap * effort * (0.5 - 0.5 * Math.cos(phase));
      const pitch = -2.4 * effort * Math.sin(phase);
      gallop.canvas.style.transform = `translate3d(${x * unit}px, ${y * unit}px, 0) rotate(${pitch}deg)`;
      gallop.draw(phase, effort);
    });
  };

  useEffect(() => {
    const el = stage.current;
    if (!el || isStill()) return;
    let gone = false;
    const canvases = RUNNERS.map(r => el.querySelector<HTMLCanvasElement>(`[data-runner="${r.id}"]`)!);
    const load = async (id: string) => {
      const img = new Image();
      img.src = file(id);
      await img.decode();
      return img;
    };
    const flat = Array.from(el.querySelectorAll<HTMLImageElement>("img[data-piece]"));
    for (const img of flat) img.src = file(img.dataset.piece!);
    void Promise.all([Promise.all(RUNNERS.map(r => load(r.id))), ...flat.map(img => img.decode())])
      .then(([pictures]) => {
        if (gone) return;
        gallops.current = pictures.map((img, i) => createGallop(canvases[i], img, ROOM, RUNNERS[i].gait));
        // All of it or none: a missing animal would leave a bare patch.
        if (gallops.current.some(g => !g)) return;
        el.dataset.live = "true";
        chase(last.current);
      })
      .catch(() => {
        // The painting itself is already on the page.
      });
    return () => {
      gone = true;
      delete el.dataset.live;
      gallops.current.forEach(g => g?.dispose());
      gallops.current = [];
    };
  }, []);

  useScrollProgress(run, p => {
    const el = stage.current;
    if (!el) return;
    const at = isStill() ? 1 : p;
    run.current!.dataset.arrived = String(at > 0.43);
    showPicture(el, PAINTING, isUpright(el) ? TALL : WIDE, at);
    chase(at);
  });

  const runner = (id: string) => {
    const r = RUNNERS.find(item => item.id === id)!;
    return <canvas data-runner={id} style={place({ x: r.x - ROOM, y: r.y - ROOM, w: r.w + 2 * ROOM, h: r.h + 2 * ROOM })} />;
  };

  return (
    <section className="muraqqa-run muraqqa-hunt" ref={run} aria-labelledby="home-hunt-title">
      <div className="muraqqa-stage muraqqa-paper" ref={stage}>
        <div className="muraqqa-story" onFocus={() => toStory(run.current)}>
          <p>The Mughal emperors hunted with trained cheetahs. The house carries the same name: “The Cheetah” was Eisa Saidi’s name in the ring.</p>
          <HouseLink to="/founder">Meet Eisa Saidi</HouseLink>
        </div>
        <div className="muraqqa-pane" data-pane>
          <div className="muraqqa-camera" data-camera>
            <img src="/home/paintings/hunt.webp" width={PAINTING.w} height={PAINTING.h} alt="A Mughal painting: Shah Jahan on horseback watches trained cheetahs run down blackbuck beside a lake" />
            {GROUND.map(g => <img key={g.id} data-piece={g.id} style={place(g)} alt="" />)}
            {runner("cheetah-b")}
          </div>
        </div>
        {/* Not held by the picture's edge: these two run out of it. */}
        <div className="muraqqa-pane" aria-hidden="true">
          <div className="muraqqa-camera" data-camera>
            {runner("cheetah-a")}
            {runner("buck")}
          </div>
        </div>
        <div className="muraqqa-pane" data-pane>
          <div className="muraqqa-camera" data-camera>
            <img data-piece={LEAVES.id} style={place(LEAVES)} alt="" />
            <h2 id="home-hunt-title">Kept by emperors.</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
