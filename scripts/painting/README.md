# The painted garden

Every picture in `client/public/world/` is painted by this code. `garden.glsl`
builds and lights the garden in 3D; `paint.glsl` turns it into brushwork that
follows the shapes; `path.py` writes the camera's walk. The marble cheetah, the
hunt animals, the flowers, the wall borders and the rug are the site's own
pictures placed inside the scene.

```bash
python3 path.py
node render.mjs ../../client/public/world/1440 1440 810 wide.json 5.5 .58
node render.mjs ../../client/public/world/640 640 1136 tall.json 4.5 .5
node render.mjs ../../client/public/world 2000 1250 hall.json 7 .8
node render.mjs ../../client/public/world 900 1500 hall-tall.json 5 .75
node render.mjs ../../client/public/world 2400 640 meadow.json 6 .78
node render.mjs ../../client/public/world 900 620 meadow-tall.json 5 .75
node render.mjs ../../client/public/world 3000 1000 valley.json 7 .7
```
