/**
 * Smaller WebP copies of the homepage pictures, so a phone on a slow line is
 * not sent the desktop file. Keyed by the original path; each entry lists the
 * copies from smallest to largest, and the largest becomes the plain `src`.
 */
const COPIES: Record<string, Array<[path: string, width: number]>> = {
  "/home/still-life/manani-v1.webp": [
    ["/home/still-life/manani-v1-800.webp", 800],
    ["/home/still-life/manani-v1.webp", 1448],
  ],
  "/home/still-life/cominazzo-mariani-v1.webp": [
    ["/home/still-life/cominazzo-mariani-v1-800.webp", 800],
    ["/home/still-life/cominazzo-mariani-v1.webp", 1448],
  ],
  "/home/still-life/florentine-v1.webp": [
    ["/home/still-life/florentine-v1-800.webp", 800],
    ["/home/still-life/florentine-v1.webp", 1448],
  ],
  "/stills/masquerade-still-1.jpg": [
    ["/stills/masquerade-still-1-480.webp", 480],
    ["/stills/masquerade-still-1.webp", 810],
  ],
  "/stills/masquerade-still-2.jpg": [
    ["/stills/masquerade-still-2-480.webp", 480],
    ["/stills/masquerade-still-2.webp", 810],
  ],
  "/stills/masquerade-still-3.jpg": [
    ["/stills/masquerade-still-3-480.webp", 480],
    ["/stills/masquerade-still-3.webp", 810],
  ],
  "/products/savanah-1.jpg": [
    ["/products/savanah-1-480.webp", 480],
    ["/products/savanah-1.webp", 800],
  ],
  "/products/maharaja-1.jpg": [
    ["/products/maharaja-1-480.webp", 480],
    ["/products/maharaja-1.webp", 800],
  ],
  "/manus-storage/cheeta-emerald-signet-bone.jpg": [
    ["/manus-storage/cheeta-emerald-signet-bone-480.webp", 480],
    ["/manus-storage/cheeta-emerald-signet-bone-900.webp", 900],
  ],
  "/manus-storage/cheeta-atrium-necklace-bone.jpg": [
    ["/manus-storage/cheeta-atrium-necklace-bone-480.webp", 480],
    ["/manus-storage/cheeta-atrium-necklace-bone-900.webp", 900],
  ],
  "/mughal/akbar-cheetahs.webp": [
    ["/mughal/akbar-cheetahs-480.webp", 480],
    ["/mughal/akbar-cheetahs.webp", 804],
  ],
  "/home/films/horseback.webp": [
    ["/home/films/horseback-720.webp", 720],
    ["/home/films/horseback.webp", 1280],
  ],
  "/gun/hunt/hunt-1600.webp": [
    ["/gun/hunt/hunt-900.webp", 900],
    ["/gun/hunt/hunt-1300.webp", 1300],
    ["/gun/hunt/hunt-1600.webp", 1600],
  ],
  // The campaign portrait in the album, as WebP.
  "/gun/maharaja-close.jpg": [["/gun/maharaja-close.webp", 800]],
  "/gun/worn/close-1920.webp": [
    ["/gun/worn/close-960.webp", 960],
    ["/gun/worn/close-1920.webp", 1920],
  ],
  "/gun/worn/figure-810.webp": [
    ["/gun/worn/figure-480.webp", 480],
    ["/gun/worn/figure-810.webp", 810],
  ],
  "/gun/worn/courtyard-1280.webp": [
    ["/gun/worn/courtyard-720.webp", 720],
    ["/gun/worn/courtyard-1280.webp", 1280],
  ],
  "/philosophy/ivory-cheetah-v2.webp": [
    ["/philosophy/ivory-cheetah-v2-1000.webp", 1000],
    ["/philosophy/ivory-cheetah-v2.webp", 1895],
  ],
};

// The flower beds; the hyacinth and anemone are already narrower than a copy.
for (const [flower, width] of [["rose", 658], ["tulip", 471], ["iris", 444]] as const) {
  COPIES[`/mughal/flower-${flower}.webp`] = [
    [`/mughal/flower-${flower}-320.webp`, 320],
    [`/mughal/flower-${flower}.webp`, width],
  ];
}

/** `src`, `srcSet` and `sizes` for an <img>; a path with no copies passes through. */
export function responsiveImage(src: string, sizes: string) {
  const copies = COPIES[src];
  if (!copies) return { src };
  return {
    src: copies[copies.length - 1][0],
    srcSet: copies.map(([path, width]) => `${path} ${width}w`).join(", "),
    sizes,
  };
}
