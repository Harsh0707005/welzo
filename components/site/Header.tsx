"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/brand/Logo";
import { NAV } from "@/lib/format";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-lime px-4 py-2 text-center text-[13px] font-semibold leading-snug text-forest">
        Free investor education · Not yet SEBI-registered · No buy/sell recommendations on specific stocks
      </div>
      <header
        className={`sticky top-0 z-40 bg-forest/95 backdrop-blur transition-shadow ${
          scrolled ? "shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)]" : ""
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <Link href="/" aria-label="My Second Pay home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
                    active ? "bg-white/10 text-white" : "text-on-dark-muted hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/#join" className="btn btn-lime ml-3 px-5 py-2.5 text-[15px]">
              Join free
            </Link>
          </nav>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {open ? (
                <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Main" className="border-t border-white/10 lg:hidden">
            <div className="wrap flex flex-col gap-1 py-4">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-white hover:bg-white/5"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/#join" onClick={() => setOpen(false)} className="btn btn-lime mt-2">
                Join free
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
