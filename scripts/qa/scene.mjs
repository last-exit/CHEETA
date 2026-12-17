#!/usr/bin/env node
// Frames and a slow-scroll video of one scene, as a visitor sees it (motion on).
//
// Usage: node scripts/qa/scene.mjs <baseUrl> <route> <sceneSelector> <outDir>
//   e.g. node scripts/qa/scene.mjs http://127.0.0.1:4500 /lab/gun/scene-1 .gun-film qa/gun/scene-1
//
// Frames: 0/25/50/75/100% of the scene's scroll (from its top at the top of the
// screen to its bottom at the top of the screen) at 1440x900 and 390x844.
// Video: one slow scroll through the scene at each size (WebM).

import { createRequire } from "node:module";
import { mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";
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

const [base, route, selector, outDir] = process.argv.slice(2);
if (!base || !route || !selector || !outDir) {
  console.error("usage: node scripts/qa/scene.mjs <baseUrl> <route> <sceneSelector> <outDir>");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const SIZES = [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844 },
];

const { chromium } = await loadPlaywright();
const browser = await chromium.launch();

for (const size of SIZES) {
  const videoDir = path.join(outDir, `.video-${size.name}`);
  const context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: 1,
    isMobile: size.width < 768,
    hasTouch: size.width < 768,
    recordVideo: { dir: videoDir, size: { width: size.width, height: size.height } },
  });
  await context.addInitScript(() =>
    localStorage.setItem("cheeta_private_viewing_access", "authorized")
  );
  const page = await context.newPage();
  await page.goto(base + route, { waitUntil: "load", timeout: 60000 });
  await page.waitForSelector(selector, { timeout: 30000 });
  await page.waitForTimeout(2500);

  const span = await page.evaluate(sel => {
    const el = document.querySelector(sel);
    const top = el.getBoundingClientRect().top + window.scrollY;
    // A pinned scene scrubs while its sticky stage holds the screen.
    const distance = el.dataset.scroll === "pin" ? el.offsetHeight - innerHeight : el.offsetHeight;
    return { top, distance };
  }, selector);

  // The video: a slow, even scroll through the scene, then a pause.
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const y = span.top + (span.distance * i) / steps;
    await page.evaluate(y => window.scrollTo({ top: y, behavior: "instant" }), y);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(600);

  // The frames.
  for (const pct of [0, 25, 50, 75, 100]) {
    const y = span.top + (span.distance * pct) / 100;
    await page.evaluate(y => window.scrollTo({ top: y, behavior: "instant" }), y);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(outDir, `${size.name}-${String(pct).padStart(3, "0")}.png`) });
    console.log("frame", size.name, pct);
  }

  await context.close();
  const [recorded] = readdirSync(videoDir);
  if (recorded) renameSync(path.join(videoDir, recorded), path.join(outDir, `scroll-${size.name}.webm`));
  rmSync(videoDir, { recursive: true, force: true });
}
await browser.close();
console.log("done", outDir);
