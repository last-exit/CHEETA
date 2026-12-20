/** The private viewing: who may see the house. */
export const PRIVATE_VIEWING_KEY = "cheeta_private_viewing_access";

/** House passcodes, compared without regard to case. */
export const VALID_PASSCODES = ["ICON-LIVIN", "ICONLIVIN", "CHEETA2026", "CHEETA-VIP", "CHEETA", "SAIDI"];

/**
 * Whether this visitor may see the house: already let in on this browser, or
 * arriving with ?vip=true or a house passcode in the address (which lets them
 * in from now on). On the server, where pages are rendered ahead of time, the
 * answer is yes: the browser closes the page again for anyone not let in.
 */
export function hasPrivateViewingAccess() {
  if (typeof window === "undefined") return true;
  try {
    if (localStorage.getItem(PRIVATE_VIEWING_KEY) === "authorized") return true;
    const params = new URLSearchParams(window.location.search);
    const urlCode = params.get("passcode") || params.get("code") || params.get("key");
    const isVipParam = params.get("vip") === "true" || params.get("vip") === "1";
    if (isVipParam || (urlCode && VALID_PASSCODES.includes(urlCode.trim().toUpperCase()))) {
      localStorage.setItem(PRIVATE_VIEWING_KEY, "authorized");
      return true;
    }
  } catch {
    // Storage or the address could not be read: the gate stays closed.
  }
  return false;
}
