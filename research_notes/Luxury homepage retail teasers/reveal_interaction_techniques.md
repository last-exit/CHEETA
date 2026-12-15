# Reveal interaction techniques for showcasing 3–4 luxury products (React 19 + Vite + Tailwind 4 + Motion + GSAP/ScrollTrigger + Lenis)

Research date: 2026-12-08. About 22 searches and fetches. Primary sources are preferred: Chrome for Developers, web.dev, react.dev, GSAP docs, Magic UI source registry, the wouter README and Codrops. Items with no source I could check are kept in Inferences or Gaps.

## Q1. Which techniques produce the "tactile reveal" (veil/cloth, drawer/cabinet, casket lid, tray, spotlight, loupe, turntable, pinned showcase, horizontal reel, shared-element transition), and how is each built?

### Takeaway
Masks give the cheapest, most mobile-safe base for nearly every "reveal". Use CSS `mask-image` / `clip-path` driven by custom properties, Motion values or a GSAP ScrollTrigger timeline. Real cloth physics needs WebGL (Three.js + Cannon.js, or R3F), so keep it to an optional desktop enhancement. Pinned scroll showcases (ScrollTrigger pin + mask/Flip) are the proven "one object at a time" pattern, and Codrops shipped several of these in 2025–2026.

### Cited Findings

**Cursor-following spotlight (radial-gradient mask)**
- Chrome's official "Interactive Content Reveal" guide builds a spotlight from a `mask-image: radial-gradient(circle at var(--mouse-x) var(--mouse-y), black var(--inner-size, 0%), transparent var(--outer-size, 0%))` on a reveal layer. Only `--inner-size` and `--outer-size` are registered with `@property` and transitioned (0.2s). The position variables are not registered, so the light tracks the pointer with no lag. — [Chrome for Developers: Interactive Content Reveal](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)
- The same guide covers performance. It caches the container's bounding rect and refreshes it with a `ResizeObserver` instead of reading layout on every `pointermove`. Each move costs one listener call and two `style.setProperty` writes. — [Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)
- Fallback: without `@property` the spotlight still works but jumps on/off, because browsers cannot interpolate values inside a gradient. Provide `var()` fallbacks, and use the `-webkit-mask-image` prefix where needed. — [Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)
- `pointer-events: none` on the mask layer lets clicks and taps reach controls underneath. — [Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)
- Codrops tutorial on animating CSS masks through custom properties with GSAP: [Dynamic CSS Masks with Custom Properties and GSAP (2021)](https://tympanus.net/codrops/2021/05/04/dynamic-css-masks-with-custom-properties-and-gsap/). Other write-ups: [Frontend Masters: CSS Spotlight Effect](https://frontendmasters.com/blog/css-spotlight-effect/) and [DEV: spotlight with CSS + JS or GSAP](https://dev.to/vanaf1979/create-a-spotlight-effect-with-css-and-javascript-or-gsap-3mp) (typical mask `radial-gradient(circle at var(--mouse-x) var(--mouse-y), transparent 40px, black 150px)`).

**Magnifying loupe**
- Magic UI `Lens` source (registry JSON). It re-renders `children` in an overlay `motion.div`, then masks it with a `radial-gradient(circle …)` built by Motion's `useMotionTemplate` (applied to `maskImage` and `WebkitMaskImage`). It magnifies with `transform: scale(zoomFactor)` and `transformOrigin` at the cursor. The overlay is wrapped in `<AnimatePresence mode="popLayout">` and enters from `{opacity:0, scale:0.58}`. The only dependency is `motion` (imports `motion/react`). — [magicui.design/r/lens.json](https://magicui.design/r/lens.json)
- Lens props: `zoomFactor` (default 1.3), `lensSize` (170 px), `position`, `defaultPosition`, `isStatic`, `duration` (0.1 s), `lensColor`, `ariaLabel`. Install with `pnpm dlx shadcn@latest add @magicui/lens`. — [Magic UI Lens docs](https://magicui.design/docs/components/lens)
- Lens input handling: mouse enter/leave/move; the container has `tabIndex={0}` and Escape hides the lens. **There are no touch handlers** (no `onTouchStart`/`onTouchMove`), so mobile needs its own handling. — [magicui.design/r/lens.json](https://magicui.design/r/lens.json)
- Aceternity UI ships its own `Lens` ("zoom lens for images, videos, or other content"). — [Aceternity components index](https://ui.aceternity.com/components) (`/components/lens`)

**Veil / cloth lifting off**
- Physics cloth: Codrops "How to Create a Physics-based 3D Cloth with Cannon.js and Three.js" (2020). It uses Cannon.js particles and constraints rendered in Three.js, with simplex noise for wind, applied to a WebGL slideshow. — [Codrops](https://tympanus.net/codrops/2020/02/11/how-to-create-a-physics-based-3d-cloth-with-cannon-js-and-three-js/)
- More cloth demos on the Codrops cloth tag (includes a Nov 2024 "Cloth Simulation" by nemutas): [tympanus.net/codrops/demos/?tag=cloth](https://tympanus.net/codrops/demos/?tag=cloth)
- Shader alternative with no physics: Codrops "How to Code a Shader Based Reveal Effect with React Three Fiber & GLSL" (Perlin-noise dissolve reveal). — [Codrops perlin-noise tag](https://tympanus.net/codrops/tag/perlin-noise)
- Ready-made React component: "Cloth Peel Reveal" on 21st.dev, described as a cloth sheet dragged away that crumples as it goes. I did not review its implementation or performance. — [21st.dev Cloth Peel Reveal](https://21st.dev/@kedhareswer/components/cloth-peel-reveal)
- Reference: [PlayCanvas: implementing cloth simulation in WebGL](https://blog.playcanvas.com/implementing-cloth-simulation-in-webgl)

**Drawer / cabinet / box / lid (CSS 3D)**
- Codrops CSS-3D reveal patterns: [3D Grid Effect](https://tympanus.net/codrops/2014/03/27/3d-grid-effect) (an item rotates in 3D, vertically or horizontally, then expands full-screen); [Block Reveal Effects](https://tympanus.net/codrops/2016/12/21/block-reveal-effects/) (a coloured block shrinks to uncover content); [3D Restaurant Menu Concept](https://tympanus.net/codrops/2012/09/25/3d-restaurant-menu-concept/) (folded flyer unfolds with 3D transforms); [Perspective Page View Navigation](https://tympanus.net/codrops/2013/12/18/perspective-page-view-navigation/comment-page-4/) (page pushed back in 3D); [Slide Out Box Menu](https://tympanus.net/codrops/?p=35517); [Multibox Menu](https://tympanus.net/codrops/2018/10/03/multibox-menu); [Animated Books demo](https://tympanus.net/Development/AnimatedBooks/index2.html) (a 3D book cover that opens, a close analogue of a casket lid); [boxes tag](https://tympanus.net/codrops/demos/?tag=boxes). These rely on `transform-style: preserve-3d`, 3D transforms and transitions. — [Codrops search results summary](https://tympanus.net/codrops/2014/03/27/3d-grid-effect)
- Folding DOM technique (folds DOM panels like paper): [github.com/Anemolo/FoldingDOM](https://github.com/Anemolo/FoldingDOM)

**Pinned "one object at a time" showcase**
- Codrops "Pinned image mask reveal on scroll" (gridmorphic, 5 Sep 2025; tags: GSAP, mask, scroll). — [Codrops author page](https://tympanus.net/codrops/hub/author/gridmorphic)
- Codrops "SVG Mask Transitions on Scroll with GSAP and ScrollTrigger" (Hiroki Watanabe, 11 Mar 2026). It covers scroll-driven full-screen image reveals with SVG masks, grid and blind patterns. — [Codrops](https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/)
- Codrops "pinned layout switch" demo. It keeps a section pinned while the layout changes, "by combining GSAP's ScrollTrigger and Flip" (date not confirmed). — [Codrops ?p=72941](https://tympanus.net/codrops/?p=72941)
- Codrops "Building a Layered Zoom Scroll Effect with GSAP ScrollSmoother and ScrollTrigger" (Joffrey Spitzer, 29 Oct 2025) and a cinematic 3D scroll tutorial (Joseph Santamaria, 19 Nov 2025, GSAP + Three.js). — [Codrops Oct 2025](https://tympanus.net/codrops/2025/10/), [Codrops Nov 2025](https://tympanus.net/codrops/2025/11/)
- Older Codrops pattern library for mask reveals: [Full Image Reveal Effect](https://tympanus.net/codrops/2018/06/12/full-image-reveal-effect), [Smooth Panel Scroll Effects (2022)](https://tympanus.net/codrops/2022/10/12/smooth-panel-scroll-effect), [mask tag](https://tympanus.net/codrops/demos/?tag=mask).
- Aceternity `Sticky Scroll Reveal` (container stays fixed while text reveals on scroll), `Container Scroll Animation` (scroll-driven 3D rotation) and `Macbook Scroll`. — [Aceternity components](https://ui.aceternity.com/components)
- GSAP showcase gallery for real-world pinned sites: [gsap.com/showcase](https://www.gsap.com/showcase/)

**Shared element: card to product page**
- GSAP Flip: `Flip.getState(targets)`, then change the DOM (re-parent or toggle a class), then `Flip.from(state, {absolute, nested, scale, …})`. `data-flip-id` matches elements across states, with optional `fade: true` swaps. Use cases include expanding a thumbnail into a full view and moving an element into a different transformed container. Caveats: no 3D transforms (`rotationX/Y`, `z`); positions are viewport-relative, so scrolling mid-flip affects results; in React, pass `targets` explicitly, set `data-flip-id`, and start the flip after render (`useLayoutEffect` / rAF). — [GSAP Flip docs](https://gsap.com/docs/v3/Plugins/Flip/)
- React `<ViewTransition name={…}>` forms a "share" transition when a named boundary unmounts and another with the same name mounts in the same Transition. It only activates for updates inside `startTransition`, `<Suspense>` or `useDeferredValue`. Names must be unique app-wide (e.g. `` `item-${id}` ``). No pair forms if either side is outside the viewport or a Suspense fallback appears in between. — [react.dev ViewTransition](https://react.dev/reference/react/ViewTransition)

**Turntable / rotating object**
- drei `PresentationControls` spins the *contents* rather than the camera and uses spring physics, so it doesn't stop abruptly at limits. — [drei README](https://cdn.jsdelivr.net/gh/pmndrs/drei@master/README.md)
- R3F `frameloop="demand"` renders only when needed ("saves battery and keeps noisy fans in check"). drei's `AdaptiveDpr` lowers DPR during performance drops and `PerformanceMonitor` triggers regression callbacks. — [R3F Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance); [drei README](https://cdn.jsdelivr.net/gh/pmndrs/drei@master/README.md)

**Image comparison / before-after (a "tray slide" analogue)**
- Motion Primitives `Image Comparison`: a draggable slider reveals the second image. Demos include basic, hover, spring and custom-slider variants. Install via shadcn; depends on framer-motion/motion. — [21st.dev Image Comparison](https://21st.dev/@ibelick/components/image-comparison)
- Aceternity `Compare` (slide/drag image comparison). — [Aceternity components](https://ui.aceternity.com/components)

### Inferences
- **Veil lift without WebGL.** Animate a `clip-path: inset()` or `polygon()` (or a `mask-image` linear gradient) on a fabric-photo layer while translating it up and slightly skewing it (`skewY`/`rotateX` with `perspective`). Add a scroll-scrubbed or one-shot GSAP timeline. This gives most of the "lifted silk" look at near-zero cost. Real cloth (Cannon.js/Three.js above) should load lazily on desktop only, behind `matchMedia('(pointer:fine) and (min-width:1024px)')`. This follows from the sources but no single source documents a CSS veil-lift recipe.
- **Drawer / tray.** Use a parent with `perspective: 1200px`, a drawer front, and a body with `transform-style: preserve-3d`. Animate `translateZ`/`translateY` for a pulled-out tray, or `rotateX(-100deg)` with `transform-origin: top` / `bottom` for a hinged lid or cabinet door. These are standard CSS 3D transforms, in the same family as the Codrops demos above. Since GSAP Flip cannot handle 3D transforms (per the Flip docs), keep the 3D lid/drawer animation separate from any Flip to the product page.
- **Casket opening.** A two-layer lid (outer face plus a velvet-lined underside via `backface-visibility: hidden`) rotating on `transform-origin: top center` sells the effect. Pair it with a soft shadow on the base that grows as the lid opens.
- **Horizontal reel.** For 3–4 products, a pinned section whose inner track is translated `x` by ScrollTrigger (`scrub: true`) is the common GSAP pattern. On mobile, a native `overflow-x: auto` + `scroll-snap-type: x mandatory` row is cheaper and more accessible than scroll-jacking. This is general GSAP practice; I did not fetch the `containerAnimation` docs in this session.
- **Turntable without WebGL.** A 24–36 frame image sequence drawn to `<canvas>` (or swapped `<img>`), scrubbed by drag or scroll, is the lightweight alternative to R3F on mobile. The installed `scroll-scrubbed-visual-sequence` skill covers this pattern.
- **Motion `layoutId`** (shared layout between a card and an expanded state on the *same* route) is the simplest in-page "open the box" expansion in Motion. For cross-route continuity, use the View Transitions API (Q3).

### Gaps
- I found no Codrops or Awwwards demo specifically titled "drawer", "cabinet", "casket" or "vitrine". The closest are the 3D-transform demos listed. A search of the Codrops demo index by tag might find more.
- I did not verify the internals or performance of the 21st.dev Cloth Peel Reveal or the nemutas Cloth Simulation demo.
- I fetched no Awwwards-specific luxury examples, because of the tool-call budget.

## Q2. Which UI libraries offer good primitives (specific components)?

### Takeaway
Magic UI (Lens) and Aceternity UI (Card Spotlight, Spotlight, 3D Card, Direction Aware Hover, Lens, Compare, Focus Cards, Expandable Cards, Sticky Scroll Reveal) are both copy-paste shadcn-style React + Tailwind + Motion components that fit this stack directly. Motion Primitives adds Image Comparison, Spotlight, Magnetic and others, but its maintenance status is unclear. GSAP Flip + ScrollTrigger and React `<ViewTransition>` / wouter `aroundNav` cover orchestration. R3F/drei is the only real 3D option.

### Cited Findings
- **Aceternity UI** components relevant to a product reveal ([index](https://ui.aceternity.com/components)):
  - `Spotlight` (draws attention to an element) and `Spotlight New` (left/right beams)
  - `Card Spotlight` (radial gradient follows the cursor)
  - `3D Card Effect` (perspective card that lifts inner elements on hover)
  - `Direction Aware Hover` (responds to the entry direction)
  - `Lens`
  - `Sticky Scroll Reveal`
  - `Container Scroll Animation`
  - `Macbook Scroll`
  - `Compare`
  - `Focus Cards` (hovering one blurs the others)
  - `Expandable Cards` (expand on click)
  - `Canvas Reveal Effect`
  - `Wobble Card`
  - `3D Animated Pin`
  - `Apple Cards Carousel`
  - `Glare Card`
  - `Comet Card` (tilting 3D)
  - `Chromatic Image`
  - `Layout Grid` (items animate open on click)
- **Magic UI** `Lens`: built with Motion (`motion/react`), shadcn registry install. See Q1 for its internals. The library has 150+ components. — [Magic UI Lens](https://magicui.design/docs/components/lens); [registry source](https://magicui.design/r/lens.json); [bestofjs](https://bestofjs.org/projects/magic-ui)
- **Motion Primitives** (by ibelick, framer-motion + Tailwind, about 34 components): `Image Comparison` (draggable slider reveal), plus `Spotlight` and `Magnetic` in the catalogue. One blog post questions whether the project is still maintained. — [21st.dev Motion Primitives](https://21st.dev/@ibelick/library/motion-primitives); [21st.dev alternatives post](https://21st.dev/blog/motion-primitives-alternatives). motion-primitives.com returned HTTP 403, so I could not confirm exact Spotlight/Magnetic props.
- **GSAP Flip** for card-to-detail / container re-parenting, and `Flip.batch()` for multiple flips. — [GSAP Flip docs](https://gsap.com/docs/v3/Plugins/Flip/)
- **GSAP licensing.** The GSAP site footer reads "©2026 GSAP – A Webflow Product". The Flip doc page itself says nothing about licensing. — [GSAP Flip docs](https://gsap.com/docs/v3/Plugins/Flip/)
- **drei** `PresentationControls`, `AdaptiveDpr` and `PerformanceMonitor`; R3F `frameloop="demand"`. — [drei README](https://cdn.jsdelivr.net/gh/pmndrs/drei@master/README.md); [R3F perf](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- **Mantine Mask** offers a cursor-following spotlight mask (Mantine, not Tailwind). — [Mantine Mask](https://gfazioli.github.io/mantine-mask)

### Inferences
- Stack fit: Aceternity, Magic UI and Motion Primitives all assume Tailwind + Motion, so they drop into React 19 + Tailwind 4 with minor class tweaks. The user's memory note prefers library components with "one standout per page". A good pairing is one standout (for example a pinned ScrollTrigger mask reveal *or* a Lens/Card Spotlight), with the rest kept restrained.
- Vaul (drawer) and Radix Dialog are UI-chrome primitives, not product-reveal effects. Vaul could serve a mobile "tray slides up with product details" bottom sheet, and Radix Dialog suits an accessible quick-view.
- Avoid running Lenis smoothing *and* Motion's `useScroll` *and* ScrollTrigger on the same element. Pick one driver per section.

### Gaps
- I couldn't fetch the exact props or implementation of Motion Primitives Spotlight/Magnetic (403).
- Not verified: whether Aceternity Card Spotlight / Direction Aware Hover include touch or keyboard handling. They are likely hover-only, like Magic UI Lens.
- I did not check the current GSAP licence terms (whether all plugins are free since the Webflow acquisition) on the pricing or licence page.

## Q3. What is the View Transitions API's support status in 2026, and how do you use it with wouter?

### Takeaway
Same-document view transitions have been **Baseline Newly available since October 2025** (Chrome/Edge 111, Safari 18, Firefox 144). wouter v3.9+ supports them through an `aroundNav` handler on `<Router>` that wraps `navigate` in `document.startViewTransition(() => flushSync(...))`. React's own `<ViewTransition>` component is an alternative but is newer (19.3 line); check it before adopting.

### Cited Findings
- Same-document view transitions: Chrome/Edge 111, Firefox 144, Safari 18, Baseline Newly available (web.dev post dated 16 Oct 2025). Firefox's first implementation excludes view-transition *types*. — [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available?hl=en); [Chrome: What's new in view transitions (2025)](https://developer.chrome.com/blog/view-transitions-in-2025)
- `view-transition-name: match-element` (auto-naming): Chrome 137, Firefox 144, Safari 18.4. `view-transition-class` is included in Firefox 144. Nested view-transition groups: Chrome 140 only. Scoped transitions (`element.startViewTransition()`): Chrome 147 only. `document.activeViewTransition`: Chrome 142, Firefox 147, Safari 26.2. — [Chrome 2025 update](https://developer.chrome.com/blog/view-transitions-in-2025)
- One web.dev roundup lists Chrome 125 for the feature; Chrome's own docs say 111. — [Chrome docs](https://developer.chrome.com/docs/web-platform/view-transitions) vs [web.dev Oct 2025 roundup](https://web.dev/blog/web-platform-10-2025?hl=en). Chrome's own docs are treated as authoritative here.
- Cross-document (MPA) view transitions shipped in Chrome in 2024 and Safari has added support (versions not listed on the page). This is not needed for a wouter SPA. — [Chrome 2025 update](https://developer.chrome.com/blog/view-transitions-in-2025)
- **wouter**: v3.9.0 added View Transitions support. The README says it "works seamlessly with the View Transitions API, but you'll need to manually activate it" because "view transitions require synchronous DOM rendering and must be wrapped in `flushSync` from `react-dom`". The pattern is `const aroundNav: AroundNavHandler = (navigate, to, options) => { if (!document.startViewTransition) return navigate(to, options); document.startViewTransition(() => { flushSync(() => navigate(to, options)); }); }` and then `<Router aroundNav={aroundNav}>`. Selective use: pass a `transition` prop to `<Link>` / `navigate` and check `options?.transition` inside the handler. — [wouter README (3.10.0)](https://cdn.jsdelivr.net/npm/wouter@3.10.0/README.md); [wouter v3.9.0 release](https://newreleases.io/project/github/molefrog/wouter/release/v3.9.0)
- **React `<ViewTransition>`**: React calls `startViewTransition` itself ("you should never do that yourself"). It activates only for updates in `startTransition`, `<Suspense>` or `useDeferredValue`. Named boundaries give shared-element transitions. React skips animations from `popstate` (back button) unless the router uses the Navigation API. React "doesn't automatically disable animations" for `prefers-reduced-motion`. The docs' examples pin `19.3.0` / 19.3 canary builds. — [react.dev ViewTransition](https://react.dev/reference/react/ViewTransition)

### Inferences
- **Card to product-page recipe with wouter.** Give the homepage product image `style={{viewTransitionName: \`product-${id}\`}}` and the product-page hero the same name. Navigate with `<Link href=… transition>` so only product links morph. Style `::view-transition-group(product-*)` (or use `view-transition-class: product` for one rule across all products, Chrome and Firefox 144, not yet in the Safari data I found) with a luxurious ease of about 500–700 ms. Remove names after use to avoid duplicates.
- Lenis + view transitions: the snapshot happens at navigation, so call `lenis.scrollTo(0, {immediate:true})` inside the `flushSync` callback (or after it) so the new page starts at the top without a smoothed scroll fighting the transition. This is untested.
- Browsers without support fall back to the plain `navigate` in `aroundNav`, which is progressive enhancement at no cost.

### Gaps
- I did not confirm whether wouter's `aroundNav` interacts correctly with React 19's concurrent rendering when the target route is lazy-loaded with Suspense. The `flushSync` call may show a fallback mid-transition.
- I found no exact Safari version for `view-transition-class` or cross-document transitions.

## Q4. What accessibility patterns apply (keyboard, reduced motion), and what are the mobile touch equivalents of hover reveals?

### Takeaway
Treat every reveal as **decoration over content that is already accessible**. The product name, image, price and link must be in the DOM, readable and keyboard-reachable whether or not the animation runs. Respect `prefers-reduced-motion` at three layers: Motion's `MotionConfig reducedMotion="user"`, `gsap.matchMedia()`, and Lenis's built-in check. Map hover to tap, focus or scroll for touch, since several library components (e.g. Magic UI Lens) ship with no touch handlers.

### Cited Findings
- Chrome guide: underlying content "must remain visible, readable, and reachable by keyboard by default". The spotlight is a non-essential enhancement for pointer users and must never gate content. Disable transitions under `@media (prefers-reduced-motion: reduce)`. Must work at 200% zoom, and reflow at 400% (1280×1024 start) with no two-dimensional scrolling. No flashing more than three times per second. — [Chrome: Interactive Content Reveal](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)
- That Chrome guide gives **no** touch / `hover: none` / `pointer: coarse` guidance. — [same](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)
- Motion: `<MotionConfig reducedMotion="user">` disables transform and layout animations site-wide but preserves opacity and colour. `useReducedMotion()` returns a boolean for bespoke logic. Recommendations: replace large transforms with opacity, disable parallax (pass a static value instead of a scroll-linked MotionValue), and disable autoplay video. — [Motion accessibility docs](https://motion.dev/docs/react-accessibility)
- GSAP: `gsap.matchMedia()` (GSAP ≥ 3.11) runs setup per media condition, e.g. `(prefers-reduced-motion: no-preference)`, and auto-reverts the setup when the preference changes. `gsap.matchMediaRefresh()` re-runs it. — [gsap.matchMedia docs](https://gsap.com/docs/v3/GSAP/gsap.matchMedia/); [OpenReplay: accessible GSAP animations](https://blog.openreplay.com/accessible-animations-gsap/)
- Lenis automatically honours `prefers-reduced-motion` by forcing `lerp` to 1 (no smoothing). Sync with ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`, drive `lenis.raf` from `gsap.ticker`, and disable GSAP lag smoothing. — [Lenis docs (Algolia DocSearch index)](https://docsearch.algolia.com/mcp/docs/repo/darkroomengineering/lenis); [GSAP + ScrollTrigger + Lenis guide](https://rahhuul.github.io/blog/gsap-scrolltrigger-lenis-nextjs-scroll-animations/)
- React `<ViewTransition>` does not disable animations for reduced motion automatically, so you must check it yourself. — [react.dev](https://react.dev/reference/react/ViewTransition)
- Magic UI Lens is keyboard-focusable (`tabIndex=0`, Escape closes) but has no touch handlers. — [lens.json](https://magicui.design/r/lens.json)
- WebKit article on responsive design for motion (reduced-motion design patterns). — [webkit.org/?p=7551](https://webkit.org/?p=7551)

### Inferences
- **Keyboard.** Make each reveal trigger a real `<button aria-expanded aria-controls>` (drawer, lid, veil) or a `<a>` to the product page. Mirror hover effects with `:focus-visible` / `onFocus`; for example, centre the spotlight on the focused card (`--mouse-x: 50%`) when focus arrives without a pointer. Reveals that end in hidden content should set `inert` / `hidden` on the closed state so tab order stays clean.
- **Reduced motion.** Swap the 3D lid/drawer for a cross-fade (opacity only, which Motion keeps under `reducedMotion="user"`). Turn pinned scroll-jacking into a normal stacked list. Show the spotlight fully open, or not at all. Keep the view-transition but shorten it to a fade by wrapping `::view-transition-group(*)` rules in `@media (prefers-reduced-motion: reduce) { animation-duration: 0s or a short fade }`.
- **Touch.** Use `@media (hover: none) and (pointer: coarse)` to (a) auto-animate the spotlight on scroll into view (IntersectionObserver or CSS `animation-timeline: view()`, now Baseline per Q5), (b) open the lid or drawer on tap instead of hover, and (c) give the loupe a press-and-hold drag (`onPointerDown` + `setPointerCapture`) or replace it with a pinch-zoom lightbox. Avoid hover-only states such as Direction Aware Hover and 3D Card tilt on phones. A device-orientation tilt needs an iOS permission prompt, so tap is simpler.
- Use `touch-action: pan-y` on horizontal drag areas (image comparison, turntable) so vertical page scroll still works.

### Gaps
- I found no authoritative source on touch equivalents of hover reveals for luxury retail specifically. The touch guidance above is inferred.

## Q5. What are the performance concerns, especially with WebGL on mobile?

### Takeaway
CSS masks, clip-path and transforms driven by custom properties or GSAP/Motion are cheap and work on every 2026 browser. Native CSS scroll-driven animations became cross-browser Baseline in **October 2026** (Firefox 159), so simple scroll reveals can run off the main thread with no JS. WebGL (cloth, R3F turntable) should be lazy-loaded, rendered on demand, and DPR-limited. Skip it on mobile.

### Cited Findings
- CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`): Chrome/Edge 115 (Jul 2023), Safari 26 (Sep 2025), and Firefox 159 (27 Oct 2026, enabled by default), after which MDN moved them to Baseline Newly available. — [InfoQ, Dec 2026](https://infoq.com/news/2026/12/firefox-159-scroll-animations); [WebKit guide to scroll-driven animations](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/). Older trackers still showed Firefox unsupported: [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/scroll-driven-animations). The InfoQ report is the most recent source but is a secondary one.
- Spotlight cost: register only the animated size stops with `@property`, cache the rect with a ResizeObserver, and write two custom properties per pointer move. — [Chrome guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal)
- GSAP Flip: the `scale: true` option uses scale transforms instead of width/height ("often faster"). Set transforms through GSAP rather than CSS, because GSAP caches transform data. — [GSAP Flip](https://gsap.com/docs/v3/Plugins/Flip/)
- R3F: `frameloop="demand"` renders only on change. drei `AdaptiveDpr` and `PerformanceMonitor` scale quality down under load. — [R3F performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance); [drei README](https://cdn.jsdelivr.net/gh/pmndrs/drei@master/README.md)
- The Codrops cloth demo needs both Three.js and Cannon.js (a physics engine) and assumes prior knowledge of both. — [Codrops cloth tutorial](https://tympanus.net/codrops/2020/02/11/how-to-create-a-physics-based-3d-cloth-with-cannon-js-and-three-js/)
- Scoped view transitions (`element.startViewTransition`), which avoid blocking pointer events page-wide, exist only in Chrome 147, so they can't yet be relied on. — [Chrome 2025 update](https://developer.chrome.com/blog/view-transitions-in-2025)

### Inferences
- Budget: with 3–4 products, a CSS/GSAP-only homepage reveal adds only a few KB beyond the already-installed GSAP and Motion. Three.js + R3F + drei typically adds hundreds of KB, so `React.lazy` it behind an intersection observer and a desktop media query if it's used at all.
- Animate only `transform`, `opacity`, `clip-path` and `mask-*`/custom properties. Avoid animating `filter: blur()` on large images on mobile, and avoid `box-shadow` changes during scroll. Use `will-change: transform` only while animating.
- Large `mask-image` areas on full-screen 4K product photography can be costly on low-end Android. Serve AVIF/WebP at `srcset` sizes matched to the pinned stage.
- Lenis + ScrollTrigger: use the single `gsap.ticker` loop described in Q4 so there's one rAF, and call `ScrollTrigger.refresh()` after fonts and images load to avoid pin jumps.

### Gaps
- I found no published benchmarks comparing CSS mask reveals with WebGL cloth on mobile devices.
- The Firefox 159 scroll-driven-animations date comes from one secondary source (InfoQ). I did not confirm it against Mozilla release notes or MDN directly.
