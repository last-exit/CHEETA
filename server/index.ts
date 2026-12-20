import express, { type Request, type Response } from "express";
import { existsSync, readFileSync } from "fs";
import { createServer } from "http";
import path from "path";
import { brotliCompressSync, gzipSync } from "zlib";
import { fileURLToPath } from "url";
import { isAppRoute, PRERENDERED } from "../shared/appRoutes";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  // Text is sent compressed, as Vercel sends it: built files are fixed, so
  // each is compressed once and kept.
  const TYPES: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".svg": "image/svg+xml",
    ".json": "application/json",
    ".txt": "text/plain; charset=utf-8",
  };
  const packed = new Map<string, Buffer>();
  const send = (req: Request, res: Response, file: string, status = 200) => {
    const accept = String(req.headers["accept-encoding"] ?? "");
    const encoding = /\bbr\b/.test(accept) ? "br" : /\bgzip\b/.test(accept) ? "gzip" : null;
    const key = `${encoding}:${file}`;
    let body = packed.get(key);
    if (!body) {
      const raw = readFileSync(file);
      body = encoding === "br" ? brotliCompressSync(raw) : encoding === "gzip" ? gzipSync(raw) : raw;
      packed.set(key, body);
    }
    res.status(status).type(TYPES[path.extname(file)] ?? "application/octet-stream").set("Vary", "Accept-Encoding");
    if (encoding) res.set("Content-Encoding", encoding);
    if (file.includes(`${path.sep}assets${path.sep}`)) res.set("Cache-Control", "public, max-age=31536000, immutable");
    res.send(body);
  };
  app.use((req, res, next) => {
    if (req.method !== "GET" || !(path.extname(req.path) in TYPES)) return next();
    const file = path.resolve(staticPath, `.${decodeURIComponent(req.path)}`);
    if (!file.startsWith(staticPath + path.sep) || !existsSync(file)) return next();
    send(req, res, file);
  });

  app.use(express.static(staticPath, { index: false }));

  // The app's own pages get the app with 200; any other address gets the
  // same app (which draws its not-found page) with a real 404.
  // A page rendered ahead of time is sent as its own HTML file.
  app.get([...PRERENDERED, ...PRERENDERED.map(page => `${page}/`)], (req, res) => {
    send(req, res, path.join(staticPath, `${req.path.replace(/\/+$/, "")}.html`));
  });

  app.get("*", (req, res) => {
    const page = isAppRoute(req.path);
    send(req, res, path.join(staticPath, page ? "index.html" : "404.html"), page ? 200 : 404);
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
