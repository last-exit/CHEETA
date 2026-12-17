/**
 * CHEETAH BAR: Chrome Hearts Inspired Transparent Dropdown
 *
 * - Triggered by the Cheetah Paw Logo (top-left)
 * - Drops down directly beneath the Cheetah Paw
 * - 100% TRANSPARENT (no background, no translucent box, no border)
 * - No top header clutter inside the menu
 * - No bottom lines or dubai atelier footer
 * - Main destinations with first letter capitalized:
 *     1. Collections (hover reveals sub-collections)
 *     2. Retail
 *     3. Hayrat
 *     4. Philosophy
 *     5. The Founder
 * - Upright GT Sectra Display
 * - Zero em dashes anywhere
 */

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useCartCount } from "@/contexts/CartContext";

interface CheetahBarProps {
  dark?: boolean;
  tone?: "light" | "dark";
  /** Fade the paw while content passes under it (it returns on keyboard focus). */
  veiled?: boolean;
}

const COLLECTIONS_LIST = [
  { name: "The Gun Collection", href: "/collection/barrel" },
  { name: "The Masquerade", href: "/collection/masquerade" },
];

const TRANSITION_EASE = [0.16, 1, 0.3, 1] as const;

export default function CheetahBar({ dark = false, tone, veiled = false }: CheetahBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const totalCount = useCartCount();
  const [collectionsExpanded, setCollectionsExpanded] = useState(false);
  const [location] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<number | null>(null);
  const menuHoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const mobile = useMediaQuery("(max-width: 767px)");
  const canHover =
    useMediaQuery("(hover: hover) and (pointer: fine)") && !mobile;
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // On a phone the paw steps out of the way while the visitor scrolls down
  // to read, so it never sits on a heading, and returns on any scroll up.
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    if (!mobile) {
      setTucked(false);
      return;
    }
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setTucked(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobile]);

  useEffect(
    () => () => {
      if (hoverTimeoutRef.current) window.clearTimeout(hoverTimeoutRef.current);
      if (menuHoverTimeoutRef.current)
        clearTimeout(menuHoverTimeoutRef.current);
    },
    []
  );

  useEffect(() => {
    if (!isOpen || !mobile) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const controls = Array.from(
        dropdownRef.current?.querySelectorAll<HTMLElement>("button, a[href]") ??
          []
      ).filter(element => element.getClientRects().length > 0);
      const first = controls[0],
        last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trapFocus);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", trapFocus);
    };
  }, [isOpen, mobile]);

  const isHome = location === "/";

  // Auto-close menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setCollectionsExpanded(false);
  }, [location]);

  // Keyboard shortcut: Escape to dismiss
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        setCollectionsExpanded(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Close when clicking outside
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  // Dynamic scroll detection: fade text and paw from paper into ink
  // as user scrolls down from the dark hero cinema into the light character select region.
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!isHome && !dark) {
      setScrollProgress(1);
      return;
    }
    if (!isHome && dark && location === "/film") {
      setScrollProgress(0);
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Start fading immediately as user leaves hero top (scrollY >= 40)
      // and complete the fade to black well before character select reaches under menu (scrollY <= 360)
      const start = 40;
      const end = Math.min(360, window.innerHeight * 0.42);
      const progress = Math.min(
        1,
        Math.max(0, (scrollY - start) / (end - start))
      );
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, dark, location]);

  const progress = tone ? (tone === "light" ? 0 : 1) : scrollProgress;

  // The link colour runs from album paper over the film to album ink as the
  // visitor scrolls down onto the paper.
  const inkShare = Math.round(progress * 100);
  const scrollColor = `color-mix(in srgb, var(--album-ink) ${inkShare}%, var(--album-paper))`;
  const dynamicTextColor = mobile && isOpen ? "var(--foreground)" : scrollColor;
  const dynamicSubTextColor =
    mobile && isOpen
      ? "var(--muted-foreground)"
      : `color-mix(in srgb, ${scrollColor} ${Math.round((0.72 - progress * 0.05) * 100)}%, transparent)`;

  // Hover triggers for paw and dropdown menu
  const handleMouseEnter = () => {
    if (!canHover) return;
    if (menuHoverTimeoutRef.current) {
      clearTimeout(menuHoverTimeoutRef.current);
      menuHoverTimeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (!canHover) return;
    if (menuHoverTimeoutRef.current) {
      clearTimeout(menuHoverTimeoutRef.current);
    }
    // Generous 380ms grace window ensures smooth, natural mouse navigation without abrupt drops
    menuHoverTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
      setCollectionsExpanded(false);
    }, 380);
  };

  const toggleMenu = () => {
    if (isOpen) setCollectionsExpanded(false);
    setIsOpen(prev => !prev);
  };

  const handleMouseEnterCollections = () => {
    if (!canHover) return;
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setCollectionsExpanded(true);
  };

  const handleMouseLeaveCollections = () => {
    if (!canHover) return;
    hoverTimeoutRef.current = window.setTimeout(() => {
      setCollectionsExpanded(false);
    }, 240);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setCollectionsExpanded(false);
  };

  const isCurrentRoute = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <div
      ref={dropdownRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role={mobile && isOpen ? "dialog" : undefined}
      aria-modal={mobile && isOpen ? true : undefined}
      aria-label={mobile && isOpen ? "Navigation" : undefined}
      data-tucked={(mobile && tucked && !isOpen) || undefined}
      data-veiled={(veiled && !isOpen) || undefined}
      className="house-navigation fixed top-8 left-8 sm:top-9 sm:left-10 z-50 select-none bg-transparent"
    >
      {/* =================================================================== */}
      {/* 1. CHEETAH PAW LOGO (Hover Dropdown Trigger & Scroll Crossfade)     */}
      {/* =================================================================== */}
      {mobile && isOpen && (
        <>
          <div className="house-navigation-backdrop" aria-hidden="true" />
          <Link
            href="/"
            onClick={handleLinkClick}
            className="house-navigation-home"
            aria-label="Cheeta Jewels home"
          />
        </>
      )}
      <button
        type="button"
        ref={triggerRef}
        onClick={event => {
          if (canHover && event.detail > 0) setIsOpen(true);
          else toggleMenu();
        }}
        onMouseEnter={handleMouseEnter}
        aria-label={isOpen ? "close navigation menu" : "open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="house-navigation-panel"
        className="house-navigation-trigger group relative flex items-center justify-center p-2.5 -ml-2.5 bg-transparent cursor-pointer focus:outline-none transition-transform duration-300 active:scale-95"
      >
        <div className="house-paw-artwork relative h-8 w-8 flex items-center justify-center">
          {/* White Paw (for dark hero cinema) */}
          <motion.img
            src="/brand/cheetah-paw-white.png"
            alt=""
            aria-hidden="true"
            style={{ opacity: mobile && isOpen ? 0 : 1 - progress }}
            animate={{ scale: reducedMotion || mobile ? 1 : [1, 1.08, 1] }}
            transition={{
              scale: { repeat: Infinity, duration: 3, ease: "easeInOut" },
            }}
            className="absolute inset-0 h-full w-full object-contain pointer-events-none select-none  transition-transform duration-300 group-hover:scale-115"
          />

          {/* Dark Paw (fades in as user scrolls down into character select region) */}
          <motion.img
            src="/brand/cheetah-paw.png"
            alt=""
            aria-hidden="true"
            style={{ opacity: mobile && isOpen ? 1 : progress }}
            animate={{ scale: reducedMotion || mobile ? 1 : [1, 1.08, 1] }}
            transition={{
              scale: { repeat: Infinity, duration: 3, ease: "easeInOut" },
            }}
            className="absolute inset-0 h-full w-full object-contain pointer-events-none select-none  transition-transform duration-300 group-hover:scale-115"
          />
        </div>
        {mobile && isOpen && (
          <span className="house-navigation-close">Close</span>
        )}
      </button>

      {/* =================================================================== */}
      {/* 2. TRANSPARENT DROP DOWN (Directly beneath cheetah paw logo)        */}
      {/* =================================================================== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
            transition={{
              duration: reducedMotion ? 0 : 0.22,
              ease: TRANSITION_EASE,
            }}
            onMouseEnter={handleMouseEnter}
            className="house-navigation-panel pt-3 sm:pt-4 bg-transparent p-0 text-left w-max relative"
          >
            <nav
              id="house-navigation-panel"
              aria-label="Main navigation"
              className="house-navigation-destinations relative z-10 flex flex-col space-y-3 sm:space-y-4"
            >
              {/* 1. Collections (Hover dropdown for sub-collections) */}
              <div
                className="flex flex-col"
                onMouseEnter={handleMouseEnterCollections}
                onMouseLeave={handleMouseLeaveCollections}
              >
                <button
                  type="button"
                  aria-expanded={collectionsExpanded}
                  aria-controls="house-collections"
                  onClick={() => setCollectionsExpanded(prev => !prev)}
                  className="flex items-center justify-between group cursor-pointer focus:outline-none w-max"
                >
                  <span
                    style={{ color: dynamicTextColor }}
                    className="house-navigation-label font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight transition-all duration-300 group-hover:translate-x-1.5"
                  >
                    Collections
                  </span>
                  {mobile && (
                    <ChevronDown
                      className="house-navigation-chevron"
                      size={20}
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                  )}
                </button>

                {/* Sub-collections dropdown */}
                <AnimatePresence>
                  {collectionsExpanded && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                        y: reducedMotion ? 0 : -4,
                      }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        y: reducedMotion ? 0 : -4,
                      }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.2,
                        ease: TRANSITION_EASE,
                      }}
                      id="house-collections"
                      className="house-collections pl-4 py-2 flex flex-col space-y-2 overflow-hidden"
                    >
                      {COLLECTIONS_LIST.map(col => {
                        const isActive = isCurrentRoute(col.href);
                        return (
                          <Link
                            key={col.href}
                            href={col.href}
                            aria-current={isActive ? "page" : undefined}
                            onClick={handleLinkClick}
                            style={{
                              color: isActive
                                ? dynamicTextColor
                                : dynamicSubTextColor,
                            }}
                            className="font-sans text-[length:var(--album-label)] transition-all duration-150 hover:translate-x-1 hover:opacity-100"
                          >
                            <span>{col.name}</span>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 2. Retail */}
              <div>
                <Link
                  href="/retail"
                  aria-current={
                    isCurrentRoute("/retail")
                      ? "page"
                      : location.startsWith("/product/")
                        ? "location"
                        : undefined
                  }
                  onClick={handleLinkClick}
                  style={{ color: dynamicTextColor }}
                  className="inline-flex items-center font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight transition-all duration-300 hover:translate-x-1.5"
                >
                  <span className="house-navigation-label">Retail</span>
                </Link>
              </div>

              {/* 3. Hayrat */}
              <div>
                <Link
                  href="/hayrat"
                  aria-current={isCurrentRoute("/hayrat") ? "page" : undefined}
                  onClick={handleLinkClick}
                  style={{ color: dynamicTextColor }}
                  className="inline-flex items-center font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight transition-all duration-300 hover:translate-x-1.5"
                >
                  <span className="house-navigation-label">Hayrat</span>
                </Link>
              </div>

              {/* 4. Philosophy */}
              <div>
                <Link
                  href="/philosophy"
                  aria-current={
                    isCurrentRoute("/philosophy") ? "page" : undefined
                  }
                  onClick={handleLinkClick}
                  style={{ color: dynamicTextColor }}
                  className="inline-flex items-center font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight transition-all duration-300 hover:translate-x-1.5"
                >
                  <span className="house-navigation-label">Philosophy</span>
                </Link>
              </div>

              {/* 5. The Founder */}
              <div>
                <Link
                  href="/founder"
                  aria-current={isCurrentRoute("/founder") ? "page" : undefined}
                  onClick={handleLinkClick}
                  style={{ color: dynamicTextColor }}
                  className="inline-flex items-center font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight transition-all duration-300 hover:translate-x-1.5"
                >
                  <span className="house-navigation-label">The Founder</span>
                </Link>
              </div>
            </nav>
            {mobile && (
            <div className="house-navigation-footer">
              <img
                src="/brand/icon-livin-black.png"
                alt="Icon livin’"
                width="1024"
                height="258"
              />
              <div className="house-navigation-information">
                <Link
                  href="/contact"
                  onClick={handleLinkClick}
                  aria-current={isCurrentRoute("/contact") ? "page" : undefined}
                >
                  Contact
                </Link>
                <Link
                  href="/cart"
                  onClick={handleLinkClick}
                  aria-current={isCurrentRoute("/cart") ? "page" : undefined}
                >
                  Bag{totalCount > 0 ? ` (${totalCount})` : ""}
                </Link>
                <Link href="/privacy" onClick={handleLinkClick}>
                  Privacy policy
                </Link>
              </div>
            </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
