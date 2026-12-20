import { useCallback, useSyncExternalStore } from "react";

/**
 * Whether a media query matches. A page rendered ahead of time on the server
 * (where nothing matches) is taken over in the browser with the same answer
 * first, then the real one at once, so the two never disagree.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (change: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", change);
      return () => media.removeEventListener("change", change);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}
