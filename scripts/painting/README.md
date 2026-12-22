# The painted valley

`client/public/world/valley.webp`, behind the end of the Gun album, is painted by this code. (The homepage's walk through the same garden was removed: it uses real paintings now.) `garden.glsl`
builds and lights the garden in 3D; `paint.glsl` turns it into brushwork that
follows the shapes; `path.py` writes the camera's walk. The marble cheetah, the
hunt animals, the flowers, the wall borders and the rug are the site's own
pictures placed inside the scene.

```bash
python3 path.py
node render.mjs ../../client/public/world 3000 1000 valley.json 7 .7
```
