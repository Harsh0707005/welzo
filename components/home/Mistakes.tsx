"use client";

import { useState } from "react";
import { MISTAKES } from "@/lib/content";

function message(n: number) {
  if (n === 0) return "Tap the cards that sound like you.";
  if (n <= 2) return "Good start. Small fixes, big difference.";
  if (n <= 5) return "You’re like most traders. Every one is fixable.";
  return "Time for a reset. Join free and fix these first.";
}

export default function Mistakes() {
  const [mine, setMine] = useState<boolean[]>(() => MISTAKES.map(() => false));
  const count = mine.filter(Boolean).length;

  return (
    <section id="mistakes" className="bg-[#eaf3ee] py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Be honest with yourself</p>
            <h2 className="h-section mt-4">
              Tap every mistake <span className="mark">you&apos;ve made.</span>
            </h2>
            <p className="mt-4 text-lg text-muted">No one sees your answers. Every one of these can be fixed.</p>
          </div>
          <div
            className="sticky top-24 z-10 flex items-center gap-4 self-start rounded-2xl bg-forest px-5 py-4 text-white shadow-[var(--shadow-card)] md:self-end"
            aria-live="polite"
          >
            <span className="font-display text-3xl font-extrabold tabular-nums text-lime">{count}/10</span>
            <span className="max-w-[12rem] text-sm leading-snug">{message(count)}</span>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {MISTAKES.map((m, i) => {
            const pressed = mine[i];
            return (
              <li key={m.title}>
                <button
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setMine((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                  className={`group h-full w-full cursor-pointer rounded-[20px] border-2 bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] ${
                    pressed ? "border-loss shadow-[var(--shadow-card)]" : "border-transparent"
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-loss-soft px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-loss">
                      {m.tag}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                        pressed ? "border-loss bg-loss text-white" : "border-line text-muted group-hover:border-ink/30"
                      }`}
                    >
                      {pressed ? "✓ That’s me" : "That’s me"}
                    </span>
                  </span>
                  <span className="font-display mt-4 block text-xl font-bold tracking-tight text-ink">{m.title}</span>
                  <span className="mt-2 block text-muted">{m.body}</span>
                  <span className="mt-4 block rounded-xl bg-brand-soft px-4 py-3 text-[15px] text-ink">
                    <strong className="text-brand-ink">Fix:</strong> {m.fix}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
