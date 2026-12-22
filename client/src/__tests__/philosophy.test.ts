import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { describe, expect, it, vi } from "vitest";
import Founder from "../pages/Founder";
import Philosophy from "../pages/Philosophy";

const media = vi.hoisted(() => ({ reduced: false }));
vi.mock("../hooks/useMediaQuery", () => ({
  useMediaQuery: () => media.reduced,
}));

const render = (path: "/philosophy" | "/founder") =>
  renderToStaticMarkup(
    createElement(
      Router,
      { ssrPath: path },
      createElement(path === "/philosophy" ? Philosophy : Founder)
    )
  );

describe("Philosophy and Founder", () => {
  it("keeps the brand philosophy and collection links on a separate page from the founder’s story", () => {
    const html = render("/philosophy");
    expect(html).toContain('id="philosophy-title"');
    const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
    expect(text).toContain("Diamonds are made in the rough.");
    expect(html).toContain('href="/collection/barrel"');
    expect(html).toContain('href="/collection/masquerade"');
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="/founder"');
    // Each jewel is a real photograph of both sides.
    for (const side of ["bracelet-front", "bracelet-back", "mirror-flowers", "mirror-glass"])
      expect(html).toContain(`/philosophy/turn/${side}.webp`);
    expect(html).toContain("The Cleveland Museum of Art");
    expect(html).toContain('href="/hayrat"');
    expect(html).not.toContain("/philosophy/identity-passage.mp4");
    expect(html).not.toContain("/philosophy/eisa-evening-portrait-v3.webp");
    expect(html).not.toMatch(/add to bag|acquire|checkout|AED|—/);
  });
  it("starts the real identity passage silent, loops it and exposes an explicit listen action", () => {
    const html = render("/founder");
    expect(html).toContain('id="founder-title"');
    expect(html).toContain('href="/philosophy"');
    expect(html).toContain("/philosophy/eisa-evening-portrait-v3.webp");
    expect(html.match(/<video\b/g)).toHaveLength(1);
    expect(html).toContain('src="/philosophy/identity-passage.mp4"');
    expect(html).toMatch(/<video[^>]*muted=""[^>]*loop=""[^>]*playsInline=""/);
    expect(html).toContain('aria-label="Listen to the film"');
    expect(html.match(/<video\b[^>]*>/)?.[0]).not.toMatch(
      /\s(?:controls|autoplay)(?:=|\s)/i
    );
  });
  it("substitutes the identity still under reduced motion", () => {
    media.reduced = true;
    try {
      const founder = render("/founder");
      expect(founder).not.toContain("<video");
      expect(founder).not.toContain('aria-label="Listen to the film"');
      expect(founder).toContain("/philosophy/identity-film-poster.jpg");
      expect(founder).toContain("Show film controls");

    } finally {
      media.reduced = false;
    }
  });
});
