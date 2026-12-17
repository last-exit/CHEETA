import { GUN_JOURNEY } from "../lib/gunJourney";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { describe, expect, it, vi } from "vitest";
import CollectionDetail from "../pages/CollectionDetail";
import { GUN_STUDY, gunStudyFrame } from "../lib/gunStudy";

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
  it("opens on Maharajah, then the frame, the pistols, the case and an audience", () => {
    const markup = campaign();
    expect(markup).not.toContain('class="collection-film"');
    expect(markup).not.toContain('class="campaign-motion-chapter"');
    const hero = markup.indexOf('id="gun-collection"');
    const salon = markup.indexOf('class="gun-barrels"');
    const study = markup.indexOf('id="collectors-case"');
    const references = markup.indexOf('data-campaign-chapter="design-references"');
    const closing = markup.indexOf('data-campaign-chapter="the-showroom"');
    expect(hero).toBeGreaterThan(-1);
    expect(hero).toBeLessThan(salon);
    expect(salon).toBeLessThan(references);
    expect(references).toBeLessThan(study);
    expect(study).toBeLessThan(closing);
    expect(closing).toBeLessThan(markup.indexOf('id="collection-next"'));
    expect(markup.match(/<h1\b/g)).toHaveLength(1);
    expect(markup).toMatch(/<h1\b[^>]*>Maharajah<\/h1>/);
    expect(markup).toContain("Two barrels");
    expect(markup).toContain("An audience with Maharajah");
    expect(markup).toMatch(/href="\/contact\?collection=barrel"[^>]*>Book a visit/);
    expect(markup).not.toContain("Eisa Saidi");
    expect(markup).not.toContain("/products/");
    expect(markup).not.toContain("acquire");
    expect(markup).not.toContain("15,000");
    expect(markup).toContain("/collection/masquerade");
  });

  it("keeps the open case and showroom invitation available with reduced motion", () => {
    media.reduced = true;
    try {
      const markup = campaign();
      expect(markup).toContain('data-static="true"');
      expect(markup).not.toContain("<video");
      expect(markup).toContain(GUN_JOURNEY.closing);
      expect(markup).toContain('aria-label="Change the lens colour study"');
      expect(markup).toContain("An audience with Maharajah");
    } finally {
      media.reduced = false;
    }
  });
});

describe("Maharajah source framing and scroll sequence", () => {
  it("keeps every crop inside the supplied launch image", () => {
    for (const view of Object.values(GUN_STUDY.views)) {
      expect(view.x).toBeGreaterThanOrEqual(0);
      expect(view.y).toBeGreaterThanOrEqual(0);
      expect(view.x + view.width).toBeLessThanOrEqual(GUN_STUDY.width);
      expect(view.y + view.height).toBeLessThanOrEqual(GUN_STUDY.height);
    }
  });

  it("holds the complete frame at entry and the engraving study at exit", () => {
    expect(gunStudyFrame(0)).toMatchObject({
      objectOpacity: 1,
      detailOpacity: 0,
    });
    expect(gunStudyFrame(0).objectY).toBeCloseTo(0);
    expect(gunStudyFrame(1)).toMatchObject({
      objectOpacity: 0,
      detailOpacity: 0,
      profileOpacity: 0,
      engravingOpacity: 1,
      detailX: 0,
      detailY: 0,
    });
    for (let p = 0; p <= 1; p += 0.01) {
      const state = gunStudyFrame(p);
      expect(
        state.objectOpacity +
          state.detailOpacity +
          state.profileOpacity +
          state.engravingOpacity
      ).toBeGreaterThan(0.5);
    }
  });

  it("clamps invalid measurements and reverses without accumulated motion", () => {
    expect(gunStudyFrame(-1)).toEqual(gunStudyFrame(0));
    expect(gunStudyFrame(2)).toEqual(gunStudyFrame(1));
    expect(gunStudyFrame(Number.NaN)).toEqual(gunStudyFrame(0));
    expect(gunStudyFrame(Infinity)).toEqual(gunStudyFrame(0));
    const prior = gunStudyFrame(0.41);
    gunStudyFrame(1);
    gunStudyFrame(0);
    expect(gunStudyFrame(0.41)).toEqual(prior);
  });
});
