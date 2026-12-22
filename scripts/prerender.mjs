#!/usr/bin/env node
// Renders the pages listed in shared/appRoutes.ts PRERENDERED ahead of time,
// after the client and server builds: each becomes dist/public/<path>.html,
// the app's index.html with the page's markup in #root, its own title and
// description, and links to the styles and scripts its code needs, so the page
// arrives drawn and the browser takes it over in place.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const pub = path.join(root, "dist/public");
const { render } = await import(pathToFileURL(path.join(root, "dist/prerender/entry-server.js")).href);
const manifest = JSON.parse(readFileSync(path.join(pub, ".vite/manifest.json"), "utf8"));
const shell = readFileSync(path.join(pub, "index.html"), "utf8");

/** The styles and scripts one source module needs, with everything it imports. */
function assets(key, seen = new Set(), out = { css: new Set(), js: new Set() }) {
  if (seen.has(key) || !manifest[key]) return out;
  seen.add(key);
  const chunk = manifest[key];
  out.js.add(`/${chunk.file}`);
  for (const css of chunk.css ?? []) out.css.add(`/${css}`);
  for (const imported of chunk.imports ?? []) assets(imported, seen, out);
  return out;
}

const PAGES = [
  {
    path: "/collection/barrel",
    module: "src/pages/CollectionDetail.tsx",
    title: "Maharajah, The Gun Collection · Cheeta Jewels",
    description:
      "Maharajah: gold eyewear drawn from the double-barrel guns of the Mughal hunt. Shown only at the Cheeta Jewels showroom.",
  },
  {
    path: "/philosophy",
    module: "src/pages/Philosophy.tsx",
    title: "Philosophy · Cheeta Jewels",
    description:
      "The side nobody sees: Mughal jewellers finished the hidden back of a jewel as richly as its front. The idea behind Cheeta Jewels, Dubai.",
  },
  // The not-found page, sent for any address the app does not answer.
  { path: "/no-such-page", file: "404.html", module: "src/pages/NotFound.tsx", title: "Page not found · Cheeta Jewels" },
];

const escape = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const page of PAGES) {
  const markup = await render(page.path);
  if (!markup.includes("<h1")) throw new Error(`prerender: ${page.path} rendered without its heading`);
  const { css, js } = assets(page.module);
  // The entry's own files are already in the shell.
  const head = [
    ...[...css].filter(href => !shell.includes(href)).map(href => `<link rel="stylesheet" crossorigin href="${href}">`),
    ...[...js].filter(href => !shell.includes(href)).map(href => `<link rel="modulepreload" crossorigin href="${href}">`),
  ].join("\n    ");
  let html = shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (all, open, close) => (page.description ? `${open}${escape(page.description)}${close}` : all))
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  if (!html.includes(markup)) throw new Error(`prerender: no #root in index.html for ${page.path}`);
  const out = path.join(pub, page.file ?? `${page.path}.html`);
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerendered ${page.path} → ${path.relative(root, out)} (${Math.round(html.length / 1024)} KB, ${css.size} styles, ${js.size} scripts)`);
}
