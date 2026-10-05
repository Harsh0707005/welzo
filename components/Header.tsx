"use client";

import { useEffect, useState } from "react";
import InterestButton from "./interest/InterestButton";
import Logo from "./Logo";

const NAV = [
  { href: "#performance", label: "Performance" },
  { href: "#approach", label: "Approach" },
  { href: "#investors", label: "Investors" },
  { href: "#faq", label: "Questions" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || menuOpen
          ? "border-b border-line/80 bg-cream/85 shadow-[0_8px_30px_-18px_rgb(14_33_56/0.25)] backdrop-blur-md"
          : "border-b border-transparent bg-cream/0"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center" aria-label="My Second Pay — back to top">
          <Logo />
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-underline text-[13.5px] font-medium tracking-wide text-ink-muted transition-colors hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <InterestButton className="btn btn-outline-navy hidden px-5 py-2.5 text-[13px] sm:inline-flex">
            Show interest
          </InterestButton>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-navy transition-colors hover:bg-cream-dim md:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M4 4L18 18M18 4L4 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 6.5H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M3 11H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M3 15.5H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="min-h-0">
          <nav className="border-t border-line/80 px-5 pb-6 pt-3" aria-label="Mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                className="flex items-center justify-between border-b border-line/60 py-3.5 font-display text-lg text-navy"
              >
                {item.label}
                <span className="text-gold" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
            <InterestButton className="btn btn-gold mt-5 w-full px-6 py-3.5">
              Show interest
            </InterestButton>
          </nav>
        </div>
      </div>
    </header>
  );
}
