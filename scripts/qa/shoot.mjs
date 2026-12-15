#!/usr/bin/env node
// Full-page screenshots of every route at 1440x900 and 390x844, for the
// before/after check that DESIGN.md asks of every UI change.
//
// Usage: node scripts/qa/shoot.mjs <baseUrl> <outDir> [route ...]
//   e.g. node scripts/qa/shoot.mjs http://127.0.0.1:4500 qa/2026-12-16/phase-1/before
//
// Shots run with reduced motion so the same page gives the same pixels twice
// (films show their stills, reveals are already in place). Playwright is taken
// from the project if installed, else from ~/.cache/jury.

import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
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

export const ROUTES = [
  "/",
  "/retail",
  "/product/savanah",
  "/collection/barrel",
  "/collection/masquerade",
  "/philosophy",
  "/founder",
  "/hayrat",
  "/contact",
  "/cart",
  "/shipping",
  "/privacy",
  "/no-such-page",
];

export const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844 },
];

export const slug = route =>
  route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "-");

const [base, outDir, ...only] = process.argv.slice(2);
if (!base || !outDir) {
  console.error("usage: node scripts/qa/shoot.mjs <baseUrl> <outDir> [route ...]");
  process.exit(1);
}
const routes = only.length ? only : ROUTES;
mkdirSync(outDir, { recursive: true });

const { chromium } = await loadPlaywright();
const browser = await chromium.launch();
for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
    isMobile: vp.width < 768,
    hasTouch: vp.width < 768,
  });
  await context.addInitScript(() => {
    localStorage.setItem("cheeta_private_viewing_access", "authorized");
  });
  for (const route of routes) {
    const page = await context.newPage();
    await page.goto(base + route, { waitUntil: "networkidle", timeout: 60000 });
    // Walk the page once so lazy images load, then return to the top.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += vp.height * 0.8) {
      await page.evaluate(top => window.scrollTo(0, top), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForLoadState("networkidle").catch(() => {});
    await page.waitForTimeout(800);
    const file = path.join(outDir, `${slug(route)}-${vp.name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log("shot", file);
    await page.close();
  }
  await context.close();
}
await browser.close();
