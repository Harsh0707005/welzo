import Reveal from "./Reveal";

const STAT_ROWS = [
  { period: "1 year", fund: 18.4, category: 9.7 },
  { period: "3 years (annualized)", fund: 16.1, category: 8.2 },
  { period: "5 years (annualized)", fund: 14.9, category: 7.6 },
];

const MAX_VALUE = 20;

export default function Performance() {
  return (
    <section id="performance" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                Performance
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-4xl">
                Leading returns in its category — by a meaningful margin.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                Across every measured horizon, the strategy has outpaced its
                category average, with no current competitor operating at a
                comparable level of risk-adjusted performance. The figures
                below illustrate the scale of that gap.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal delayMs={100}>
              <div className="rounded-sm border border-line bg-white/60 p-6 sm:p-8">
                <div className="space-y-7">
                  {STAT_ROWS.map((row) => (
                    <div key={row.period}>
                      <div className="mb-2 flex items-baseline justify-between">
                        <span className="text-sm font-medium text-navy">
                          {row.period}
                        </span>
                        <span className="font-display text-lg text-navy">
                          {row.fund.toFixed(1)}%
                        </span>
                      </div>
                      <div className="relative h-2 w-full overflow-hidden rounded-full bg-line/70">
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-navy-soft/40"
                          style={{ width: `${(row.category / MAX_VALUE) * 100}%` }}
                        />
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-gold"
                          style={{ width: `${(row.fund / MAX_VALUE) * 100}%` }}
                        />
                      </div>
                      <div className="mt-1.5 text-[11px] text-ink-muted">
                        Category average, illustrative: {row.category.toFixed(1)}%
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-5 border-t border-line pt-5 text-[11px] text-ink-muted">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-gold" /> ABC Fund
                    Management (illustrative)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-navy-soft/40" />{" "}
                    Category average (illustrative)
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <p className="mt-5 text-[11px] leading-relaxed text-ink-muted">
                All figures on this page are illustrative and for demonstration
                purposes only — they do not represent audited results or the
                performance of any actual fund. Past performance is not
                indicative of future results, and no representation is made
                that any investor will achieve similar outcomes.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
