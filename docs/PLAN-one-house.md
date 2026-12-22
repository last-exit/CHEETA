# Plan: one house

For Claude Code. Written 22 December 2026 for Fazal.

## The problem

The site reads as separate slides. Each page was told to be "its own world", sections meet in hard cuts, every heading is centred, and each section brings its own background. Pages have also been redesigned many times, one at a time, without ever being compared side by side.

## The goal

One house. Every page clearly belongs to it, with its own layout. The Masquerade is the only exception in mood: dark, creepy, sexy, cool. It is the same house with the lights off.

## How to work

1. Do one step at a time. At every **STOP**, show Fazal the screenshots and wait for his yes. A passing test is not a yes.
2. While this plan is active it overrides `DESIGN.md` sections 1, 3, 4, 5 and 7, and the ornament rule in `CLAUDE.md`, wherever they conflict. Everything else in them still applies.
3. Do not redesign, "improve" or tidy anything outside the current step. Write ideas under "Parked" at the end of this file.
4. After two failed attempts at the same screen, stop and ask Fazal what is wrong. Do not try a third concept.
5. When something looks weak, first remove or enlarge. Never fix a weak screen by adding ornament.
6. Do not push, deploy or merge without Fazal asking.

## Never change

- Cart logic, routes and `VIPGatekeeper`.
- The Gun collector's case interaction and its film.
- Facts in `docs/brand-facts.md`. Do not invent materials, editions, prices, hours or addresses.
- "Kept by emperors" and "made in the rough": the founder's own words. They may move, but they stay on the site.
- Never show or name Hayrat's emerald serpentine necklace. Never name the investor.
- No price, bag or checkout on the Gun Collection or the Masquerade.
- GT Sectra Display and DM Sans only. No new fonts and no new hex colours.
- No newly generated AI imagery unless the client approves it in writing. Use the files already in the project.

## The look to test

This is a proposal until Step 2 is approved.

| Part | Lights on: every page except Masquerade | Lights off: Masquerade |
|---|---|---|
| Ground | `--album-paper`, continuous down the whole page | `--album-night`, continuous |
| Accent | Gold, with maroon used sparingly | Maroon and candlelight |
| Pictures | Warm daylight, graded to match each other | Near black, one light source |
| Motion | Calm, slow | Slower, things emerge from the dark |
| Footer | `HouseFooter`, identical on every page | Same layout and links, night colours |
| Menu, type, grid, CTA | Shared | Shared |

- **Scene:** one full-screen picture, very large type placed around the subject, one short line. The type sits on the picture, never in a box. Start the size at `clamp(72px, 15vw, 240px)` and adjust by eye.
- **Between scenes:** quiet space on the shared ground, text on the shared grid and usually off centre.
- **One loud moment per page.** Everything else on that page is calm.
- **Joins:** no hard cuts. Use one join across the site: the picture shrinks into the ground as the next part arrives. With reduced motion, show a still layout.
- **Ornament:** the octagon of the Maharajah lens is the house shape. Lace, flower beds, corner medallions and arch frames come off, unless the client decides otherwise in Step 3.
- **Mughal character comes from the pictures,** not from decoration placed around them.

---

## Step 0. Save everything

- Stop other work. There are uncommitted changes on `album-continuity`: commit them there as they are.
- Create the branch `one-house` from it. All work below happens on that branch.
- Take full-page "before" screenshots of every route at 1440x900 and 390x844 into `qa/one-house/before/`.
- Combine the desktop ones into a single contact sheet.

**Done when:** the old design can be restored with one checkout, and the contact sheet exists.

## Step 1. Three test screens

Build only these, on a development-only route `/lab` that is left out of the production build. Touch no real page.

1. **Home, first screen.** Maharajah in the marble courtyard: `/videos/maharaja.mp4`, poster `/home/films/king.webp`.
2. **Gun Collection, first screen.** The case: `/campaigns/gun/cinema/case-opening-v2.mp4`, poster `/home/films/case.webp`.
3. **Masquerade, first screen.** The woman by candlelight: `/videos/masquerade.mp4`, poster `/home/films/masquerade.webp`.

Below Home, add one quiet section, the join between them, and the footer in both its light and night versions. Desktop and phone. The phone gets its own composition, not a squeezed desktop.

Put all three side by side in one image.

**Check before showing:**
- With the logos covered, do the three look like the same brand?
- Is the eyewear the first or second thing you notice?
- Is any type covering a face or the eyewear? It must not.
- Can anything be removed without losing something? Remove it.

**STOP 1. Fazal decides.** If the three do not feel like one family, change the look here. Nothing else has been touched yet.

## Step 2. Lock the look

- Apply Fazal's notes to the three screens.
- Export them as clean images for the client, desktop and phone, into `qa/one-house/client/`.

**STOP 2. Fazal sends the images and the sign-off page to the client.** Do not start Step 3 until he confirms the client approved in writing. Record the answers, with the date, in `docs/brand-facts.md`.

## Step 3. Rewrite the rules

- Move the current `DESIGN.md` to `docs/archive/`.
- Write a new one from the approved screens and the client's answers, two pages at most. Include the three approved images as the reference.
- Remove the lines in `CLAUDE.md` that forbid simplifying ornament.
- Update `PRODUCT.md` wherever it repeats the old direction.

**Done when:** no active document contradicts the approved screens.

## Step 4. Build the shared parts once

- The scene, the quiet section, the join, the type sizes, the grid and the night version of the footer.
- Pages may arrange these parts. They may not create their own versions.
- Update tests that describe the old look, such as `house-footer.test.ts`, only where the approved design changes it.

## Step 5. Finish Home completely

Proposed order, one idea each:

1. Opening scene
2. The Gun Collection
3. The Masquerade: the lights go down, then come back up
4. The founder, with "Kept by emperors" and the one Mughal painting that stays
5. The Treasury
6. Footer

Finish it fully: joins, phone, loading, reduced motion, keyboard use.

**STOP 3. Fazal scrolls the real page** on a laptop and on his phone.

## Step 6. Gun Collection, then Masquerade

Build them one at a time from the same parts. Keep the collector's case and the existing Masquerade candle effect.

**STOP 4.** Show Home, Gun and Masquerade side by side. If they are not one family, fix them before continuing.

## Step 7. The remaining pages

In this order, showing each one before starting the next:

1. Treasury and product pages
2. Philosophy
3. Founder
4. Hayrat
5. Bag, contact, legal and 404: shared ground, type and footer only

## Step 8. Final check

- New contact sheet of every route beside the "before" sheet. Anything that looks like a stranger gets fixed.
- `pnpm check`, `pnpm vitest run` and `pnpm build` all pass.
- No sideways scrolling at 390px, no broken images, no console errors, every link works.
- Every placeholder picture listed for the client.
- Then remove unused components and `/lab`, in a commit of its own.

**STOP 5. Fazal reviews, then the client gives final approval.**

---

## Known risks

- `/videos/barrel.mp4`, the current opening film, is only 832x464 and will look soft full screen. A better export is needed if it stays as the opener.
- The other hero films are 1920x1080. The case film is 1280x720.
- The four Treasury pictures are placeholders until the client sends real photographs.

## Parked

Ideas that came up and are not part of this plan.
