import { Link } from "wouter";

export const HouseLink = ({ to, children }: { to: string; children: string }) => (
  <Link href={to} className="house-cartouche">{children}</Link>
);

/** Words beside a picture are uncovered part way through its run, so a keyboard goes there with them. */
export function toStory(run: HTMLElement | null, p = 1) {
  if (!run) return;
  const { top, height } = run.getBoundingClientRect();
  const place = top + window.scrollY + (height - window.innerHeight) * p;
  if (Math.abs(window.scrollY - place) > window.innerHeight * 0.3) window.scrollTo({ top: place, behavior: "instant" });
}
