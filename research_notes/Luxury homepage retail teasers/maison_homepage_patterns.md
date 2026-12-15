# Maison homepage patterns: how luxury jewellery and fashion houses tease product on the homepage without duplicating the shop

Research date: 2026-12-08. Brand homepages were fetched live on that date with a standard fetcher and no user-agent spoofing. Pages that blocked fetching are listed under Gaps. What is visible now is holiday/gift-season content, so the specific modules are seasonal, but the module *types* are structural.

Fetch status summary:
- Fetched OK: Cartier (en-us), Boucheron, Chaumet (fr-fr), Hermès (us/en), Sabyasachi, Amrapali, Awwwards pages (Cartier Le Chœur des Pierres, OCCUPY, ORE, Rouvenat), NN/g, Creative Leap Substack.
- Blocked or failed: Van Cleef & Arpels (HTTP 403), Bulgari (403), Tiffany (403), Dior jewellery (403), Graff (redirect loop), Gucci (timeout), Fast Company Moncler article (403), Luxury Society Hermès article (403). For these I used secondary descriptions where I could find them, and say so.

---

## Q1. What homepage-specific product presentation patterns recur?

### Takeaway
Across the maisons I could fetch, the homepage almost never shows a product grid. Instead it stacks 3–6 full-width **editorial "chapters"**. Each one is a mood image or video, a short poetic headline, a one-line caption and a single verb CTA ("Discover", "Explore", "Shop"), and each links *out* to a category or collection page. Prices are mostly absent. Where real product cards do appear (Boucheron, Hermès), it is one small, curated carousel of about 4 items, buried mid-page, never the lead. Most pages close on a "services / book an appointment" block. I found 3D/turntable, vitrine and "jewel box" interactions only on campaign microsites and small independent brands, not on the main maison homepages.

### Cited Findings

**Cartier (cartier.com/en-us, fetched 2026-12-08)**
- The hero is a full-width image, "Marvelous dreams", with the copy "Follow the panther cubs to discover the Maison's gift guide for the holiday season". It has a **Discover** CTA plus a separate "Discover the full film" link (YouTube). So the hero is a mascot/film-led story, not an object. — [Cartier homepage](https://www.cartier.com/en-us/)
- Three image modules follow, each a single image with one sentence and a **Shop** CTA: "Merry and bright" (jewellery gifts), "On holiday time" (watches), "A final flourish" (accessories). These are category doors, not product tiles. — [Cartier homepage](https://www.cartier.com/en-us/)
- "Our services" uses two image cards: "Book an appointment" (CTA "Make an appointment") and "Contact an ambassador" (CTA "Contact us"). Next come a service strip (complimentary delivery, easy return, gift wrap) and the newsletter. — [Cartier homepage](https://www.cartier.com/en-us/)
- **No prices appear anywhere on the homepage.** The product modules link to category pages. — [Cartier homepage](https://www.cartier.com/en-us/)
- High jewellery has its own immersive microsite, kept off the main homepage. "Le Chœur des Pierres" (cartier.com/en-fr/lechoeurdespierres) was Awwwards Site of the Day on 20 Oct 2026, credited to makemepulse, Alexandre Saad and Alexis Demachy. It is described as "an immersive journey into Cartier High Jewellery" where gemstones introduce the inspiration, craftsmanship and gouaches behind each creation. Its featured elements are a "gouache reveal video" and animated scroll. It uses WebGL and a two-colour palette (#fafafa/#000000). — [Awwwards](https://www.awwwards.com/sites/cartier-le-choeur-des-pierres)

**Boucheron (boucheron.com, fetched 2026-12-08)**
- The hero is "Winter in Paris", a video banner with a Play control and an **Explore** CTA. — [Boucheron homepage](https://www.boucheron.com/)
- Next is a row of three collection "discover" cards (Quatre, Serpent Bohème, Plume), each image-led with "Explore the collection". — [Boucheron homepage](https://www.boucheron.com/)
- **"Selection by Collection"** is a carousel of just four product cards with names and prices, e.g. Quatre Classique Ring XS AED 18,900 and Plume de Paon ring AED 27,300. This is the only priced module. — [Boucheron homepage](https://www.boucheron.com/)
- It is followed by a **single-object/story spotlight**, "Serpent Bohème for the holidays", which has a tagline and "Explore the Gift Guide" but no price. Then come "our services" ("Discover our services") and the newsletter. The footer carries "Book an appointment", "Prepare my in-store visit" and "Find my boutique". — [Boucheron homepage](https://www.boucheron.com/)

**Chaumet (chaumet.com fr-fr, fetched 2026-12-08)**
- The hero is "Un jardin enneigé", a snowy imperial garden on Place Vendôme, with the CTA "Découvrir la sélection de cadeaux". — [Chaumet homepage](https://www.chaumet.com/)
- A **Haute Joaillerie** block ("Royals") is a four-image tile grid with the CTA "Découvrir l'univers". Note the word *univers* rather than shop. — [Chaumet homepage](https://www.chaumet.com/)
- Full-width collection spotlights (Joséphine, Bee de Chaumet, Liens) each carry a tagline and "Découvrir". — [Chaumet homepage](https://www.chaumet.com/)
- Three **savoir-faire editorial cards** follow: "L'art du diadème", "Les diamants Chaumet" and "Les pierres de couleur". Craft is used as a homepage product moment. — [Chaumet homepage](https://www.chaumet.com/)
- **No prices on the homepage.** "Prendre un rendez-vous" sits in the nav and footer, though the page said booking was currently unavailable. — [Chaumet homepage](https://www.chaumet.com/)

**Hermès (hermes.com/us/en, fetched 2026-12-08)**
- The hero is a looping video with a narrative quote as its headline: "The bracelets venture forth, in search of a treasured companion". The CTA is "Discover fashion jewelry". The product is characterised as if it were a character in a story. — [Hermès homepage](https://www.hermes.com/us/en/)
- "Discover the world of Hermès" is a carousel of five category tiles (belts, men's shoes, silk, tableware, watches). — [Hermès homepage](https://www.hermes.com/us/en/)
- "Products for the theme Belts" is a **themed** product carousel of about 20 priced cards, from $205 to $8,600. It is mixed-category, so it reads as a curated "theme" or object edit rather than a category listing. — [Hermès homepage](https://www.hermes.com/us/en/)
- NN/g found that Hermès limits the Birkin: it is "not sold online or shown in stores", and only top customers are invited to buy. The most exclusive object is deliberately absent from the web. — [NN/g, Kate Moran, 2022](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)
- Luxury Society reported that the Hermès US site "brings together an editorial perspective and ecommerce" (tested in Canada first). The article was blocked, and its date is unknown from the snippet. — [Luxury Society (snippet only)](https://luxurysociety.com/en/hermes-combines-content-and-commerce-streamlined-site/)

**Van Cleef & Arpels (blocked, 403; secondary sources only)**
- A Feb 2025 commentary on the Treasure Island collection pages calls the site "a masterpiece of digital storytelling". A sapphire pirate clip appears on an illustrated ship deck and a palm-tree brooch "rises from an island", so that "Each piece becomes a part of the story". This uses "smooth scroll animations and interactive elements" and keeps its effect on mobile. Pattern: **jewels placed inside an illustrated scene**, not on white. — [The Creative Leap, Sunday Scoop #7, 2 Feb 2025](https://thecreativeleap.substack.com/p/sunday-scoop-7)
- Luxury Daily (Grimm fairytale collection) says the house "often creates elaborate Web pages around its collections", letting consumers uncover jewellery in interactive content. The article is older and undated in my notes. — [Luxury Daily](https://www.luxurydaily.com/van-cleef-arpels-weaves-fairytales-through-fine-jewelry/)
- Former CEO Nicolas Bos: there is "much more you can tell through movies, through digital content through a website… than what you can do with only text and a few photographs". — [Tatler Asia](https://www.tatlerasia.com/style/watches/van-cleef-arpels-ceo-nicolas-bos)
- A third-party design-system analysis says the VCA marketing site uses jewellery photography as essentially its only colour, with almost no brand accent colour. This is unofficial, so treat it with caution. — [shadcn.io design breakdown](https://www.shadcn.io/design/van-cleef-arpels)

**Bulgari, Tiffany, Dior Joaillerie, Graff, Gucci**
- I could not fetch any of these homepages (403 / redirect loop / timeout). The only citable item is NN/g's finding that **Bulgari hid prices behind hover states** on listing pages, and that shoppers wanted at least a price range. — [NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)
- NN/g also notes that Gucci weaves product history and design rationale (e.g. the story behind Bamboo bags) throughout the site rather than only in "About". That supports the story-with-object pattern. — [NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)

**Indian heritage houses**
- **Sabyasachi (sabyasachi.com, fetched 2026-12-08).** The hero is a video slideshow, "BENGAL BYZANTINE BROADWAY", with a **"WATCH NOW"** CTA and a manifesto quote ("For culture to be relevant, it needs to be dynamic."). Below it is a long stack of full-width video/image chapters, each with one **"EXPLORE"** link: Evening Collection, Autumn/Winter, A Calcutta Summer Feast, Heritage Menswear, High Jewellery, Bridal Couture, The Curiosity, Art & Antiquity Project, Accessories, Weddings. There is an "ART OF RETAIL" editorial passage about Calcutta ("the neglect of luxury and the casual existence of glamour"). **No "Shop" or "Buy" labels and no prices on the homepage.** — [Sabyasachi homepage](https://sabyasachi.com/)
- Sabyasachi splits **High Jewellery** and **Fine Jewellery** into separate landing pages. High Jewellery is framed around "exquisite gemstones, heritage jewellery crafts and a unique cultural savoir faire" and grouped into named collections (Heritage, Bengal Royale, Bengal Byzantine Broadway). — [Sabyasachi High Jewellery](https://sabyasachi.com/pages/high-jewellery); [Fine Jewellery](https://sabyasachi.com/pages/fine-jewellery)
- **Amrapali (amrapalijewels.com, fetched 2026-12-08).** This is the counter-example. It has a "Welcome to the world of AMRAPALI" hero with **"SHOP NOW"**, then New Arrivals / Best Sellers tiles, celebrity image grids, press/awards discover cards, a **"TOP CATEGORIES"** tile grid (Bracelet, Rings, Earrings…), customer testimonials and a newsletter. No prices are shown, but the structure is catalogue- and mass-retail-like. Heritage appears only in collection names ("The Maharani's Garden", "Rang Mahal") and is not storytold. — [Amrapali homepage](https://www.amrapalijewels.com/)
- **Bhagat (Mumbai, Viren Bhagat): no e-commerce, by design.** Search-snippet sources state that Bhagat "does not retail his products online, preferring all interactions with clients to be in person". They say pieces are seen "only by appointment" at the Mumbai office, at FD Gallery New York and at a by-appointment Mayfair salon, as well as at auctions, and that output is "not more than five a month", each unique. I could not fetch these directly (one redirected), so this is snippet-level. — [Retail Jeweller India](https://retailjewellerindia.com/eminent-jeweller-viren-bhagat-sets-up-first-global-boutique-in-londons-mayfair); [Natural Diamonds / Diamond Collective](https://www.naturaldiamonds.com/in/all/viren-bhagat-the-gem-whisperer/); [Rapaport, "Modern Mughal"](https://rapaport.com/magazine-article/modern-mughal/)
- **Gem Palace, Jaipur (Kasliwal, since 1852).** I could not confirm an official site. munnuthegempalace.com showed only a video fallback, a nav (Our Heritage, Craftsmanship, History, Collections, Stores) and repeated "Traditional Mughal" labels, with no products, prices or CTAs visible to the fetcher. The Kasliwal link is unverified. — [munnuthegempalace.com](https://munnuthegempalace.com/); [The Jewellery Editor on Gem Palace](https://thejewelleryeditor.com/jewellery/article/the-gem-palace-the-oldest-jeweller-in-jaipur-and-the-india-of-my-imagination)
- **Tanishq / Zoya (Tata).** Zoya leadership describes a "blended strategy" where digital supports in-person sale for "high involvement" purchases. Agency 26five's case study aimed to bring Zoya to the web "in a way that had broad reach but still felt appropriately refined". I did not fetch the homepage. — [26five Zoya case study](https://26five.com/case-studies/zoya/); [Titan / Zoya](https://titancompany.in/our-brands/zoya)

### Inferences
- **Recurring homepage patterns, ranked by how often I saw them:**
  1. Film/video or seasonal-story hero with a narrative headline (Cartier, Boucheron, Hermès, Sabyasachi, Chaumet).
  2. Full-width "chapter" modules: one image, one line, one verb, linking to a collection (all fetched maisons).
  3. Collection "discover" cards in threes (Boucheron, Chaumet savoir-faire).
  4. Single-object/story spotlight with no price (Boucheron Serpent Bohème, Hermès bracelets).
  5. A small curated, priced edit of about 4 items, mid-page (Boucheron), or a "theme" carousel (Hermès).
  6. A services/appointment block near the end (Cartier, Boucheron, Chaumet).
  7. A separate immersive microsite for high jewellery, kept off the commerce homepage (Cartier Le Chœur des Pierres; VCA collection pages).
- Verb choice signals tier. "Discover", "Explore", "Watch now" and "Découvrir l'univers" are used for high and heritage pieces; "Shop" is used only for giftable categories (Cartier). Sabyasachi never says "Shop" on its homepage.
- "Object of the month", 3D turntables, hover-reveal and loupe effects were **not** seen on any fetched maison homepage. They live on Awwwards-tier independents and campaign microsites (see Q3).

### Gaps
- I could not observe VCA, Bulgari, Tiffany, Dior Joaillerie, Graff or Gucci homepages directly (bot blocks). Their current module structure is unknown beyond the secondary sources cited.
- Gem Palace's official site and Tanishq/Zoya homepages were not verified.
- Fetched text cannot show motion, hover or scroll behaviour, so claims about animation come only from Awwwards and commentary.

---

## Q2. How do brands avoid the homepage looking like a duplicate of the catalogue page?

### Takeaway
Six devices recur in the fetched pages:
- **Change the unit.** The homepage sells worlds, collections and stories. The shop sells SKUs.
- **Strip commerce metadata.** No prices, no filters, no "add to bag".
- **Cap the count.** One hero object, three discover cards, or at most about 4 products.
- **Use a different verb** ("Discover", "Explore", "Watch").
- **Use different media.** Film, illustrated scenes and gouaches on the homepage; packshots on the shop.
- **End with a human/service door** (appointment, ambassador) rather than "view all".

### Cited Findings
- Cartier's homepage has zero prices. Its three product modules are each one image linking to a category, and the page ends on "Book an appointment" / "Contact an ambassador". — [Cartier](https://www.cartier.com/en-us/)
- Boucheron puts prices on only one 4-card carousel, "Selection by Collection". The following single-object spotlight has no price and points to a Gift Guide story. — [Boucheron](https://www.boucheron.com/)
- Chaumet uses "Découvrir l'univers" for High Jewellery and gives a homepage band to craft stories (tiaras, diamonds, coloured stones) rather than products. — [Chaumet](https://www.chaumet.com/)
- Hermès frames its product carousel as a "theme" (belts) mixing shoes, silk, tableware and watches. This is curated cross-category, unlike a category listing. — [Hermès](https://www.hermes.com/us/en/)
- Sabyasachi's homepage is entirely video/image chapters with "EXPLORE"/"WATCH NOW" and a long editorial passage. Product lists live one click deeper on collection pages. — [Sabyasachi](https://sabyasachi.com/); [Sabyasachi High Jewellery](https://sabyasachi.com/pages/high-jewellery)
- VCA places jewels inside illustrated story scenes (pirate clip on a ship deck), so the object is encountered rather than browsed. — [The Creative Leap, Feb 2025](https://thecreativeleap.substack.com/p/sunday-scoop-7)
- NN/g advises reserving heavy visual design for "ornamental" areas, using Chanel's haute couture show pages as a photo/video mood board. Functional areas (nav, filters, product descriptions) should stay usable. That implies a split: a mood-board homepage and a functional shop. — [NN/g, June 2022](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)
- Industry commentary: Moncler's new site reportedly takes "a more editorial approach than the dense product grids common on luxury e-commerce". The article was blocked, so this is snippet-level. — [Fast Company, Innovation by Design 2026](https://www.fastcompany.com/91590589/the-new-moncler-com-innovation-by-design-2026)
- Agency/trend commentary says luxury homepages are shifting to editorial layouts and full-viewport imagery, built from modular sections that can be rearranged per collection or campaign. These are lower-authority sources. — [ToolsHero](https://www.toolshero.com/featured-posts/luxury-website-design-trends/); [Imaginaire](https://www.imaginaire.co.uk/blog/website-design-trends-for-luxury-ecommerce-websites/)
- Brunello Cucinelli's chief argues keyword search "holds luxury back". Glossy notes that luxury brand sites themselves have remained relatively unchanged. — [Glossy](https://www.glossy.co/fashion/luxury/luxury-briefing-brunello-cucinelli-thinks-keyword-search-is-holding-luxury-back/)
- Counter-example: Amrapali's homepage reuses shop structures (New Arrivals, Best Sellers, "TOP CATEGORIES" grid, testimonials, "SHOP NOW"). It reads as a catalogue index rather than a maison. — [Amrapali](https://www.amrapalijewels.com/)

### Inferences
- A practical rule from the evidence: **if a homepage module has a price, a filter, or more than about 4 SKUs, it is a shop module.** Maisons keep at most one such module and place it below the fold.
- Differentiate by **unit**: homepage equals collection, story, craft or the house's world; shop equals individual piece. Differentiate by **medium**: film, gouache and illustration on the homepage; packshot on the shop. Differentiate by **verb**: discover vs. add.
- For a heritage/Mughal-inspired house, Sabyasachi is the closest model: a manifesto plus film chapters, "Explore" not "Shop", craft and antiquity framing. Amrapali is the pattern to avoid.

### Gaps
- No Baymard source was found that specifically addresses homepage-vs-PLP duplication in luxury.
- No quantitative data (conversion, engagement) comparing editorial homepages with grid homepages for luxury jewellery.

---

## Q3. Which Awwwards / FWA / Siteinspire / Godly-featured luxury jewellery or heritage sites show unusual product teasers?

### Takeaway
Awwwards has several jewellery Sites of the Day with distinctive product moments: gouache-reveal WebGL (Cartier), a tear-open strip (OCCUPY), 3D product interaction (Rouvenat, Seed), and hover-reveal plus horizontal gallery (ORE). Awwwards' own pages give only element labels, not mechanics. I found **no** Awwwards/FWA entry using a literal cabinet, drawer, vitrine, loupe or jewel-box metaphor, so those remain open territory.

### Cited Findings
- **Cartier – Le Chœur des Pierres**, https://www.cartier.com/en-fr/lechoeurdespierres. Awwwards SOTD on 20 Oct 2026; makemepulse, Alexandre Saad, Alexis Demachy. A WebGL high-jewellery journey in which gemstones lead into each creation's inspiration, craftsmanship and **gouache**. Its highlighted elements are a "gouache reveal video" (the designer's painting reveals into the jewel) and animated scroll. Monochrome palette. — [Awwwards](https://www.awwwards.com/sites/cartier-le-choeur-des-pierres)
- **OCCUPY** (bespoke jewellery), https://occupied.unadsgn.tw/. Awwwards SOTD on 27 Jan 2026, by Una Huang. Described as "an invitation to a bespoke jewelry brand… shaped by symbolism, ritual, and restraint". Highlighted elements are mouse interaction, a loading sequence and a **"tear-open strip"** on scroll (an unwrapping/unsealing gesture). Mechanics are not described in text. — [Awwwards](https://www.awwwards.com/sites/occupy)
- **ORE Bespoke Diamond Jewelry**, https://ore.co/. Awwwards SOTD on 28 Jul 2022, by Synchronized Studio and Zhenya Rynzhuk. Highlighted elements: "Information Reveal – Hover Effect", "Horizontal gallery" and "Hover Effect – Project Gallery". Details stay hidden until hover, a pattern that works like a loupe. — [Awwwards](https://www.awwwards.com/sites/ore-bespoke-diamond-jewelry)
- **Rouvenat**, https://rouvenat.com/. Awwwards SOTD on 8 Jan 2023, by Creative Nights. Highlighted elements are a "3D product interaction" and a "Unique page transition". A circular-luxury jewellery brand, built on Shopify. — [Awwwards](https://www.awwwards.com/sites/rouvenat)
- **Seed Jewelry** (Awwwards Nominee). A video hero plus a **3D product viewer with metal swatches** (WebGL/Three.js, Shopify). Per search snippet. — [Awwwards](https://www.awwwards.com/sites/seed-jewelry)
- **Tamannaah Fine Jewellery** (Awwwards Honorable Mention). An interactive collection banner with micro-interactions (Shopify, GSAP). This is an Indian brand. Per search snippet. — [Awwwards](https://www.awwwards.com/sites/tamannaah-fine-jewellery)
- **Oberig Jewellery** (Awwwards SOTD) and **The Alkemistry** (Nominee) were also listed. I did not fetch details. — [Oberig](https://www.awwwards.com/sites/new-oberig-jewelry); [The Alkemistry](https://www.awwwards.com/sites/the-alkemistry-luxury-jewellery)
- **Van Cleef & Arpels Treasure Island collection pages.** Not an Awwwards citation, but described as jewels emerging from illustrated scenes with scroll animation. — [The Creative Leap, Feb 2025](https://thecreativeleap.substack.com/p/sunday-scoop-7)

### Inferences
- These patterns map well onto a homepage teaser that is not a grid:
  - **Reveal-from-artwork** (Cartier gouache → jewel)
  - **Unwrap/tear-open** (OCCUPY)
  - **Hover-to-reveal details** (ORE, a loupe analogue)
  - **Single-object 3D turntable with metal swatch** (Seed/Rouvenat)
  - **Jewel set inside an illustrated scene** (VCA)
- A Mughal-inspired "jewel box / zenana cabinet / toshakhana drawer" metaphor appears to be **unclaimed** among the Awwwards jewellery winners I found. It could be a differentiator, but I found no precedent to cite.

### Gaps
- I did not check FWA, Siteinspire, Godly or Httpster galleries individually, because of the tool-call budget. Only Awwwards was searched.
- Awwwards pages list element names, not mechanics. Exact interaction behaviour would need visual review of the live sites or videos.
- I found no agency case studies (Locomotive, Immersive Garden, Resn, Active Theory, Hello Monday, Bureau Borsche) for the named maisons' homepages.

---

## Q4. What do UX writers and trade press say about product teasers on luxury homepages and exclusivity/scarcity cues?

### Takeaway
NN/g, the strongest source, makes four points:
- Luxury sites can withhold products and prices.
- They should spend visual flair on "ornamental" areas.
- They must not break functional basics.
- They should give at least price ranges and in-context imagery.

Practitioner commentary agrees that scarcity must be *real*: limited, numbered or by invitation. Artificial urgency cues are the opposite of exclusivity. I found no direct Vogue Business, BoF or Baymard source on homepage teasers.

### Cited Findings
- NN/g (Kate Moran, 26 Jun 2022) observed the following:
  - Hermès Birkin: not online, not shown in stores, invitation-only.
  - Chanel sold few products online and Goyard none, yet both published sparse product pages for offline items. Goyard showed no prices.
  - Core point: brands that don't sell online still need product pages, because luxury shoppers research online before buying in person.
  — [NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)
- NN/g: Bulgari hid prices behind hover. Users wanted at least a range ("Everyone has their price point"). — [NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)
- NN/g: a Cartier nonmodal feedback popup interrupted a shopper buying a $4,000 bracelet, and she said it made her "think less of Cartier". Intrusive retail UI damages perceived luxury. — [NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)
- NN/g: Supreme's chaotic horizontal shop, with sold-out status shown only on hover, was "more of a marketing stunt than a functional store". This is a warning about scarcity theatrics hurting usability. — [NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)
- NN/g: broken store locators (Tom Ford, Bulgari) are especially damaging when the goal is an in-store visit. This matters because appointment and boutique CTAs are the homepage's exit. — [NN/g](https://www.nngroup.com/articles/luxury-principles-ecommerce-design/)
- Practitioner views:
  - Real scarcity (limited edition, numbered piece, specific production run) is meaningful.
  - Removing the price without offering anything in its place does not create exclusivity.
  - Pressure-driven urgency differs from wanting something "because almost nobody else has it".
  — [Peretz Agency](https://www.peretz.agency/blog/why-luxury-e-commerce-breaks-every-rule-of-conversion-optimization); [ConvertCart](https://www.convertcart.com/blog/how-to-sell-luxury-products-online)
- Waitlists and invite-only access are cited as ways to build exclusivity and mystery around a new product. — [Queue-it](https://queue-it.com/blog/luxury-brands-ecommerce-experience/)
- "Exclusivity and friction are not the same thing". Optimising purely for discovery-to-checkout speed may optimise the wrong thing in luxury. — [CXL](https://cxl.com/blog/optimizing-luxury-ecommerce/); [Peretz Agency](https://www.peretz.agency/blog/why-luxury-e-commerce-breaks-every-rule-of-conversion-optimization)
- Zoya (Tata) describes a blended digital and in-person model for high-involvement jewellery. Bhagat refuses online retail entirely and works by appointment only, with very low output. Both treat appointment-led access as the exclusivity cue. — [26five / Zoya](https://26five.com/case-studies/zoya/); [Retail Jeweller India](https://retailjewellerindia.com/eminent-jeweller-viren-bhagat-sets-up-first-global-boutique-in-londons-mayfair)

### Inferences
- The exclusivity cues seen on maison homepages are quiet ones:
  - no price
  - "Discover" instead of "Shop"
  - an appointment/ambassador block
  - high jewellery moved to a separate immersive microsite
  - storytelling about craft (gouaches, tiaras, stones)

  None of the fetched maison homepages used countdowns, stock counters or "only X left" badges.
- For a small Mughal-inspired house, the evidence supports these choices:
  - Feature one hero object or a 1–3 object "story" with no price, or a price range.
  - Pair it with a real scarcity fact (a one-of-one, numbered piece, or atelier hours) rather than urgency UI.
  - End with "Request a private viewing" / "Book an appointment", and make sure that flow actually works.

### Gaps
- I found no Vogue Business, Business of Fashion or Luxury Daily article in this pass that specifically analyses luxury *homepage* product teasers. Searches returned agency blogs instead.
- I found no Baymard research specific to luxury homepages or scarcity cues.
- NN/g's luxury study is from 2022 and does not analyse homepages directly (it says so itself).
