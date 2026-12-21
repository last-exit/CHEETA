# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Brand fans and followers** of Cheeta Jewels, often arriving from Instagram on a phone, who come to be impressed by the house and its collections. Booking a showroom visit is a secondary action for them (confirmed for the Gun Collection page).
- **Collectors and buyers in Dubai** who buy the showroom collections in person and the Treasury pieces online.

## Product Purpose

Cheeta Jewels is a Dubai house of gold eyewear and fine jewellery. The site presents the house and its collections as campaigns, sells a small online range (the Treasury), and routes showroom collections to a visit in Jumeirah. Success: visitors remember the house's world, and the right visitors book a visit or buy from the Treasury.

## Positioning

Eyewear and jewellery framed through Mughal court luxury: the hunting cheetah of the emperors, album paintings, palace architecture and gilt. Each collection is a named world (the Gun Collection, the Masquerade), not a product line.

## Capabilities and Constraints

- **Showroom collections:** The Gun Collection and The Masquerade are bought only in person at the showroom. Their pages are campaigns: no prices, no bag, no add-to-bag, nothing that reads as a shop.
- **The Gun Collection** is one frame: **Maharajah**, the octagonal frame in the supplied photographs, inspired by vintage double-barrel sporting guns. Each temple is a whole rifle: the two barrels at the hinge, an engraved lock with its trigger guard, and a carved wooden stock as the temple tip (stated by the owner, 2026-12-21; see the launch study). There are no lens options: never present lens colours, lens studies or choices (corrected by the owner, 2026-12-21).
- **The Treasury** (`/retail`) is the online shop: Savanah, Zumurrud, Darbar and Atrium, priced around AED 5,000 to 6,500, ordered through the Bag by email request. Card payment is not set up.
- No showroom street address, opening hours or appointment availability is confirmed. Do not invent location details, materials, editions or manufacturing claims.
- The private-viewing gate (`VIPGatekeeper`) guards the site; routes and cart logic are fixed.
- Stack: Vite, React 19, wouter, Tailwind v4, GSAP and Lenis available.

## Brand Commitments

- Name: Cheeta Jewels. Signature: "Icon livin'". Monogram: CJ. Menu: the cheetah paw.
- Maximal Mughal luxury: ornament, gold and painted flowers are the brand; never strip them. Not European, not rococo, not hunting-lodge.
- The homepage alone carries the illuminated-album background; every other page has its own world.
- Fonts: GT Sectra Display and DM Sans. Colour tokens and the never-list live in `DESIGN.md`.

## Evidence on Hand

- Gun Collection imagery: the opening horseback film (`/videos/barrel.mp4`, still `/home/films/horseback.webp`); the collector's case with antlers (`/home/films/case.webp`); three marble-niche still lifes of Maharajah with antique flintlock pistols (`/home/still-life/*.webp`); the turbaned Maharaja portraits (`/home/films/king.webp`, `/products/maharaja-*.jpg`, and the courtyard campaign photographs `/campaigns/maharaja-frame-*.jpg`, `/stills/maharaja-still-*.jpg`, whose WebP copies in `/gun/worn/` make the page's second room); Maharajah product shots (`/products/maharaja-*`); design-reference gun studies (MaharajahReferences).
- Confirmed public contacts: email and `+971 52 803 8612` (see `client/src/lib/cheetaContact.ts`).
- No testimonials, press, sales figures or edition sizes exist; do not fabricate them.

## Product Principles

1. Show, don't tell: image and motion lead; text is short.
2. A collection is a world, not a catalogue.
3. Mughal, never European.
4. Showroom collections never look like a shop.
