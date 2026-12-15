# Unseal one jewel instead of showing a shop

Luxury houses almost never put a shop on their homepage. They put an *invitation* there. On every maison homepage that could be fetched live (Cartier, Boucheron, Chaumet, Hermès, Sabyasachi), product appears as editorial "chapters": one film or image, one line of copy, one verb such as "Discover", "Explore" or "Watch now", and a link out. Prices appear on at most one small carousel of about four pieces, placed mid-page, and the page usually ends on "Book an appointment" rather than "View all". Two things are missing from those homepages and from the Awwwards-winning jewellery sites reviewed: a cabinet, drawer, vitrine or jewel-box metaphor, and any countdowns or stock counters. That makes the museum-object idea open ground for a Mughal-luxury brand. One constraint matters for Cheetah: the Retail page already owns the painted night garden, the album margins and the cusped-arch niches. The homepage teaser should therefore borrow from a different part of the Mughal treasury tradition. The best fit is the sealed, labelled bundle and the covered presentation tray, or the lidded casket, and not the painted page or the niche wall. All of these can be built with CSS masks, CSS 3D transforms and one GSAP or Motion timeline, with no WebGL, provided the product content stays in the DOM and every reveal has a tap and reduced-motion equivalent.

## Maisons sell worlds on the homepage and pieces on the shop page

The homepages studied differ from their shop pages in six consistent ways. Each one is a design rule a smaller house can copy.

The first is the **unit**. Cartier's holiday homepage leads with a film-led story, "Marvelous dreams", in which panther cubs guide visitors to the gift guide. Below it sit three image modules ("Merry and bright", "On holiday time", "A final flourish"). Each is a single picture with one sentence, and each opens a category, not a product ([Cartier](https://www.cartier.com/en-us/)). The second is **commerce metadata**: **Cartier shows no prices anywhere on its homepage** ([Cartier](https://www.cartier.com/en-us/)), and Chaumet also shows none, labelling its High Jewellery block "Découvrir l'univers" rather than shop ([Chaumet](https://www.chaumet.com/)).

The third is **count**. Boucheron's only priced module, "Selection by Collection", holds **just four cards** (for example a Quatre Classique ring at AED 18,900). It is immediately followed by an unpriced single-object story, "Serpent Bohème for the holidays", that points to a gift guide rather than a basket ([Boucheron](https://www.boucheron.com/)). Hermès does use a longer priced carousel, but it frames it as a cross-category "theme" (belts mixed with silk, shoes, tableware and watches). Its hero gives the product a character, with the line "The bracelets venture forth, in search of a treasured companion" ([Hermès](https://www.hermes.com/us/en/)).

The fourth is **verb**, the fifth is **medium**, and the sixth is the **exit**. Sabyasachi is the closest model for a heritage house. Its homepage is a manifesto and a long stack of video chapters with "EXPLORE" and "WATCH NOW". It has **no "Shop" label and no price**, and High and Fine Jewellery sit one click deeper on their own landing pages ([Sabyasachi](https://sabyasachi.com/); [Sabyasachi High Jewellery](https://sabyasachi.com/pages/high-jewellery)). Cartier, Boucheron and Chaumet all close on an appointment or ambassador door ([Cartier](https://www.cartier.com/en-us/); [Boucheron](https://www.boucheron.com/)).

The counter-example is just as useful. Amrapali's homepage reuses shop structures throughout: "SHOP NOW", New Arrivals, Best Sellers, a "TOP CATEGORIES" grid and testimonials. It reads as a catalogue index, and its heritage survives only in collection names ([Amrapali](https://www.amrapalijewels.com/)). A practical rule follows from this: **a module with a price, a filter or more than about four pieces is a shop module.** Maisons allow at most one of these, below the fold.

The most exclusive houses go further and withhold the object altogether. NN/g reports that the Hermès Birkin is "not sold online or shown in stores" ([NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)). Viren Bhagat sells nothing online, shows pieces only by appointment, and makes **no more than about five pieces a month** ([Retail Jeweller India](https://retailjewellerindia.com/eminent-jeweller-viren-bhagat-sets-up-first-global-boutique-in-londons-mayfair); [Natural Diamonds](https://www.naturaldiamonds.com/in/all/viren-bhagat-the-gem-whisperer/)). Cartier keeps its high jewellery off the commerce homepage entirely, in a separate WebGL microsite ([Awwwards](https://www.awwwards.com/sites/cartier-le-choeur-des-pierres)).

NN/g also warns against the opposite mistake. Withholding prices completely frustrated shoppers when Bulgari hid them behind hover states. A Cartier feedback popup interrupted a $4,000 purchase and made the shopper "think less of Cartier". Supreme's scarcity theatrics read as "more of a marketing stunt than a functional store" ([NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)). Practitioners make the same distinction: real scarcity (a numbered piece, a one-of-one) carries weight, but pressure tactics do not, and "exclusivity and friction are not the same thing" ([Peretz Agency](https://www.peretz.agency/blog/why-luxury-e-commerce-breaks-every-rule-of-conversion-optimization); [CXL](https://cxl.com/blog/optimizing-luxury-ecommerce/)).

The evidence has limits. Van Cleef & Arpels, Bulgari, Graff, Gucci, Tiffany and Dior all blocked automated fetching, so their current homepages could not be observed. For VCA, a secondary account describes collection pages that place jewels *inside* illustrated scenes, with a pirate clip on a ship's deck and a brooch rising from an island, so that "each piece becomes a part of the story" ([The Creative Leap](https://thecreativeleap.substack.com/p/sunday-scoop-7)). For Gucci, NN/g notes that product history is woven through the whole site ([NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)). No quantitative study comparing editorial and grid homepages for jewellery was found.

## No maison has claimed the cabinet, drawer or vitrine

The sites with unusual product moments are campaign microsites and award-winning independents, not maison homepages, and none of them uses a museum-furniture metaphor:

- **Cartier, Le Chœur des Pierres.** The designer's gouache dissolves into the finished jewel (a "gouache reveal video") ([Awwwards](https://www.awwwards.com/sites/cartier-le-choeur-des-pierres)).
- **OCCUPY.** A bespoke jeweller whose site is described as "shaped by symbolism, ritual, and restraint". Its main interaction is a "tear-open strip" on scroll, an unsealing gesture ([Awwwards](https://www.awwwards.com/sites/occupy)).
- **ORE.** Details are hidden until hover, which works much like a loupe ([Awwwards](https://www.awwwards.com/sites/ore-bespoke-diamond-jewelry)).
- **Rouvenat and Seed.** 3D product interaction, with metal swatches on Seed ([Awwwards: Rouvenat](https://www.awwwards.com/sites/rouvenat); [Awwwards: Seed](https://www.awwwards.com/sites/seed-jewelry)).

A cabinet that unlocks, a drawer that slides out, a tray that is uncovered or a casket that opens did not appear among the jewellery winners reviewed. Only Awwwards was searched; FWA, Siteinspire and Godly were not, so "unclaimed" means unclaimed in the sample, not proven absent. Even so, the gap is real enough to build a differentiator on. OCCUPY's tear-open strip also shows that *unsealing* reads as luxurious and ceremonial rather than gimmicky.

## The Mughal treasury offers rituals the Retail page has not used

The Retail page already uses three Mughal display codes: the painted garden, the album folio with flowered margins, and the arched niche. The homepage teaser has to come from somewhere else, and the treasury record supplies at least four gestures that do not overlap.

**The sealed and labelled bundle.** Abu'l-Fazl's A'in-i Akbari describes Akbar's jewel treasury as a graded register. A treasurer, a clerk, a superintendent (darogha) and jewellers sorted rubies, diamonds and emeralds into **12 value classes** and pearls into **16**. "At the end of each bundle of strings the imperial seal is affixed," and "a description is attached to each pearl, to prevent disorder" ([A'in-i Akbari, A'in 3](https://franpritchett.com/00litlinks/abulfazl/ain_1_1_03.html)). This is a ready-made teaser grammar. Each of three or four pieces arrives sealed, with a hanging tag giving its name, stone, a "class" and a real scarcity fact (for example "one of one" or "forty atelier hours"). Breaking the seal reveals the piece. It answers NN/g's warning, because the object is withheld for a moment but the information is not, and it uses a real scarcity fact rather than urgency UI.

**The covered presentation tray.** At the Mughal court nobody came before the emperor empty-handed. A courtier offered nazr (a small sum) or peshkash (a large one) ([Dawn](https://www.dawn.com/news/623202)), and under Shah Jahan peshkash was obligatory on summons, at Nauroz and on the emperor's birthday ([Association for Iranian Studies](https://associationforiranianstudies.org/content/elephant-order-shah-jahans-awards-and-careers-his-officers)). The Windsor Padshahnama shows gifts for Dara Shukoh's wedding carried on trays "covered with richly woven fabrics". **Half of the one lakh in goods was precious gems** ([Royal Collection Trust](https://col.rct.uk/collection/1005025-v/the-delivery-of-presents-for-prince-dara-shukohs-wedding-november-december-1632)). A brocade cover lifting off a salver is the most direct Mughal equivalent of the Western "veil" reveal, and it differs clearly from a painted garden. One caveat: the common term "khwanposh" for the tray cover was not confirmed in these sources, so check it before using it in copy.

**The lidded casket.** The Cleveland Museum of Art holds confirmed-CC0 Mughal and Deccani containers that make good reference or texture:

- a gem-set rock-crystal box ([CMA 1989.348](https://clevelandart.org/art/1989.348))
- a jade mirror inlaid with gold and enamel, a natural tie-in for eyewear ([CMA 1989.350](https://clevelandart.org/art/1989.350))
- a fitted red-velvet case, the archetype of the jewel case ([CMA 1930.708.b](https://clevelandart.org/art/1930.708.b))
- a bidri pandan whose **lid is catalogued and photographed separately**, which provides a real "body plus lid" image pair for a lid-lift animation ([CMA 2020.206](https://clevelandart.org/art/2020.206); [lid 2020.206.b](https://clevelandart.org/art/2020.206.b))

**The weighing.** Jahangir weighing Prince Khurram against gold and silver ([British Museum](https://www.britishmuseum.org/collection/object/W_1948-1009-0-69)) could inspire a single balance-scale moment. It suits one showpiece better than a recurring pattern.

European treasuries add two useful modes. The Augsburg Kunstschrank assembled by Philipp Hainhofer was conceived as "a miniature reflection of the universe". It opens with silver keys on several faces ([Rijksmuseum BK-NM-7325](https://www.rijksmuseum.nl/en/collection/BK-NM-7325)), and the Uppsala example **rotates 360° and hides secret drawers** ([Uppsala University](https://www.uu.se/en/gustavianum/about-the-museum/our-collections/the-art-collection/the-art-cabinet-from-augsburg)). Dresden's Green Vault showed treasures on open gilt consoles in front of mirrored walls with no glass, except in the Jewel Room, where jewellery has always stood under glass ([Wikipedia: Green Vault](https://en.wikipedia.org/wiki/Green_Vault)). Those two modes, an open console against a dark mirror and an object under glass, suit a hero object and a vitrine.

The table below compares each candidate with what the Retail page already owns.

| Teaser concept | Source tradition | Overlap with Retail page | Verdict |
|---|---|---|---|
| Sealed bundle + hanging register tag | A'in-i Akbari jewel treasury | None | **Lead option**: frames access, scarcity and a spec sheet as one ritual |
| Covered tray unveiled (brocade lifts) | Nazr/peshkash, Padshahnama gift trays | Low: textile, not painting | **Strong**: one tray, three or four objects |
| Casket / pandan lid opens | CMA rock-crystal box, bidri pandan | None | Strong for a single-object spotlight |
| Kunstschrank drawers | Hainhofer cabinets | None, but reads as European | Good as a secondary "curiosities" drawer |
| Dark-mirror console / vitrine | Green Vault | None | Good backdrop for any of the above |
| Chini-khana wall of niches | Mughal porcelain rooms ([Google Arts & Culture](https://artsandculture.google.com/asset/chimi-khana/RgEV5LiDqBq8Uw)) | **High**: repeats the cusped-arch niches | Avoid on the homepage |
| Emperor holding a jewel, album border | Shah Jahan Album portraits ([CMA 2013.328](https://clevelandart.org/art/2013.328)) | **High**: repeats the album page | Avoid on the homepage |

The recommended composition combines the top three rows. A single dark, mirror-backed stage holds a covered tray. Under the cloth are three or four sealed pieces, each with a register tag. One piece can be "opened" at a time, with no price or with a price range. The section ends with two exits: "Enter the Treasury", which leads to the Retail page, and "Request a private viewing". This keeps the night garden, the album and the arches as the reward for clicking through.

On licensing, CMA (CC0, verified through its API), the Rijksmuseum (Public Domain Mark) and Met-donated Commons files are safe. The Royal Collection Padshahnama and British Museum images are not CC0 ([RCT](https://col.rct.uk/collection/1005025-v/the-delivery-of-presents-for-prince-dara-shukohs-wedding-november-december-1632)), so they should guide the art direction rather than be shipped as assets.

## Masks and CSS 3D carry the reveal, and WebGL stays optional

Every gesture above reduces to cheap primitives: a clip-path or mask on one layer, a 3D transform on another, and one timeline.

**The spotlight.** Chrome's official "Interactive Content Reveal" guide builds the "lamp over a dark vitrine" effect with `mask-image: radial-gradient(circle at var(--mouse-x) var(--mouse-y), …)`. It registers only the size stops with `@property` so they can be transitioned, and leaves the position variables unregistered so the light tracks the pointer without lag. It also caches the container rectangle with a `ResizeObserver`, so each pointer move costs just **two `setProperty` writes**, and uses `pointer-events: none` so clicks pass through ([Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)).

**The cloth, lid and drawer.** The cloth lift can be a `clip-path: inset()` or a linear mask on a brocade photo, translated upward with a slight `rotateX` under `perspective`. Real cloth physics needs Three.js plus Cannon.js ([Codrops](https://tympanus.net/codrops/2020/02/11/how-to-create-a-physics-based-3d-cloth-with-cannon-js-and-three-js/)), which is far too heavy for a homepage teaser. The casket lid is a two-sided panel (a brocade face and a velvet underside using `backface-visibility: hidden`) rotating about `transform-origin: top`. A drawer is a `translateZ`/`translateY` inside a `preserve-3d` parent. The Codrops 3D book and box demos are the closest published references ([Codrops Animated Books](https://tympanus.net/Development/AnimatedBooks/index2.html); [Codrops 3D Grid Effect](https://tympanus.net/codrops/2014/03/27/3d-grid-effect)). No published demo was found that is actually titled drawer, cabinet or casket, so these recipes are this report's own synthesis.

**Scroll-driven reveals.** For "one object at a time" as the visitor scrolls, the proven pattern is a pinned ScrollTrigger section with a mask reveal ([Codrops, SVG Mask Transitions on Scroll, Mar 2026](https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/)). Native CSS scroll-driven animations are now an alternative. They reached cross-browser Baseline when **Firefox 159 shipped them on 27 October 2026**, according to a single secondary source ([InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations)).

**Off-the-shelf components.** Ready-made React parts exist if the team prefers libraries:

- Magic UI's `Lens` is a loupe built on Motion's `useMotionTemplate` radial mask and `scale(zoomFactor)` ([Magic UI registry](https://magicui.design/r/lens.json)).
- Aceternity offers `Card Spotlight`, `Focus Cards` (hovering one blurs the rest) and `Expandable Cards` ([Aceternity](https://ui.aceternity.com/components)).

The project's stated preference is one standout per page. That points to a single signature reveal (the tray or the seal) with everything else restrained, rather than stacking a loupe, a tilt and a spotlight.

**The hand-off to the Retail page.** The click-through can make the teaser feel like the doorway to the Treasury rather than a duplicate of it. Same-document View Transitions have been **Baseline since October 2025** (Chrome and Edge 111, Safari 18, Firefox 144) ([web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available?hl=en)). wouter 3.9+ supports them through an `aroundNav` handler that wraps navigation in `document.startViewTransition(() => flushSync(...))`. A `transition` prop on `<Link>` limits the morph to chosen links ([wouter README](https://cdn.jsdelivr.net/npm/wouter@3.10.0/README.md)). Giving the unsealed object and the Retail hero the same `view-transition-name` lets the piece travel into the Treasury.

There are three caveats:

- GSAP Flip cannot animate 3D transforms, so the lid or drawer animation must finish before any Flip or view transition starts ([GSAP Flip](https://gsap.com/docs/v3/Plugins/Flip/)).
- React's own `<ViewTransition>` does not respect reduced motion automatically ([react.dev](https://react.dev/reference/react/ViewTransition)).
- Whether `flushSync` works smoothly with a lazy-loaded, Suspense-wrapped Retail route has not been tested.

## The ritual must be optional and the content must not be

The governing accessibility rule comes from Chrome's guide: the underlying content "must remain visible, readable, and reachable by keyboard". The reveal is decoration for pointer users and must never gate content. The page must work at 200% zoom and reflow at 400% ([Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)). In practice, each piece's name, image, tag text and link live in the DOM from the start. "Break the seal" and "lift the cover" are real `<button aria-expanded aria-controls>` elements, and closed states use `inert` so the tab order stays clean.

Reduced motion has to be handled at three layers, because each library handles it differently:

- `<MotionConfig reducedMotion="user">` turns off transform and layout animation but keeps opacity, so the lid becomes a cross-fade ([Motion](https://motion.dev/docs/react-accessibility)).
- `gsap.matchMedia()` sets up the pinned timeline only under `prefers-reduced-motion: no-preference`, and reverts it automatically if the preference changes ([GSAP](https://gsap.com/docs/v3/GSAP/gsap.matchMedia/)).
- Lenis drops its smoothing on its own when reduced motion is set ([Lenis docs](https://docsearch.algolia.com/mcp/docs/repo/darkroomengineering/lenis)).

Mobile needs its own design, not a degraded desktop version. Magic UI's Lens has **no touch handlers at all** ([Magic UI registry](https://magicui.design/r/lens.json)), and Chrome's spotlight guide gives no touch guidance ([Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)). Under `(hover: none) and (pointer: coarse)` the teaser should change behaviour in four ways:

- Unseal on tap.
- Run the spotlight once as the section scrolls into view.
- Replace pinned scroll-jacking with a native `scroll-snap` row of trays.
- Use `touch-action: pan-y` on any drag surface so vertical scrolling still works.

These touch mappings are inferred, since no source covered luxury retail on touch specifically. On performance, the CSS and GSAP approach adds little beyond libraries already installed. Any WebGL turntable or cloth should be lazy-loaded on desktop only, rendered with `frameloop="demand"`, and DPR-limited with drei's `AdaptiveDpr` ([R3F](https://r3f.docs.pmnd.rs/advanced/scaling-performance)).

## Conclusion

The research changes the question. "How small should the homepage shop be?" turns into "which treasury ritual should the homepage perform?" The maisons show that exclusivity on a homepage comes from *removing shop grammar*: prices, grids, the word "Shop". Mughal court practice supplies a positive grammar to replace it: sealing, labelling, covering and presenting. Choosing the register and the covered tray keeps the homepage and the Retail page as two scenes from one treasury. The homepage is the moment of presentation at court, where an object arrives sealed and veiled. The Retail page is the garden pavilion where the collection is laid out.

The remaining risks are mostly factual rather than technical. Confirm "khwanposh" before it appears in copy. Ship only CC0 artwork. Make sure the "Request a private viewing" flow works, because NN/g shows that a broken appointment or locator path damages luxury perception more than any missing animation. If the team later wants a bridge story between East and West, Dinglinger's Green Vault tableau of Aurangzeb's court is the obvious candidate, but its details were not verified here.
