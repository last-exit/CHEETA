import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { APP_ROUTES, PRERENDERED, isAppRoute } from "../../../shared/appRoutes";

const root = resolve(__dirname, "../../..");

describe("app routes", () => {
  it("match the routes the app declares", () => {
    const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
    const declared = [...app.matchAll(/<Route path="([^"]+)"/g)].map(m => m[1]);
    expect([...APP_ROUTES].sort()).toEqual([...declared].sort());
  });

  it("match the Vercel rewrites, so unknown addresses fall through to a 404", () => {
    const vercel = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8"));
    const rewrites: Array<{ source: string; destination: string }> = vercel.rewrites;
    const app = rewrites.filter(r => r.destination === "/index.html").map(r => r.source);
    expect([...app].sort()).toEqual([...APP_ROUTES].sort());
    // A page rendered ahead of time is sent as its own file, ahead of the
    // pattern that would otherwise catch it.
    for (const page of PRERENDERED) {
      const at = rewrites.findIndex(r => r.source === page);
      expect(rewrites[at]?.destination).toBe(`${page}.html`);
      const pattern = rewrites.findIndex(r => r.destination === "/index.html" && isAppRoute(page) && new RegExp(`^${r.source.replace(/:[^/]+/g, "[^/]+")}$`).test(page));
      expect(at).toBeLessThan(pattern);
    }
    expect(rewrites).toHaveLength(APP_ROUTES.length + PRERENDERED.length);
  });

  it("tell pages from missing addresses", () => {
    expect(isAppRoute("/")).toBe(true);
    expect(isAppRoute("/collection/barrel")).toBe(true);
    expect(isAppRoute("/product/zumurrud/")).toBe(true);
    expect(isAppRoute("/no-such-page")).toBe(false);
    expect(isAppRoute("/collection/barrel/extra")).toBe(false);
  });
});
