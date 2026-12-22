import { Link } from "wouter";
import CheetahCrest from "./CheetahCrest";
import { CHEETA_PHONE_DISPLAY, CHEETA_PHONE_HREF } from "@/lib/cheetaContact";

const FOOTER_COLUMNS = [
  {
    title: "The house",
    links: [
      { label: "Philosophy", href: "/philosophy" },
      { label: "The Founder", href: "/founder" },
      { label: "Hayrat", href: "/hayrat" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "The Treasury", href: "/retail" },
      { label: "The Gun Collection", href: "/collection/barrel" },
      { label: "The Masquerade", href: "/collection/masquerade" },
    ],
  },
  {
    title: "Client care",
    links: [
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "Care", href: "/care" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;


export function InformationLinks() {
  return (
    <nav className="information-links" aria-label="Information">
      <Link href="/privacy">Privacy policy</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}

/**
 * The one close, the same on every page: the painted garden across the full
 * width, then the house cheetah on its vine, the signature, the house's rooms
 * and the showroom, on illuminated album paper.
 */
export function HouseFooter({ garden = true }: { /** Off only where the page already ends in the painted garden. */ garden?: boolean }) {
  return (
    <footer className="house-footer" data-chrome="paper">
      {garden && (
        <picture className="house-footer-garden">
          <source media="(max-width: 767px)" srcSet="/world/meadow-tall.webp" width="900" height="620" />
          <img src="/world/meadow.webp" width="2400" height="640" alt="" loading="lazy" decoding="async" />
        </picture>
      )}
      <div className="house-container house-footer-inner">
        <CheetahCrest />
        <Link href="/" className="house-footer-signature" aria-label="Cheeta Jewels home">
          <img
            src="/brand/icon-livin-black.png"
            width="1024"
            height="258"
            alt="Icon livin’."
            loading="lazy"
            decoding="async"
          />
        </Link>
        <div className="house-footer-columns">
          {FOOTER_COLUMNS.map(column => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <section aria-label="Showroom">
            <h2>Showroom</h2>
            <ul>
              <li>Jumeirah, Dubai</li>
              <li>Visits by appointment</li>
              <li>
                <a href={CHEETA_PHONE_HREF}>{CHEETA_PHONE_DISPLAY}</a>
              </li>
              <li>
                <Link href="/contact">Book a visit</Link>
              </li>
            </ul>
          </section>
        </div>
        <div className="house-footer-fine">
          <p>© {new Date().getFullYear()} Cheeta Jewels</p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Accessibility</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
