import { GUN_JOURNEY } from "../lib/gunJourney";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { describe, expect, it, vi } from "vitest";
import CollectionDetail from "../pages/CollectionDetail";

const media = vi.hoisted(() => ({ reduced: false }));
vi.mock("../hooks/useMediaQuery", () => ({
  useMediaQuery: (query: string) =>
    query.includes("prefers-reduced-motion") && media.reduced,
}));
vi.mock("wouter", async importOriginal => ({
  ...(await importOriginal<typeof import("wouter")>()),
  useParams: () => ({ id: "barrel" }),
}));

const campaign = () =>
  renderToStaticMarkup(
    createElement(
      Router,
      { ssrPath: "/collection/barrel" },
      createElement(CollectionDetail)
    )
  );

describe("Gun campaign", () => {
  it("walks the six rooms: the hunt, Maharajah worn, the frame, the lineage, the case, the invitation", () => {
    const markup = campaign();
    expect(markup).not.toContain('class="collection-film"');
    const film = markup.indexOf('id="gun-collection"');
    const worn = markup.indexOf('class="gun-worn"');
    const barrels = markup.indexOf('class="gun-lenses"');
    const lineage = markup.indexOf('class="lin"');
    const theCase = markup.indexOf('id="collectors-case"');
    const invitation = markup.indexOf('data-campaign-chapter="the-showroom"');
    expect(film).toBeGreaterThan(-1);
    expect(film).toBeLessThan(worn);
    expect(worn).toBeLessThan(barrels);
    // Maharajah is seen worn, in the campaign photographs.
    expect(markup).toContain("Maharajah, worn.");
    expect(markup).toContain("/gun/worn/close-1920.webp");
    expect(barrels).toBeLessThan(lineage);
    expect(lineage).toBeLessThan(theCase);
    expect(theCase).toBeLessThan(invitation);
    expect(invitation).toBeLessThan(markup.indexOf('id="collection-next"'));
    expect(markup.match(/<h1\b/g)).toHaveLength(1);
    const h1 = markup.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g, "");
    expect(h1).toBe("Maharajah");
    expect(markup).toContain("<main");
    expect(markup).toContain("Two barrels. Two octagons.");
    expect(markup).toContain("See Maharajah in person");
    expect(markup).toMatch(/href="\/contact\?collection=barrel"[^>]*>Book a visit/);
    // The real pieces carry their museum records.
    expect(markup).toContain("metmuseum.org/art/collection/search/30594");
    expect(markup).toContain("36.25.2153");
    expect(markup).not.toContain("Eisa Saidi");
    expect(markup).not.toContain("/products/");
    expect(markup).not.toMatch(/acquire|add to bag|AED|15,000|princely courts of the late 1800s/i);
    expect(markup).toContain("/collection/masquerade");
  });

  it("keeps the open case and showroom invitation available with reduced motion", () => {
    media.reduced = true;
    try {
      const markup = campaign();
      expect(markup).toContain('data-static="true"');
      expect(markup).not.toContain("<video");
      expect(markup).toContain(GUN_JOURNEY.closing);
      expect(markup).not.toContain('role="radiogroup"');
      expect(markup).toContain("See Maharajah in person");
    } finally {
      media.reduced = false;
    }
  });
});
