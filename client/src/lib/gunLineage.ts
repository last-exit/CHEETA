/**
 * Real pieces from the Mughal and Rajput world that Maharajah descends from,
 * shown on the Gun Collection page. Every record is a public-domain (CC0)
 * object at The Metropolitan Museum of Art; the facts are the Met's own.
 * Credits for the files are in docs/art-credits.md.
 */
export interface LineagePiece {
  title: string;
  place: string;
  date: string;
  medium?: string;
  accession: string;
  url: string;
  src: string;
  /** A 1200 px copy for phones. */
  small: string;
  width: number;
  height: number;
  alt: string;
}

const MET = "https://www.metmuseum.org/art/collection/search/";

export const LINEAGE = {
  matchlock: {
    title: "Matchlock gun",
    place: "Rajasthan or Lahore",
    date: "late 18th–early 19th century",
    medium: "Steel, wood, gold, silver, pigment",
    accession: "36.25.2153",
    url: `${MET}30594`,
    src: "/gun/lineage/matchlock-lahore.webp",
    small: "/gun/lineage/matchlock-lahore-1200.webp",
    width: 2400,
    height: 1025,
    alt: "A long Indian matchlock gun, its stock painted with flowers and animals on ivory ground, its barrel bound in gold",
  },
  matchlockTwo: {
    title: "Matchlock gun",
    place: "Rajasthan, possibly Gwalior",
    date: "late 18th–19th century",
    medium: "Steel, iron, wood, ivory, gold, silver, copper alloy, pigment",
    accession: "33.28.2",
    url: `${MET}32138`,
    src: "/gun/lineage/matchlock-gwalior.webp",
    small: "/gun/lineage/matchlock-gwalior-1200.webp",
    width: 2400,
    height: 861,
    alt: "A slender Indian matchlock gun with a gold-patterned stock and a long dark barrel",
  },
  hunt: {
    title: "Shah Jahan Hunting Blackbuck with Trained Cheetahs",
    place: "Rajasthan, Udaipur",
    date: "1710–15",
    medium: "Ink, gold and opaque watercolour on paper",
    accession: "2019.445.2",
    url: `${MET}38048`,
    src: "/gun/lineage/shah-jahan-cheetahs.webp",
    small: "/gun/lineage/shah-jahan-cheetahs-1200.webp",
    width: 2400,
    height: 1590,
    alt: "The emperor Shah Jahan on horseback with his court, as trained cheetahs are loosed on a herd of blackbuck across a green plain",
  },
  rider: {
    title: "Maharana Amar Singh II Riding a Jodhpur Horse",
    place: "Rajasthan, Udaipur",
    date: "about 1700–1710",
    medium: "Opaque watercolour and ink on paper",
    accession: "2002.177",
    url: `${MET}64891`,
    src: "/gun/lineage/amar-singh-riding.webp",
    small: "/gun/lineage/amar-singh-riding-1200.webp",
    width: 1547,
    height: 1856,
    alt: "The Maharana riding a blue-grey horse under a parasol, attendants running beside him",
  },
  flask: {
    title: "Powder flask",
    place: "India, possibly the Deccan",
    date: "17th century",
    medium: "Horn, lacquer, ivory, gold, silver",
    accession: "2009.469",
    url: `${MET}35674`,
    src: "/gun/lineage/powder-flask-deccan.webp",
    small: "/gun/lineage/powder-flask-deccan-1200.webp",
    width: 2400,
    height: 1801,
    alt: "A curled horn powder flask lacquered deep blue and painted in gold",
  },
  primer: {
    title: "Primer",
    place: "Rajasthan",
    date: "18th century",
    medium: "Brass",
    accession: "36.25.2375",
    url: `${MET}30471`,
    src: "/gun/lineage/primer-rajasthan.webp",
    small: "/gun/lineage/primer-rajasthan-1200.webp",
    width: 2400,
    height: 2311,
    alt: "A brass priming flask shaped as a ridged horn ending in an animal head",
  },
  shield: {
    title: "Shield with hunting and landscape vignettes",
    place: "India",
    date: "second half of the 17th century",
    medium: "Steel with gold overlay",
    accession: "1976.176.3",
    url: `${MET}452815`,
    src: "/gun/lineage/shield-hunting.webp",
    small: "/gun/lineage/shield-hunting-1200.webp",
    width: 2400,
    height: 1922,
    alt: "A round steel shield ridged in rings, with four gold bosses and a gold border of hunting scenes",
  },
} satisfies Record<string, LineagePiece>;

/** One line of museum label: place, date. */
export const labelLine = (piece: LineagePiece) => `${piece.place}, ${piece.date}`;

/** The Met credit line for each piece, as its record gives it. */
export const CREDIT: Record<keyof typeof LINEAGE, string> = {
  matchlock: "Bequest of George C. Stone, 1935",
  matchlockTwo: "Rogers Fund, 1933",
  hunt: "Gift of Cynthia Hazen Polsky, in celebration of the Museum’s 150th Anniversary, 2019",
  rider: "Cynthia Hazen Polsky and Leon B. Polsky Fund, 2002",
  flask: "Purchase, Arthur Ochs Sulzberger Gift, 2009",
  primer: "Bequest of George C. Stone, 1935",
  shield: "Fletcher Fund, 1976",
};

/** Objects lifted off their museum grounds, so they lie on the album page. */
export const CUT = {
  matchlock: { src: "/gun/lineage/cut/matchlock.webp", width: 1746, height: 185 },
  shield: { src: "/gun/lineage/cut/shield.webp", width: 707, height: 710 },
  flask: { src: "/gun/lineage/cut/flask.webp", width: 663, height: 699 },
  primer: { src: "/gun/lineage/cut/primer.webp", width: 819, height: 728 },
} as const;

/** Animals cut from the Shah Jahan hunt (2019.445.2), for the meadow. */
export const MEADOW_ANIMALS = {
  cheetah: { src: "/mughal/cheetah.webp", width: 625, height: 206 },
  buck: { src: "/gun/lineage/cut/buck.webp", width: 335, height: 144 },
  does: { src: "/gun/lineage/cut/does.webp", width: 325, height: 243 },
} as const;

/** The three marble-niche still lifes of Maharajah (the design references). */
export const STILLS = {
  manani: {
    src: "/home/still-life/manani-v1.webp",
    pistol: "the Manani pistol",
    alt: "Maharajah beneath the Manani antique pistol in an ivory cabinet",
  },
  cominazzo: {
    src: "/home/still-life/cominazzo-mariani-v1.webp",
    pistol: "the Cominazzo-Mariani pistol",
    alt: "Maharajah beneath the gold-ornamented Cominazzo-Mariani pistol in the same ivory cabinet",
  },
  florentine: {
    src: "/home/still-life/florentine-v1.webp",
    pistol: "the Florentine pistol",
    alt: "Maharajah beneath the engraved Florentine pistol in the same ivory cabinet",
  },
} as const;
export const STILL_SIZE = { width: 1448, height: 1086 };

/**
 * The album: each folio pairs a real piece with Maharajah, joined by one line
 * (the piece, then the frame). `detail` magnifies part of a still life:
 * a point on the 1448 x 1086 photograph and how far to enlarge it.
 */
export const FOLIOS = [
  {
    id: "barrel",
    layout: "long",
    pieces: ["matchlock"],
    cut: ["matchlock"],
    still: "cominazzo",
    detail: { x: 1032, y: 790, zoom: 7 },
    line: ["Gold and silver bind the long barrel of a matchlock.", "On Maharajah, two small gold barrels end each temple."],
  },
  {
    id: "rings",
    layout: "round",
    pieces: ["shield"],
    cut: ["shield"],
    still: "florentine",
    detail: { x: 845, y: 712, zoom: 5 },
    line: ["Gold laid over steel, ring within ring.", "On Maharajah, a patterned gold rim runs around each lens."],
  },
  {
    id: "hunt",
    layout: "scene",
    pieces: ["hunt"],
    film: { src: "/home/films/horseback.webp", width: 1280, height: 714, alt: "Maharajah worn on horseback in open country, from the Gun Collection film" },
    line: ["A royal hunt on horseback, painted about 1710.", "Maharajah on horseback, three centuries on."],
  },
  {
    id: "court",
    layout: "portraits",
    pieces: ["rider"],
    portrait: { src: "/gun/maharaja-close.jpg", width: 800, height: 800, alt: "A turbaned maharaja wearing Maharajah with smoke lenses" },
    line: ["A Maharana, painted for his court.", "A maharaja, photographed for ours."],
  },
  {
    id: "kit",
    layout: "kit",
    pieces: ["flask", "primer"],
    cut: ["flask", "primer"],
    still: "manani",
    line: ["The hunt carried its powder in lacquered horn and brass.", "Maharajah carries the barrels, in gold."],
  },
] as const;
