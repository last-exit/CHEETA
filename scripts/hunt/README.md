Makes `client/public/home/hunt/`: the two cheetahs, the buck, the ground beneath them and the trees
they run behind, all lifted from `client/public/home/paintings/hunt.webp` (The Met, 2019.445.2, CC0).

1. Save the painting's raw RGBA pixels (2185 x 1420) here as `home.rgba`.
2. `node cut.mjs`, `node leaf.mjs`, then `node fill.mjs ca`, `node fill.mjs cb`, `node fill.mjs bk`.
3. `cwebp -q 93 -alpha_q 100` each `*-cut.png`, `*-ground.png` and `leaf.png` to its name in the folder above.
