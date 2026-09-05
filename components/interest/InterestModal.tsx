"use client";

import { useEffect, useRef, useState } from "react";
import { useInterest } from "./InterestProvider";

const INVESTMENT_BANDS = [
  "Under $100,000",
  "$100,000 – $500,000",
  "$500,000 – $2,000,000",
  "$2,000,000+",
];

export default function InterestModal() {
  const { isOpen, close } = useInterest();
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    firstFieldRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, input, select, textarea, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus();
    };
  }, [isOpen, close]);

  useEffect(() => {
    if (!isOpen) {
      const timeout = setTimeout(() => setSubmitted(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
    >
      <div
        className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="interest-modal-title"
        className="relative w-full max-w-md rounded-sm border border-line bg-cream p-8 shadow-2xl sm:p-10"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close dialog"
          className="absolute right-5 top-5 text-ink-muted transition hover:text-navy cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10.5L8 14.5L16 5.5" stroke="#a9832f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="font-display text-2xl text-navy">Thank you</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              We&apos;ve received your interest and a member of our investor relations
              team will be in touch shortly.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-7 inline-flex items-center justify-center rounded-sm border border-navy px-6 py-2.5 text-sm font-medium text-navy transition hover:bg-navy hover:text-cream cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 id="interest-modal-title" className="font-display text-2xl text-navy">
              Show your interest
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Share a few details and our investor relations team will follow up
              with the appropriate materials.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="interest-name" className="block text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Full name
                </label>
                <input
                  ref={firstFieldRef}
                  id="interest-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-sm border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy"
                  placeholder="Jordan Whitfield"
                />
              </div>

              <div>
                <label htmlFor="interest-email" className="block text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Email address
                </label>
                <input
                  id="interest-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-sm border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy"
                  placeholder="jordan@email.com"
                />
              </div>

              <div>
                <label htmlFor="interest-band" className="block text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Indicative investment
                </label>
                <select
                  id="interest-band"
                  name="investmentBand"
                  defaultValue={INVESTMENT_BANDS[0]}
                  className="mt-1.5 w-full rounded-sm border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy"
                >
                  {INVESTMENT_BANDS.map((band) => (
                    <option key={band} value={band}>
                      {band}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-sm bg-navy py-3 text-sm font-medium text-cream transition hover:bg-navy-deep cursor-pointer"
              >
                Submit interest
              </button>

              <p className="pt-1 text-center text-[11px] leading-relaxed text-ink-muted">
                No obligation. This is not an offer to sell securities.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
