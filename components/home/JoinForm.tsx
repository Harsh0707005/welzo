"use client";

import { useState, type FormEvent } from "react";

const EXPERIENCE = ["New to markets", "Less than 1 year", "1–3 years", "3+ years"];

export default function JoinForm() {
  const [status, setStatus] = useState<"idle" | "invalid" | "done">("idle");

  // TODO: connect to the sign-up list before launch. Until then this only validates.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(event.currentTarget.checkValidity() ? "done" : "invalid");
  };

  if (status === "done") {
    return (
      <div className="py-10 text-center" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="var(--brand)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="font-display mt-5 text-2xl font-extrabold tracking-tight">You&apos;re in.</h3>
        <p className="mx-auto mt-2 max-w-xs text-muted">
          We&apos;ll send your invite to the next Saturday Risk Clinic. No fees, no tips, no money transfers.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="join-name" className="label">
          Full name
        </label>
        <input id="join-name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="join-email" className="label">
          Email
        </label>
        <input
          id="join-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="join-city" className="label">
            City
          </label>
          <input id="join-city" name="city" autoComplete="address-level2" className="field" />
        </div>
        <div>
          <label htmlFor="join-exp" className="label">
            Market experience
          </label>
          <select id="join-exp" name="experience" className="field" defaultValue={EXPERIENCE[0]}>
            {EXPERIENCE.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </div>
      </div>
      <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm text-muted">
        <input type="checkbox" required name="ack" className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[var(--brand)]" />
        I understand My Second Pay provides education only, not investment advice, and that trading involves risk of loss.
      </label>
      {status === "invalid" && (
        <p role="alert" className="rounded-xl bg-loss-soft px-4 py-3 text-sm font-semibold text-loss">
          Please add your name, a valid email, and tick the acknowledgement.
        </p>
      )}
      <button type="submit" className="btn btn-brand w-full py-4 text-base">
        Join free <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
