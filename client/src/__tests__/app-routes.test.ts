import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { APP_ROUTES, isAppRoute } from "../../../shared/appRoutes";

const root = resolve(__dirname, "../../..");

describe("app routes", () => {
  it("match the routes the app declares", () => {
    const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
    const declared = [...app.matchAll(/<Route path="([^"]+)"/g)].map(m => m[1]);
    expect([...APP_ROUTES].sort()).toEqual([...declared].sort());
  });

  it("match the Vercel rewrites, so unknown addresses fall through to a 404", () => {
    const vercel = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8"));
    const sources = vercel.rewrites.map((r: { source: string }) => r.source);
    expect([...sources].sort()).toEqual([...APP_ROUTES].sort());
  });

  it("tell pages from missing addresses", () => {
    expect(isAppRoute("/")).toBe(true);
    expect(isAppRoute("/collection/barrel")).toBe(true);
    expect(isAppRoute("/product/zumurrud/")).toBe(true);
    expect(isAppRoute("/no-such-page")).toBe(false);
    expect(isAppRoute("/collection/barrel/extra")).toBe(false);
  });
});
