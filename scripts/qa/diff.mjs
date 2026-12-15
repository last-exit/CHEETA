#!/usr/bin/env node
// Compares two folders of screenshots from shoot.mjs, pixel by pixel, in the
// browser (no image libraries needed). For each pair it reports the share of
// pixels that changed visibly and writes a diff image: changed pixels in red
// over a faded copy of the "after" shot.
//
// Usage: node scripts/qa/diff.mjs <beforeDir> <afterDir> <diffDir>

import { createRequire } from "node:module";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch {
    const require = createRequire(path.join(homedir(), ".cache/jury/package.json"));
    return require("playwright");
  }
}

const [beforeDir, afterDir, diffDir] = process.argv.slice(2);
if (!beforeDir || !afterDir || !diffDir) {
  console.error("usage: node scripts/qa/diff.mjs <beforeDir> <afterDir> <diffDir>");
  process.exit(1);
}
mkdirSync(diffDir, { recursive: true });

const { chromium } = await loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent("<canvas></canvas>");

const results = [];
for (const file of readdirSync(beforeDir).filter(f => f.endsWith(".png")).sort()) {
  const a = readFileSync(path.join(beforeDir, file)).toString("base64");
  let b;
  try {
    b = readFileSync(path.join(afterDir, file)).toString("base64");
  } catch {
    results.push({ file, missing: true });
    continue;
  }
  const r = await page.evaluate(
    async ({ a, b }) => {
      const load = src =>
        new Promise(res => {
          const img = new Image();
          img.onload = () => res(img);
          img.src = "data:image/png;base64," + src;
        });
      const [ia, ib] = await Promise.all([load(a), load(b)]);
      const w = Math.max(ia.width, ib.width);
      const h = Math.max(ia.height, ib.height);
      const ctx = c => c.getContext("2d", { willReadFrequently: true });
      const ca = new OffscreenCanvas(w, h), cb = new OffscreenCanvas(w, h);
      ctx(ca).drawImage(ia, 0, 0);
      ctx(cb).drawImage(ib, 0, 0);
      const da = ctx(ca).getImageData(0, 0, w, h).data;
      const db = ctx(cb).getImageData(0, 0, w, h).data;
      const out = new ImageData(w, h);
      let changed = 0;
      let firstY = -1, lastY = -1;
      for (let i = 0; i < da.length; i += 4) {
        const d = Math.max(
          Math.abs(da[i] - db[i]),
          Math.abs(da[i + 1] - db[i + 1]),
          Math.abs(da[i + 2] - db[i + 2])
        );
        if (d > 24) {
          changed++;
          const y = Math.floor(i / 4 / w);
          if (firstY < 0) firstY = y;
          lastY = y;
          out.data.set([230, 20, 40, 255], i);
        } else {
          const g = (db[i] + db[i + 1] + db[i + 2]) / 3;
          out.data.set([g, g, g, 60], i);
        }
      }
      const co = new OffscreenCanvas(w, h);
      ctx(co).putImageData(out, 0, 0);
      const blob = await co.convertToBlob({ type: "image/png" });
      const buf = new Uint8Array(await blob.arrayBuffer());
      let bin = "";
      for (let i = 0; i < buf.length; i += 0x8000)
        bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
      return {
        before: [ia.width, ia.height],
        after: [ib.width, ib.height],
        changedPct: +((100 * changed) / (w * h)).toFixed(2),
        changedRows: firstY < 0 ? null : [firstY, lastY],
        png: btoa(bin),
      };
    },
    { a, b }
  );
  writeFileSync(path.join(diffDir, file), Buffer.from(r.png, "base64"));
  delete r.png;
  results.push({ file, ...r });
}
await browser.close();
writeFileSync(path.join(diffDir, "summary.json"), JSON.stringify(results, null, 2));
for (const r of results)
  console.log(
    r.missing
      ? `${r.file}: missing after`
      : `${r.file.padEnd(30)} ${String(r.changedPct).padStart(6)}% changed` +
          (r.before[1] !== r.after[1] ? `  height ${r.before[1]} -> ${r.after[1]}` : "")
  );
