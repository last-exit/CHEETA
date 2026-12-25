# Cheeta Jewels: design system

This file is the single source of truth for how the site looks. Where any other
document disagrees, this file wins. Business facts live in `docs/brand-facts.md`.
Everything in `docs/archive/` is historical and must not be followed.

## 1. Direction

The site is maximal Mughal luxury: ornament, gold and painted flowers are the
brand, not decoration to be trimmed. The house vocabulary:

- gold-flecked ivory paper (zar-afshan),
- whole, uncropped pieces lying on the paper,
- painted album flowers,
- real Mughal paintings, edge to edge (below),
- one footer, the same on every page.

**Each page is its own world.** The homepage is a Mughal album between two painted
borders (below). Its borders are not yet applied to other pages. The shop
(`/retail`, product pages) keeps its own album margins. The collections, Hayrat,
Philosophy, the Founder and the rest each have their own setting and
background, built from the shared tokens, type and components below.

**Reference pages:** `/` below the film, the `/retail` header, and
`/product/savanah`.

## 2. Tokens

One token set, defined in `client/src/index.css`. No other hex values appear in
CSS or TSX. Tints are made from these with `color-mix()` or alpha,
never with a new hex value.

| Token | Value | Role |
|---|---|---|
| `--album-paper` | `#f7f2e9` | The leaf. Every light room. |
| `--album-ink` | `#2a241d` | Body text, headings on paper. |
| `--album-ink-muted` | `#6a635d` | Secondary text on paper (passes AA on paper). |
| `--album-gold` | `#c9a25e` | Gold on night: text, rules, ornament. Gilt lines on paper. |
| `--album-gold-deep` | `#7c5f33` | Gold text on paper (labels, numerals); passes AA on paper. |
| `--album-maroon` | `#6b1a2c` | The house accent on paper: emphasis, hover, the monogram. |
| `--album-night` | `#0f0a09` | Every dark room and the small cards on the paintings. |

Text on night uses `--album-paper`, or `--album-paper` at reduced alpha for
secondary text (never below 4.5:1).

One role sits beside the colours: `--album-ground`, the ground of the room. It
is `--album-paper` by default; a night room sets it to `--album-night` (and sets
`--album-ink`, `--album-ink-muted` and `--album-maroon` to their night forms).
Use `--album-ground` for a room's background, and `--album-paper` when you mean
the paper colour itself, such as light text on night.

**Exempt from the tokens** (data, not interface): lens and finish swatches in
`data/collections.ts` and `lib/characterFitting.ts`, and the private-viewing gate `VIPGatekeeper.tsx`.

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

Decided December 2026: no slanted type anywhere. Headings are upright and one
colour. The founder's own phrases, "Kept by emperors" and "made in the rough",
stay as words.

## 4. Components: one of each

### The CTA

One call-to-action style: sentence-case GT Sectra label followed by the gold
eight-petal rosette (`.house-cartouche`). On night it takes `data-tone="gold"`.
Hover turns the label maroon (gold-light on night) and turns the rosette.
This covers Add to bag, Book a visit, View the piece and every collection link.

Not allowed: pills, filled buttons with rounded corners, lowercase labels,
trailing arrows, "Discover" in maroon, any second CTA style.

### The product, unframed

A Treasury piece is shown whole on the paper: no arch, card, number or crop.
`hung` in `retailCatalog.ts` holds its picture (a transparent cut-out, or its own
photograph) and size. Pieces in a row stand on one line; on `/retail` each is
placed for its shape. Under it: name, kind and `AED` price, one CTA.
`ArchNiche` remains only on the 404.

### Dividers

- **Never a thin rule.** No hairline borders, separators, underlines at rest or progress lines, anywhere.
- **Inside a room:** space. The gold flourish (`Ornament`) lives in the footer crest and the 404 only.
- **Between rooms:** nothing drawn. The gold diamond clasp with its dots (`Lace`) was removed from
  the whole site on 2026-12-23 at the owner's request. Never bring it back.
- `FlowerBed` is planted once on the homepage. It is not a stock corner decoration.

### The footer

`HouseFooter` is the one footer, with no props and no variants: the crest, the
signature and the links on illuminated paper. It keeps its own ink on pages that swap
theirs. No picture sits above it: a painting must belong to a scene, never fill a gap.

### The homepage album

`Home` opens on the Icon Livin' hero (`HomeCinema`), which never changes. Below it
`HomeAlbum` is one long sheet of gold paper between the painted borders of `AlbumFrame`. The
borders stand still at the sides only: never a strip along the top, the bottom or between sections.

**Joins:** nothing slides over anything, and there are no fades. A picture opens out of the paper
to the borders, then draws back to one side and uncovers its words (`lib/albumPicture.ts`). The
paper's pattern runs on unbroken from section to section.

Movement belongs to the thing that moves, and uses only real paintings and photographs:

- the eye travels across the hunt painting while its two cheetahs and small buck really run
  (`HomeHunt`, lifted from the painting itself), behind its trees, to "Kept by emperors."; as the
  painting settles, a cheetah and the buck run on out of it, as figures in Mughal albums do,
- the Maharajah turns, from its real film, until its temples are rifles,
- the Masquerade opens from the mask alone to the whole portrait; its title turns from maroon to
  white exactly where the picture passes behind it,
- the Treasury opens on a painted palace, then its pieces pass one at a time while the painting
  moves to a new corner; the emerald swings on its own ring (`useSwing`),
- the Gun title rises once from its own line; the footer cheetah runs in along its vine.

Only the shown piece's own photograph goes beside its name: the `savanah-still-*` portraits show a
different frame, and `retail-jewellery.webp` a different ring.

`useScrollProgress` eases everything that follows the scroll. With reduced motion every
picture is complete and still, and no link or word is lost.

`AlbumMount` mounts a photograph in the real painted flower margin of a Mughal
album page. Photographs use it; cards on paintings use the gold border.

### The painted garden

Plain paper is never left empty. `Garden` stands real flowers and birds, lifted whole from
Shah Jahan's album pages, on one ground line at the foot of a room; they come up from the
root once. `Vine` grows in from the edge of the page, its cut side on that edge. Rules:
flowers stand on a ground line or grow from an edge, never float; no flower or vine runs
behind words; a phone gets its own planting (`phone`, `wide`); nothing is redrawn. Every
piece is credited in `docs/art-credits.md`.

### Hayrat, Philosophy and the Gun album

- **Hayrat** is a plain gallery wall. Sizes come from Hayrat's catalogue in
  centimetres (`--cm`), so everything hangs at true scale; scrolling walks up to
  ten 7.8 x 6 cm paintings. Never frame, tilt or card these pictures.
- **Philosophy** is "turn it over". Mughal jewellers enamelled the hidden back of a jewel
  as richly as its front. Idea: the best side is the one nobody sees. Signature: a real
  object, photographed from both sides, turns over as the page scrolls. Motion verb:
  turn. As the bracelet shows its enamel flowers, painted ones come up from the paper. Screenshot: the emerald bracelet across the
  whole page. Three objects turn: the bracelet, a jade mirror whose glass holds the
  Masquerade portrait, and Maharajah coming round to its rifle. One sheet of ivory paper
  from top to footer: no dark sections, no section edges, one object at a time, with
  the painted garden and vine in the space round it. Museum pieces are always captioned as the museum's. With reduced motion both
  sides show at once.
- **The Gun album** hangs the museum pieces unframed and Maharajah in album mounts,
  before a pale painted valley. The meadow and the chase stay.

### The page shell

There is no shared page background. Each page sets its own world (see
Direction). What every page shares: the chrome, the tokens, type, the CTA, the
product treatment, the dividers and the footer.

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
| Hayrat | "Hayrat, Fine Gems & Arts" as on its wordmark; its arts site calls itself Hayrat Fine Arts |

Showroom collections (Gun, Masquerade) never show a price, a Bag or an Add to bag.

## 7. Never

- Minimalism, or removing, shrinking or simplifying ornament, flowers, margins or seams.
- New fonts: the client supplied GT Sectra and it is the only display face, with no exceptions. New hex colours. A second token system.
- Pills, rounded cards, drop-shadow cards, glass panels.
- European, rococo or baroque frames.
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
