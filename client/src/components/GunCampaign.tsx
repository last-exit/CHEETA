import { useRef } from "react";
import CheetahCrest from "@/components/CheetahCrest";
import CollectorCase from "@/components/CollectorCase";
import CollectionShowroom from "@/components/CollectionShowroom";
import RubyLoupe from "@/components/RubyLoupe";
import { useEditorialMotion } from "@/hooks/useEditorialMotion";
import "./GunCampaign.css";

/** The other two antique pistols of the campaign still lifes (the Manani is the push into the barrels). */
const STILLS = [
  {
    src: "/home/still-life/cominazzo-mariani-v1.webp",
    alt: "Maharajah beneath the gold-ornamented Cominazzo-Mariani pistol in an ivory niche",
  },
  {
    src: "/home/still-life/florentine-v1.webp",
    alt: "Maharajah beneath the Florentine pistol in an ivory niche",
  },
];

/**
 * The Gun Collection: Maharajah at a princely court of the late 1800s. The
 * Maharaja himself under a wordmark struck like a durbar seal, a push into
 * the barrels at the temple, the pistols of the treasury, the royal case and
 * an audience.
 * Few words, no numbers, no chapter names: the pictures carry it.
 */
export default function GunCampaign() {
  const presentation = useRef<HTMLDivElement>(null);
  useEditorialMotion(presentation);
  return (
    <div ref={presentation} className="gun-exhibition">
      {/* The durbar: the Maharaja fills the first screen, the wordmark struck
          over him like a seal; then a court paper rises over the portrait. */}
      <section id="gun-collection" className="gun-durbar" aria-labelledby="gun-title">
        <div className="gun-durbar-portrait">
          <RubyLoupe
            src="/home/films/king.webp"
            alt="A Maharaja in a gold turban and ivory sherwani, wearing Maharajah, in a marble palace courtyard"
            focus="50% 30%"
            loading="eager"
          />
          <header className="gun-mark">
            <CheetahCrest className="gun-mark-crest" />
            <h1 id="gun-title" className="gun-mark-word">
              Maharajah
            </h1>
            <p className="gun-mark-line">
              The Gun Collection. Inspired by vintage double-barrel sporting
              guns.
            </p>
          </header>
        </div>
        <div className="gun-durbar-sheet">
          <p className="gun-durbar-line">
            Made for a court that rode out at dawn.
          </p>
          <RubyLoupe
            className="gun-durbar-close"
            src="/gun/maharaja-close.jpg"
            alt="Close on the Maharaja's face: octagonal green lenses in gold rims, each temple ending in two small barrels"
            focus="50% 35%"
          />
        </div>
      </section>

      {/* The barrels: the camera pushes into the still life until the two
          small gold barrels at the temple fill the screen. */}
      <section className="gun-barrels" aria-labelledby="gun-barrels-title">
        <div className="gun-barrels-stage">
          <img
            className="gun-barrels-picture"
            src="/home/still-life/manani-v1.webp"
            alt="Maharajah in an ivory niche beneath an antique pistol; at each temple, two small gold barrels"
            loading="lazy"
            decoding="async"
          />
          <div className="gun-barrels-caption">
            <h2 id="gun-barrels-title">Two barrels</h2>
            <p>
              Each temple ends in two small gold barrels, the way a sporting gun
              ends in its muzzles.
            </p>
          </div>
        </div>
      </section>

      {/* The treasury: three pistols, each still life laid over the last. */}
      <section
        className="gun-treasury"
        data-campaign-chapter="design-references"
        aria-labelledby="gun-treasury-title"
      >
        <h2 id="gun-treasury-title" className="gun-hidden">
          The antique pistols behind Maharajah
        </h2>
        {STILLS.map(still => (
          <figure key={still.src} className="gun-treasury-plate">
            <RubyLoupe src={still.src} alt={still.alt} focus="50% 60%" />
          </figure>
        ))}
      </section>

      {/* The royal case. */}
      <div className="gun-case-room" data-campaign-chapter="frame-detail">
        <CollectorCase />
      </div>

      {/* An audience. */}
      <div className="gun-audience">
        <CollectionShowroom
          collection="barrel"
          title="An audience with Maharajah"
          linkLabel="Book a visit"
        />
      </div>
    </div>
  );
}
