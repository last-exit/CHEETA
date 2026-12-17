/**
 * Every address the app answers, as written in client/src/App.tsx. The
 * servers send these to the app with 200 and anything else with a real 404
 * (the app still draws its not-found page). vercel.json lists the same paths;
 * a test keeps the three in step.
 */
export const APP_ROUTES = [
  "/",
  "/collection/:id",
  "/collection",
  "/retail",
  "/eyewear",
  "/product/:slug",
  "/philosophy",
  "/story",
  "/founder",
  "/hayrat",
  "/cart",
  "/film",
  "/house",
  "/shipping",
  "/returns",
  "/care",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility",
  "/lab/gun/:scene",
] as const;

/** True when the path is one of the app's own pages (a trailing slash is allowed). */
export function isAppRoute(path: string): boolean {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return APP_ROUTES.some(route => {
    const pattern = route.replace(/:[^/]+/g, "[^/]+");
    return new RegExp(`^${pattern}$`).test(clean);
  });
}
