# Cheeta Jewels: design system

This file is the single source of truth for how the site looks. Where any other
document disagrees, this file wins. Business facts live in `docs/brand-facts.md`.
Everything in `docs/archive/` is historical and must not be followed.

## 1. Direction

The site is one maximal Mughal illuminated album. Every page is a leaf of the
same album:

- gold-flecked ivory paper (zar-afshan),
- painted floral margins down the sides of the leaf,
- pieces set in cusped arch niches,
- the lace seam with its gold diamond clasp between rooms,
- painted flowers planted along the seams,
- one dark footer that closes every page.

Ornament and flowers are the brand. They are not decoration to be trimmed.

**Reference pages.** These are correct, and every other page converges to them:

- `/` below the film,
- the `/retail` header (the garden painting and the arched Treasury title),
- the paper, margins, seams and footer of `/product/savanah`.

## 2. Tokens

One token set, defined in `client/src/index.css`. No other hex values appear in
CSS or TSX. Tints and hairlines are made from these with `color-mix()` or alpha,
never with a new hex value.

| Token | Value | Role |
|---|---|---|
| `--album-paper` | `#f7f2e9` | The leaf. Every light room. |
| `--album-ink` | `#2a241d` | Body text, headings on paper. |
| `--album-ink-muted` | `#6a635d` | Secondary text on paper (passes AA on paper). |
| `--album-gold` | `#c9a25e` | Gold on night: text, rules, ornament. Gilt lines on paper. |
| `--album-gold-deep` | `#7c5f33` | Gold text on paper (labels, numerals); passes AA on paper. |
| `--album-maroon` | `#6b1a2c` | The house accent on paper: emphasis, hover, the monogram. |
| `--album-night` | `#0f0a09` | Every dark room and the footer. |

Text on night uses `--album-paper`, or `--album-paper` at reduced alpha for
secondary text (never below 4.5:1).

One role sits beside the colours: `--album-ground`, the ground of the room. It
is `--album-paper` by default; a night room sets it to `--album-night` (and sets
`--album-ink`, `--album-ink-muted` and `--album-maroon` to their night forms).
Use `--album-ground` for a room's background, and `--album-paper` when you mean
the paper colour itself, such as light text on night.

**Exempt from the tokens** (data, not interface): lens and finish swatches in
`data/collections.ts` and `lib/characterFitting.ts`, the 3D diamond's lighting in
`lib/philosophyDiamond.ts`, and the private-viewing gate `VIPGatekeeper.tsx`.

Painted images (margins, flowers, paintings, product photography) keep their
own colours. Tokens govern what the code draws.

### Spacing

| Token | Role |
|---|---|
| `--album-gutter` | The inset from the painted margin to the content, one value per breakpoint (80, 48, 24px). |
| `--album-content` | The maximum content width inside the leaf (1120px). |
| `--album-section` | The vertical rhythm between rooms. No gap between rooms is ever larger than 1.5 sections of empty paper. |

## 3. Type

Two families, both self-hosted. No others.

| Family | Role |
|---|---|
| GT Sectra Display | Display and headings, prices, the CTA label, captions set as titles. |
| DM Sans | Body, labels, navigation sub-items, specifications, legal text. |

Bodoni Moda is retired. Spaced capitals ("FINE GEMS & ARTS" on /hayrat) are set
in a house family, not a one-off face.

| Step | Size | Use |
|---|---|---|
| Display | `clamp(48px, 6.35vw, 92px)` | One per page: the room title. |
| Heading | `clamp(34px, 4.6vw, 68px)` | Section headings. |
| Title | 22 to 28px | Piece names, card titles, the CTA. |
| Body | 16 to 18px, leading 1.45 to 1.6 | Paragraphs, measure 65 to 75 characters. |
| Label | 15px (`--house-label-size`) | Numbers, prices on cards, meta. |

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
Headings are centred inside rooms. Sentence case everywhere.

### Heading emphasis

Some headings carry one emphasised word in bold italic ("rough.", "emperors.",
"disguise.", "dark", "Saidi"). **Pending decision (Phase 4):** either it appears on
every major heading, in `--album-gold` on night and `--album-maroon` on paper, or
it appears nowhere. Until decided, do not add new emphasised words.

## 4. Components: one of each

### The CTA

One call-to-action style: sentence-case GT Sectra label followed by the gold
eight-petal rosette (`.house-cartouche`). On night it takes `data-tone="gold"`.
Hover turns the label maroon (gold-light on night) and turns the rosette.
This covers Add to bag, Book a visit, View the piece and every collection link.

Not allowed: pills, filled buttons with rounded corners, lowercase labels,
trailing arrows, "Discover" in maroon, any second CTA style.

### The product frame

One frame for every product, everywhere a product appears: the cusped arch
niche with its gilt line (`ArchNiche`, becoming `ProductNiche` in Phase 3).

- Three sizes from tokens: `niche-sm` (bag line items), `niche-md` (grids),
  `niche-lg` (product page hero). One aspect ratio for all three.
- Images use `object-fit: contain` with the same inner padding, so no product is
  ever cropped and every piece sits at the same scale and baseline. Per-image
  scale and offset corrections live in `retailCatalog.ts`.
- Under every niche, the same label stack: `No. 0X`, name, `AED` price, one CTA.

Not allowed: square cards, drop-shadow cards, rounded cards, cropping by the arch.

### Dividers

- **Inside a room:** the gold flourish (`Ornament`, the rosette with a vine on each side).
- **Between rooms:** the lace seam with the gold diamond clasp (`Lace`), with a
  flower bed (`FlowerBed`) planted on the paper side.

No other dividers: no plain rules, no one-off ornaments, no gradients as dividers.

### The page shell

Every route is built the same way (`client/src/components/AlbumPage.tsx`):

1. At most **one full-width opening**: the film or painting a page opens on
   (the homepage film, the `/retail` garden, the Gun and Masquerade films, the
   Philosophy, Founder and Hayrat covers). Pages without one start straight in
   the album.
2. **`<AlbumPage>`**, the leaf: zar-afshan paper between the painted side
   margins (top and bottom friezes on a phone). `seam` puts the lace and its
   gold clasp on its top edge when an opening sits above it. Everything after
   the opening goes in here.
3. **`<AlbumRoom variant="paper" | "night">`** inside the leaf. A night room
   (the Masquerade, Hayrat, the 404, the film stills) keeps its own dark wall
   (`masquerade-wall`, `hayrat-wall`, ...) inside the same margins. It sets
   `--album-ground` to night and its text to paper; the colour tokens keep
   their values, so gilt and gradients read the same in every room.
4. The leaf always ends in a band of paper, then **the one footer**: flowers on
   that paper, the lace seam with the gold diamond, the dark close.

The homepage keeps its own sheet laid over the garden painting (the
reference), and its sheet ends in the same band of paper.

### Chrome

The paw (menu) top left and the CJ monogram top centre float over the page with
no bar behind them. The desktop menu is transparent. The chrome never sits on
text or a product: it steps aside or fades where it would (the treatment is
decided in Phase 5). The Bag count lives in one place on every page.

## 5. Flowers and ornament

- Flowers are the painted album flowers in `client/public/mughal/flower-*.webp`
  (iris, rose, tulip, hyacinth, anemone), multiplied into the paper.
- Flowers grow along seams and margins. They never sit on UI, text, products or
  images, and never inside a night room.
- Ornament is drawn in gold from the tokens, crisp at every size (SVG).
- Never remove, shrink or simplify ornament, flowers, margins or seams.

## 6. Naming

| Thing | Name |
|---|---|
| The online shop | **The Treasury** (route stays `/retail`) |
| Back link | "Back to the Treasury" |
| Related pieces | "More from the Treasury" |
| The basket | "Bag" |
| Showroom action | "Book a visit" (never "Arrange a showroom visit") |
| Collections | "The Gun Collection", "The Masquerade" |
| The Gun Collection frame | "Maharajah" |
| The founder | "Eisa Saidi", page title "The Founder" |
| Hayrat | Official name to confirm with the client (currently both "Hayrat Fine Arts" and "Hayrat, Fine Gems & Arts" appear) |

Showroom collections (Gun, Masquerade) never show a price, a Bag or an Add to bag.

## 7. Never

- Minimalism, or removing, shrinking or simplifying ornament, flowers, margins or seams.
- New fonts. New hex colours. A second token system.
- Pills, rounded cards, drop-shadow cards, glass panels.
- European, rococo or baroque frames; arch niches and album frames only.
- AI-generated imagery.
- A bar or band behind the floating chrome, or a backing behind the desktop menu.
- Eyebrow labels above headings that carry no information.
- Inventing materials, editions, addresses, hours or other claims.
- Touching the hero film, the Gun collector's case interaction, cart logic,
  `VIPGatekeeper` or routes during design work.

## 8. Verifying a change

Every UI change is checked with before and after screenshots at 1440x900 and
390x844 (set `localStorage.cheeta_private_viewing_access = "authorized"`), saved
under `qa/<date>/<phase>/before` and `after`. Run `pnpm check` and
`pnpm vitest run` after every change.
