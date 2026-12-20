/**
 * A tiny, blurred copy of each album picture (24 px wide, WebP), drawn behind
 * the picture so its frame is never empty while it loads on a slow line.
 * Made with cwebp from the files themselves; keyed by the path the page uses.
 */
export const PLACEHOLDER: Record<string, string> = {
  "/gun/lineage/shah-jahan-cheetahs.webp": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADQAwCdASoYABAAPt1apkyopSOiMAgBEBuJQBWABDv9LJUToe45hgAA/sljQvOlxhsI3kjGpjvx19168z9sVc1DqUo8XNbeGKa0V0PQUe81iLjWsuRYWEx260i511nFL+bynl0qeBtHotDW8w7vgcE7rR6rVQL0kplOEg+EcWNiUIsM9UzYAA==",
  "/gun/lineage/amar-singh-riding.webp": "data:image/webp;base64,UklGRt4AAABXRUJQVlA4INIAAADQBQCdASoYAB0APt1cpE0opSMiMBgMARAbiWoAnTlBPVASMa6vY1/fhmXCAJDoL+YeYKiOOBAAAPk0ERxOx4DTemhonQTrcz2/KY3RUVNsFllWOnFx+14919Pc60htyx15XxRX1L6x4OyHcqWsvgbvqv/HZqPVkJKo5wianyOz0hQx+w6bUJxXv52EuRKMKzSrzI+2lfKq58Q7LwFUSHtS2cmelSQeJB/mPruKljJUrA3EjDtjl23kj9ea7vlS4V2i6xv82QNM+1PR4S7AHZ20VAA=",
  "/gun/lineage/shield-hunting.webp": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwBACdASoYABQAPt1kqU+opSOiKAqpEBuJQBgbghvY3xt3xUajrRb0sGcRg7IOAAAA/u1ItxDj1whmJmYO6zm7djIPI3nZ/KXhBYoL/i98imWpmRbolLjpvPw9K2EZaDfc0N+yihLJ+Ktm1pC66q3/1mvwQ/Vv7tyJl8iRa6cdM8ka2k9iYSc9aAA=",
  "/gun/lineage/powder-flask-deccan.webp": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAABwBACdASoYABIAPt1iqk+opSOiKAqpEBuJZwDIXYvWcHxg4ru46COZeOtBAADdZch5mgGdLt/og/wm4RTsm/OBnsC8dShvVvCFfaiYPis+/LZ1OTTmUsKK9GUWvSwzKB4uHGf85MUs73dWmbwMe0YwAAA=",
  "/gun/lineage/primer-rajasthan.webp": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABwBACdASoYABgAPtlWpEyoJKOiN/VYAQAbCWkAACVb6I+zh3wR3PZQDdOQAAD+8eCfn6DHRbQX/BaxmaYt7A0Bcqwh+tciCoS0mcV5NF85duiYu8LWTAD+MpOaYGrA37milAQWEhRi8pkyQAAAAA==",
  "/gun/lineage/matchlock-lahore.webp": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAABwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJaQDImCHK7IWokAAA/ucn7OB3QeMERCoExOgx1UlvSt0sfPwhJkLLt2AAAA==",
  "/gun/lineage/matchlock-gwalior.webp": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACQAwCdASoYAAkAPt1cpkyopSOiMAgBEBuJaQDE2CIErBHOI8QAAP7THvEPnBqcgXFgMwk3nwp/gT/xlbC7ZeWqUYYL4PFAAAA=",
  "/home/films/horseback.webp": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAACwAwCdASoYAA4APt1cp0yopSOiMAgBEBuJZwAAQxYSzvBYAWlsAAD9mkP7rBKJCDCZx3j+hzjj3GGp7Q17zu3889t/jnzEkL/0UHKFXW6Qey2hoRcYsFJ4H1Xfj8XSKMalDpAA",
  "/gun/maharaja-close.jpg": "data:image/webp;base64,UklGRuQAAABXRUJQVlA4INgAAACwBQCdASoYABgAPt1kqE+opSOiKAqpEBuJYgCdMoSCmAw4g54eAdg9zaQzfRNWRgzh4yarhtAA+bxAngJ0buPLAulIlu1ogLK7FbCPV2yKexHih8v+SK6vgKcjWhuevLCSMKo47k1bJhHyaoGDPqiNASpuHeOROmtcPWVRUZRwi9gpJlxM9x0R8EfhA0/Oh37XgYZBk817iRTv4qPfj+FTmbPdgGG0R7MrxX4T6IafzY39Ig+lGvPrnAtG13EeAFRq8JD9sTPuXR06IwLnBbxKtDrUzomAAAA=",
  "/home/still-life/manani-v1.webp": "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAABwBACdASoYABIAPt1orFEopaQiqAgBEBuJQBdgAgrmVI0AN3q5FoGSeSWZAAD+34iQcoaBsRKWO1tCgbCpWELXJEKWiUbV7GTYf7kisO2uHgFVcoFNv34v/ZWTOxV4Wl38s9hhME6yr1ejZ61zchGTSdBZ7mxfSk31EBIMpoWoNzpboUf7kC6lvRMIcUiTbeGSEjv+5D1tmlru3ckmuYFRg/AAAA==",
  "/home/still-life/cominazzo-mariani-v1.webp": "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAADwBACdASoYABIAPt1mrFCopSQiqAgBEBuJQBhV9eVwAV9GPjgTVu1g/CLBfMs7BMAA/tRmXYJt4KjTyGOJ/B+FdaWSAqEyPMLzOJZHirlfjtwcYCw+TJ4Dlfi4keNl/TwOjxUjAb1SBxZDeC64VyiQATtNGxJ1TmwUYv/WRQ8UbJL4qRXIJsaCCFRg3X5WZIh83uNEDumli4Nd7RSmMAAA",
  "/home/still-life/florentine-v1.webp": "data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAAAQBACdASoYABIAPt1mrFCopSQiqAgBEBuJQAAFjQYolkOWQoL62gE8gAD+1GrKySOJZTBOqDdPXtajUkdB0dc8lvfL5m9cpwbdgPJy3zRadlQooRBj12TQ+lBFYD/SXS5Df4MttoodxLlX+Or0TCxiLkydzp6xMz/TUnDHpjiucpJ5h0sLSyKRjIJgFNUDG3VO3p0ILONK5AAA",
};

/**
 * The style that lays a picture's blurred copy behind it, if it has one: only
 * within the picture itself, so a paper mat drawn as padding stays paper.
 */
export function placeholder(src: string, position = "50% 50%") {
  const data = PLACEHOLDER[src];
  return data ? { background: `url("${data}") ${position} / cover no-repeat content-box, var(--album-paper)` } : undefined;
}
