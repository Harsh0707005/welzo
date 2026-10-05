"use client";

import { useEffect, useRef, useState } from "react";
import { useInterest } from "./InterestProvider";

const INVESTMENT_BANDS = [
  "Under ₹1 Cr",
  "₹1 Cr – ₹5 Cr",
  "₹5 Cr – ₹20 Cr",
  "₹20 Cr+",
];

const FIELD_CLASS =
  "mt-2 w-full rounded-[3px] border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink-muted/50 focus:border-gold focus:shadow-[0_0_0_3px_rgb(169_131_47/0.15)]";

const LABEL_CLASS = "block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted";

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
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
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
        className="relative w-full max-w-md overflow-hidden rounded-t-[8px] border border-line bg-cream shadow-2xl motion-safe:animate-[fade-in_240ms_ease] sm:rounded-[6px]"
      >
        <div className="gold-rule" aria-hidden="true" />
        <button
          type="button"
          onClick={close}
          aria-label="Close dialog"
          className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream-dim hover:text-navy"
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <div className="p-7 sm:p-10">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold-pale">
                <svg width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10.5L8 14.5L16 5.5" stroke="#a9832f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="font-display text-3xl text-navy">Thank you</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                We’ve received your interest and a member of the My Second Pay investor
                relations team will be in touch shortly.
              </p>
              <button type="button" onClick={close} className="btn btn-outline-navy mt-8 px-7 py-3">
                Close
              </button>
            </div>
          ) : (
            <>
              <p className="eyebrow text-gold">My Second Pay · Investor relations</p>
              <h2 id="interest-modal-title" className="mt-3 font-display text-3xl leading-tight text-navy">
                Show your interest
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Share a few details and our investor relations team will follow
                up with the appropriate materials.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label htmlFor="interest-name" className={LABEL_CLASS}>
                    Full name
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="interest-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className={FIELD_CLASS}
                    placeholder="Aarav Mehta"
                  />
                </div>

                <div>
                  <label htmlFor="interest-email" className={LABEL_CLASS}>
                    Email address
                  </label>
                  <input
                    id="interest-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={FIELD_CLASS}
                    placeholder="aarav@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="interest-band" className={LABEL_CLASS}>
                    Indicative investment
                  </label>
                  <select
                    id="interest-band"
                    name="investmentBand"
                    defaultValue={INVESTMENT_BANDS[0]}
                    className={FIELD_CLASS}
                  >
                    {INVESTMENT_BANDS.map((band) => (
                      <option key={band} value={band}>
                        {band}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn btn-gold mt-2 w-full py-4">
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
    </div>
  );
}
