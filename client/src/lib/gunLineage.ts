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
