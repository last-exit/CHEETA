import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { describe, expect, it, vi } from "vitest";
import Home from "../pages/Home";

const media = vi.hoisted(() => ({ reduced: false, desktop: true }));
vi.mock("../hooks/useMediaQuery", () => ({
  useMediaQuery: (query: string) => {
    if (query.includes("no-preference")) return media.desktop && !media.reduced;
    if (query.includes("prefers-reduced-motion")) return media.reduced;
    if (query.includes("max-width")) return !media.desktop;
    return media.desktop;
  },
}));

const render = () =>
  renderToStaticMarkup(
    createElement(Router, { ssrPath: "/" }, createElement(Home))
  );

describe("The homepage album", () => {
  it("keeps the one Icon Livin' film first, then leads through the house", () => {
    const markup = render();
    expect(markup.match(/<video\b/g)).toHaveLength(1);
    expect(markup.match(/<h1\b/g)).toHaveLength(1);
    const order = ['class="home-opening"', "Kept by emperors.", "The Gun Collection", "The Masquerade", "The Treasury", "house-footer"];
    const places = order.map(text => markup.indexOf(text));
    expect(places).not.toContain(-1);
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });
  it("links to every room and to the pieces it shows", () => {
    const markup = render();
    for (const href of ["/founder", "/collection/barrel", "/collection/masquerade", "/retail", "/product/atrium", "/product/savanah", "/product/zumurrud"])
      expect(markup).toContain(`href="${href}"`);
    expect(markup).toContain('href="#collections"');
    expect(markup).toContain('id="collections"');
  });
  it("stands between the painted borders and shows the real painting", () => {
    const markup = render();
    expect(markup.match(/class="album-frame"/g)).toHaveLength(1);
    expect(markup).toContain("/home/paintings/hunt.webp");
  });
  it("shows the whole painting on its own until the running animals have arrived", () => {
    const markup = render();
    expect(markup.match(/data-runner="/g)).toHaveLength(3);
    expect(markup).not.toContain("/home/hunt/");
    expect(markup).not.toContain("data-live");
    for (const piece of ["buck", "cheetah-a", "cheetah-b", "ground-buck", "ground-cheetah-a", "ground-cheetah-b", "leaves"])
      expect(existsSync(`client/public/home/hunt/${piece}.webp`)).toBe(true);
  });
  it("has no fitting controls, prices or purchase actions", () => {
    expect(render()).not.toMatch(/acquire|add to bag|15,000|unequip|Edition selection|Choose a character/i);
  });
  it("keeps the whole story and every link with reduced motion and on phones", () => {
    const links = (markup: string) => markup.match(/href="[^"]+"/g);
    const full = render();
    for (const change of [{ reduced: true }, { desktop: false }]) {
      Object.assign(media, change);
      try {
        const markup = render();
        expect(links(markup)).toEqual(links(full));
        expect(markup).toContain("The Mughal emperors hunted with trained cheetahs.");
        for (const title of ["Kept by emperors.", "The Gun Collection", "The Masquerade", "The Treasury"]) expect(markup).toContain(title);
      } finally {
        Object.assign(media, { reduced: false, desktop: true });
      }
    }
  });
});
