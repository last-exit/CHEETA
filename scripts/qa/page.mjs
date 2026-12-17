#!/usr/bin/env node
// A whole page as a visitor scrolls it (motion on): a frame every half screen
// at 1440x900 and 390x844, and a video of one slow scroll from top to bottom.
//
// Usage: node scripts/qa/page.mjs <baseUrl> <route> <outDir>
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch {
    return createRequire(path.join(homedir(), ".cache/jury/package.json"))("playwright");
  }
}
const [base, route, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const { chromium } = await loadPlaywright();
const browser = await chromium.launch();
for (const size of [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844 },
]) {
  const videoDir = path.join(outDir, `.video-${size.name}`);
  const context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    isMobile: size.width < 768,
    hasTouch: size.width < 768,
    recordVideo: { dir: videoDir, size: { width: size.width, height: size.height } },
  });
  await context.addInitScript(() => localStorage.setItem("cheeta_private_viewing_access", "authorized"));
  const page = await context.newPage();
  await page.goto(base + route, { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(3000);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  // The video: an even scroll, about a screen every 1.2 seconds.
  for (let y = 0; y <= height; y += size.height / 20) {
    await page.evaluate(y => window.scrollTo({ top: y, behavior: "instant" }), y);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(800);
  // The frames.
  const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  let i = 0;
  for (let y = 0; y <= total + 1; y += size.height / 2) {
    await page.evaluate(y => window.scrollTo({ top: y, behavior: "instant" }), Math.min(y, total));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(outDir, `${size.name}-${String(i++).padStart(3, "0")}.png`) });
  }
  console.log(size.name, "frames", i, "page height", height);
  await context.close();
  const [recorded] = readdirSync(videoDir);
  if (recorded) renameSync(path.join(videoDir, recorded), path.join(outDir, `page-${size.name}.webm`));
  rmSync(videoDir, { recursive: true, force: true });
}
await browser.close();
