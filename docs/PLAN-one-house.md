# Plan: one house

For Claude Code. Version 2, 22 December 2026, from Fazal's answers. Replaces version 1.

**Goal:** the whole site ready to show Eisa by 31 December 2026. Eisa Saidi, the founder, gives the final yes.

## What the client said

- The site is not cohesive. He is not a fan of the homepage.
- He loves the Treasury page (`/retail`) with the painted header.
- He despises generic AI design and anything that looks AI-generated.

**The Treasury header is the quality benchmark.** Compare every new screen with it before showing anyone.

Why it works:
- One real painting, made by a person, with a point of view.
- The title sits in the painting's empty sky. The type was placed for that exact picture.
- One idea on the screen, set very large, with a few small words around it.
- It is calm and symmetrical, and nothing is boxed.

Copy those **principles**. Do not copy its look: the symmetrical painted header belongs to the shop only.

## Fazal's decisions

| Topic | Decision |
|---|---|
| Feeling | Royal and powerful, mysterious, cool like a fashion campaign |
| Main faults to fix | Sections do not connect. Layouts look basic, like slides |
| Homepage opening | Eisa on the horse |
| Horse film | Fazal is sending the original, already colour graded. Do not regrade it |
| Normal pages | Clean white ground |
| Decoration | A medium amount, and painted flowers only |
| Joins | Painted flowers grow down across the join from one section to the next |
| Homepage paintings | One big moment, not three |
| Lettering | GT Sectra, very large, plus a few custom drawn words |
| Masquerade | Dark, creepy, sensual but classy. The only page with a different mood |
| Footer | The same layout and links on every page. Night colours on the Masquerade |
| Page order if time is short | Home, Gun, Masquerade, Treasury |

## Protected: keep these working and recognisable

- The paw menu.
- The Treasury painted header.
- The scroll film on the Masquerade page.
- The cheetahs chasing the animals on the Gun page (`GunHunt`).
- The Founder page's simplicity and its animations.

They still need to match the shared ground, type and spacing. No page is exempt from that.

## How to work

1. One step at a time. At every **STOP**, show Fazal screenshots and wait for his yes. Passing tests are not a yes.
2. While active, this plan overrides `DESIGN.md` sections 1 to 5 and 7, and the ornament rule in `CLAUDE.md`, wherever they conflict.
3. Do not redesign or tidy anything outside the current step. Put ideas under "Parked".
4. After two failed attempts at the same screen, stop and ask Fazal what is wrong. Do not start a third concept.
5. A weak screen is fixed with a better picture, a better crop, or bigger and better placed type. Never by adding more things.
6. No new pages, sections or features before 31 December.
7. Do not push, deploy or merge unless Fazal asks.

## Never change

- Cart logic, routes and `VIPGatekeeper`.
- Facts in `docs/brand-facts.md`. Invent nothing: no materials, editions, prices, hours or addresses.
- "Kept by emperors" and "made in the rough" are the founder's words. Keep both on the site.
- Never show or name Hayrat's emerald serpentine necklace. Never name the investor.
- No price, bag or checkout on the Gun Collection or the Masquerade.
- GT Sectra Display and DM Sans are the only fonts.

## AI pictures and films

- Real photographs, real films and real museum paintings come first, always.
- Create no new AI imagery.
- Existing AI-made files may appear only if Eisa approves each one. Until then, never use one as the main picture of a page, except the protected Masquerade film, which stays as a placeholder until the client's video arrives.
- In Step 0, list every picture and film in use as real, museum, AI-made or unknown. Known so far:
  - The collector's case images and motion were generated. See `docs/collector-case-*.json`.
  - `videos/maharaja.mp4` and `videos/masquerade.mp4` are AI-made, confirmed by Fazal on 22 December 2026. Treat stills that show the same scenes as AI-made too, including `home/films/king.webp`, `home/films/masquerade.webp`, `stills/maharaja-still-*`, `stills/masquerade-still-*` and their copies in `gun/worn/`, unless Fazal says otherwise.

## Signs of generic AI design to avoid

- A centred heading, a centred line and a button, repeated in every section.
- Text in a box or card on top of a picture.
- The same fade-up on every element.
- Rows of equal cards.
- Every section the same height with the same spacing.
- Vague, poetic copy that could belong to any luxury brand.
- Decoration used to fill an empty space.

## The shared system

- **Ground:** clean white on every normal page, set once by changing the `--album-paper` token. Night on the Masquerade. Check that cut-outs and flowers still sit cleanly on white.
- **Type:** one very large word or phrase per page, placed around the subject. Start at `clamp(72px, 15vw, 240px)` and adjust by eye. Never cover a face or the eyewear.
- **Drawn words:** at most one per page. Build them from GT Sectra letterforms converted to outlines, with one or two letters redrawn with long strokes. If a word looks clumsy, use plain GT Sectra. Never ship a poor one.
- **Layout:** one shared grid. Vary where text sits, so sections do not all centre.
- **Flowers:** use the real cut-outs in `client/public/mughal/album/` and the `Garden` component. They grow down across a join in one connected piece. Never in all four corners, never over text, faces or products.
- **Remove:** lace seams, corner medallions, cards on paintings and arch frames.
- **Motion:** one special moment per page. Everything else is calm. With reduced motion, show a still layout.

---

## Step 0. Save and list (23 December)

- Stop other work. Commit anything outstanding on `album-continuity`, then branch `one-house` from it.
- Take full-page "before" screenshots of every route at 1440x900 and 390x844 into `qa/one-house/before/`, and combine the desktop ones into a contact sheet.
- Write the picture and film list described above to `docs/media-sources.md`.

## Step 1. Three test screens (23 December)

Build on a development-only `/lab` route that is left out of the production build. Touch no real page.

1. **Home:** Eisa on the horse, very large lettering placed around him, then flowers growing down across the join into one white section. If the new film has not arrived, use the current file and mark it as temporary.
2. **Gun Collection:** the painted hunt and its chase, with the new lettering and white ground.
3. **Masquerade:** the opening of the existing scroll film, with the night ground and new lettering.

Include the footer in white and night. The phone gets its own composition. Put all three next to the **current Treasury header** in one image.

Before showing it, check:
- With logos covered, do all four look like one brand?
- Does each new screen hold up beside the Treasury header?
- Does anything match the list of generic AI signs?

**STOP 1. Fazal decides.**

## Step 2. Eisa approves the look (24 December)

- Apply Fazal's notes and export clean images to `qa/one-house/client/`.
- Fazal adds them to the sign-off page and sends it.

**STOP 2. Wait for Eisa's written yes.** Record his answers and the date in `docs/brand-facts.md`. While waiting, only Step 3 may be drafted.

## Step 3. New rules and shared parts (25 December)

- Archive the current `DESIGN.md`. Write a new one, two pages at most, from the approved screens and this plan.
- Remove the ornament rule from `CLAUDE.md`, and update `PRODUCT.md` and `docs/brand-facts.md` where they repeat the old direction.
- Build the shared parts once: ground, type, grid, flower join, night footer. Pages arrange them and never make their own versions.

## Step 4. Home (26 December)

Five parts, joined by one continuous growth of flowers on white:

1. Eisa on the horse
2. The Gun Collection
3. One full-screen Mughal painting, with "Kept by emperors" set in the painting's empty space and no card
4. The Masquerade: the page goes dark, then returns to white
5. The Treasury, then the footer

Finish it completely: joins, phone, loading, reduced motion and keyboard use.

**STOP 3. Fazal scrolls the real page** on a laptop and on his phone.

## Step 5. Gun Collection (27 December)

Keep the chase. Bring everything after it onto the shared ground, type and joins. Remove what repeats.

## Step 6. Masquerade (28 December)

Keep the scroll film. Same menu, type, grid and footer layout as the rest of the house, at night. Creepy comes from what is half seen, not from horror props. No sound.

**STOP 4.** Home, Gun, Masquerade and Treasury side by side. Fix any stranger before continuing.

## Step 7. Treasury and the remaining pages (29 and 30 December)

1. Treasury: keep the header. Match the products and product pages to the shared system.
2. Founder: keep it simple. Shared ground, type and footer.
3. Philosophy: shared system, with "made in the rough". No new concept.
4. Hayrat: shared system.
5. Bag, contact, legal and 404: ground, type and footer only.

If time runs out, items 2 to 5 get only the shared ground, type and footer.

## Step 8. Final check (31 December)

- New contact sheet beside the "before" one.
- `pnpm check`, `pnpm vitest run` and `pnpm build` pass. Change a test only where the approved design changes what it describes.
- No sideways scrolling at 390px, no broken images, no console errors, every link works.
- List every placeholder picture for Eisa.
- Remove `/lab`.

**STOP 5. Fazal reviews, then shows Eisa.** Launch is a separate decision.

---

## Risks

- **Eisa's approval on 24 December is the tightest point.** Each day it slips comes off Step 7.
- **The horse film.** The current file is 832x464 and will look soft full screen. The better version is needed by 26 December.
- **Drawn lettering** may not reach a high enough standard. Plain GT Sectra is the fallback.
- **White ground** may expose rough edges on cut-outs.
- Treasury photographs and the Masquerade video arrive later. Keep the placeholders easy to swap.

## Parked

Ideas that came up and are not part of this plan.
