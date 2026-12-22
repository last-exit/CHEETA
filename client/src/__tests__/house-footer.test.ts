import { execSync } from "node:child_process";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { describe, expect, it } from "vitest";
import { HouseFooter } from "../components/HouseFooter";

describe("The one footer", () => {
  it("closes in the painted garden, the crest and the signature", () => {
    const html = renderToStaticMarkup(createElement(Router, { ssrPath: "/contact" }, createElement(HouseFooter)));
    expect(html).toContain("/world/meadow.webp");
    expect(html).toContain("cheetah-crest");
    expect(html).toContain("/brand/icon-livin-black.png");
  });
  it("has no variants: pages only ever write it plainly", () => {
    const used = execSync("grep -rhoE '<HouseFooter[^>]*>' client/src/pages client/src/components", { cwd: process.cwd().replace(/\/client.*$/, "") })
      .toString()
      .trim()
      .split("\n");
    expect(new Set(used)).toEqual(new Set(["<HouseFooter />", "<HouseFooter garden={false} />"]));
  });
});
