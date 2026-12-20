import { prerenderToNodeStream } from "react-dom/static";
import { Router } from "wouter";
import App from "./App";

/**
 * The markup of one page, rendered ahead of time at build so its heading,
 * landmarks, words and first picture arrive in the HTML itself. Waits for the
 * page's lazily loaded code before it answers.
 */
export async function render(path: string) {
  const { prelude } = await prerenderToNodeStream(
    <Router ssrPath={path}>
      <App />
    </Router>
  );
  let html = "";
  for await (const chunk of prelude) html += typeof chunk === "string" ? chunk : Buffer.from(chunk).toString("utf8");
  return html;
}
