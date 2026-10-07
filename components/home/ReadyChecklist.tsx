"use client";

import { useState } from "react";

const ITEMS = [
  "My stop-loss is decided before I enter",
  "I'm risking only 1–2% of my capital",
  "I'm not trying to win back yesterday's loss",
  "This isn't a Telegram or WhatsApp tip",
  "I've counted brokerage, STT and taxes",
  "I'm not using borrowed money",
];

export default function ReadyChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => ITEMS.map(() => false));
  const count = checked.filter(Boolean).length;
  const done = count === ITEMS.length;
  const meter = done ? "bg-brand" : count >= 4 ? "bg-lime" : "bg-loss";

  return (
    <div className="relative mx-auto w-full max-w-md lg:rotate-[1.5deg]">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[32px] bg-lime/15 blur-2xl" />
      <div className="relative rounded-[24px] border-[6px] border-forest-3 bg-white p-6 text-ink shadow-[var(--shadow-float)] sm:p-7">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold tracking-tight">Ready to trade?</h2>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted">Tick what&apos;s true</span>
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-label="Checklist progress"
          aria-valuemin={0}
          aria-valuemax={ITEMS.length}
          aria-valuenow={count}
        >
          <div className={`h-full rounded-full transition-all duration-500 ${meter}`} style={{ width: `${(count / ITEMS.length) * 100}%` }} />
        </div>
        <fieldset className="mt-5 space-y-1">
          <legend className="sr-only">Pre-trade checklist</legend>
          {ITEMS.map((item, i) => (
            <label
              key={item}
              className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2 text-[15px] leading-snug transition-colors hover:bg-bg"
            >
              <input
                type="checkbox"
                className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer accent-[var(--brand)]"
                checked={checked[i]}
                onChange={() => setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)))}
              />
              <span className={checked[i] ? "text-ink" : "text-ink/80"}>{item}</span>
            </label>
          ))}
        </fieldset>
        <p
          aria-live="polite"
          className={`mt-5 rounded-xl px-4 py-3 font-mono text-sm font-bold ${
            done ? "bg-brand-soft text-brand-ink" : "bg-loss-soft text-loss"
          }`}
        >
          {done ? `All ${ITEMS.length} checked. Basic risk checks done.` : `${count} of ${ITEMS.length} checked. Don’t trade yet.`}
        </p>
        <p className="mt-4 text-xs text-muted">A general learning checklist, not advice on any specific trade.</p>
      </div>
    </div>
  );
}
