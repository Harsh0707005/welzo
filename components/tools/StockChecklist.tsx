"use client";

import { useState } from "react";

const PILLARS = [
  {
    name: "Business quality",
    short: "Business",
    items: [
      "I can explain in two sentences how this company makes money",
      "Sales have grown fairly steadily over the last 5 years",
      "Return on capital (ROCE) has been above ~15% in most of the last 5 years",
    ],
  },
  {
    name: "Financial health",
    short: "Financials",
    items: [
      "Debt-to-equity is below 1, or the company is debt-free",
      "Cash from operations broadly matches reported profit",
      "Promoter holding is stable, with little or no pledging",
    ],
  },
  {
    name: "Valuation",
    short: "Valuation",
    items: [
      "P/E is reasonable against its own history and its peers",
      "I’m not buying only because the price “looks cheap” after a fall",
    ],
  },
  {
    name: "Price and trend",
    short: "Price trend",
    items: ["The stock isn’t in a steep, long downtrend", "I’m not chasing a sudden spike driven by a tip or headline"],
  },
  {
    name: "Risk and position size",
    short: "Risk",
    items: [
      "I’ve decided the price at which my view is wrong and I’ll exit",
      "If that exit is hit, I lose no more than 1–2% of my total capital",
    ],
  },
];

const TOTAL = PILLARS.reduce((n, p) => n + p.items.length, 0);

export default function StockChecklist() {
  const [company, setCompany] = useState("");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const score = Object.values(checked).filter(Boolean).length;
  const todo = PILLARS.flatMap((p) => p.items.filter((item) => !checked[item]));
  const band =
    score >= 10
      ? { text: "Passes the basics. Now check the price and your exit.", cls: "bg-brand-soft text-brand-ink", num: "text-brand" }
      : score >= 7
        ? { text: "Mixed. Dig deeper before you decide.", cls: "bg-lime-soft text-lime-ink", num: "text-lime-ink" }
        : { text: "Too many gaps. Don’t buy yet.", cls: "bg-loss-soft text-loss", num: "text-loss" };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.9fr)]">
      <div className="space-y-5">
        {PILLARS.map((pillar, pi) => {
          const done = pillar.items.filter((i) => checked[i]).length;
          return (
            <fieldset key={pillar.name} className="card p-6">
              <legend className="flex items-center gap-3 px-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest font-mono text-sm font-bold text-lime">
                  {pi + 1}
                </span>
                <span className="font-display text-xl font-bold tracking-tight">{pillar.name}</span>
                <span className="font-mono text-xs text-muted">
                  {done}/{pillar.items.length}
                </span>
              </legend>
              <div className="mt-2 space-y-1">
                {pillar.items.map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-bg"
                  >
                    <input
                      type="checkbox"
                      checked={!!checked[item]}
                      onChange={() => setChecked((prev) => ({ ...prev, [item]: !prev[item] }))}
                      className="mt-1 h-[18px] w-[18px] shrink-0 cursor-pointer accent-[var(--brand)]"
                    />
                    <span className={checked[item] ? "text-ink" : "text-ink/80"}>{item}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          );
        })}
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="card p-6 shadow-[var(--shadow-card)]">
          <label htmlFor="sc-company" className="label">
            Stock you&apos;re checking
          </label>
          <input
            id="sc-company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Type any company name"
            className="field"
          />
          <p className="mt-6 flex items-baseline gap-2" aria-live="polite">
            <span className={`font-display text-6xl font-extrabold tracking-tight tabular-nums ${band.num}`}>{score}</span>
            <span className="font-mono text-lg text-muted">/ {TOTAL}</span>
            {company && <span className="ml-auto truncate text-sm font-semibold text-muted">{company}</span>}
          </p>
          <p className={`mt-3 rounded-xl px-4 py-3 text-sm font-bold ${band.cls}`}>{band.text}</p>

          <div className="mt-6 space-y-2.5">
            {PILLARS.map((pillar) => {
              const done = pillar.items.filter((i) => checked[i]).length;
              return (
                <div key={pillar.name} className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-3 text-sm">
                  <span className="text-muted">{pillar.short}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-line">
                    <span
                      className="block h-full rounded-full bg-brand transition-all duration-500"
                      style={{ width: `${(done / pillar.items.length) * 100}%` }}
                    />
                  </span>
                  <span className="text-right font-mono text-xs text-muted">
                    {done}/{pillar.items.length}
                  </span>
                </div>
              );
            })}
          </div>

          <h3 className="mt-7 text-sm font-bold text-ink">Check before buying</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-loss">
            {todo.length ? todo.map((item) => <li key={item}>{item}</li>) : <li>Nothing left. Stick to your exit level.</li>}
          </ul>
          <p className="mt-6 border-t border-line pt-4 text-xs text-muted">
            A general learning checklist. It is not a recommendation to buy or sell any stock.
          </p>
        </div>
      </aside>
    </div>
  );
}
