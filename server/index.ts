import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { isAppRoute } from "../shared/appRoutes";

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

  app.use(express.static(staticPath));

  // The app's own pages get the app with 200; any other address gets the
  // same app (which draws its not-found page) with a real 404.
  app.get("*", (req, res) => {
    res
      .status(isAppRoute(req.path) ? 200 : 404)
      .sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
