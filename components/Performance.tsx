import Counter from "./Counter";
import PerformanceBars, { type StatRow } from "./PerformanceBars";
import Reveal from "./Reveal";

const STAT_ROWS: StatRow[] = [
  { period: "1 year", fund: 18.4, category: 9.7 },
  { period: "3 years (annualized)", fund: 16.1, category: 8.2 },
  { period: "5 years (annualized)", fund: 14.9, category: 7.6 },
];

const MAX_VALUE = 20;

export default function Performance() {
  return (
    <section id="performance" className="relative bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* ---- AUM statement ---- */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-gold">
                <span className="gold-rule w-10" />
                01 · Scale &amp; performance
              </p>
              <h2 className="mt-6 font-display text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-navy sm:text-5xl">
                ₹1 crore under management, stewarded with institutional discipline.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted">
                Every rupee entrusted to My Second Pay is governed by a written mandate,
                sized against defined exposure limits and reported on without
                jargon. Scale is a consequence of that discipline, never a
                substitute for it.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={120}>
              <div className="card relative overflow-hidden p-7 sm:p-10">
                <div
                  className="gold-glow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="eyebrow text-ink-muted">Assets under management</div>
                  <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
                    <div className="font-display text-[3.6rem] leading-none tracking-[-0.03em] text-navy sm:text-[5.5rem]">
                      ₹1{" "}
                      <span className="text-[0.5em] italic font-light text-gold">crore</span>
                    </div>
                  </div>
                  <div className="mt-3 font-display text-lg text-ink-muted sm:text-xl">
                    <Counter value={10000000} indian prefix="₹" durationMs={2200} />
                    <span className="ml-2 text-sm text-ink-muted/80">current AUM</span>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-5 border-t border-line pt-7 sm:grid-cols-3">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">Currency</div>
                      <div className="mt-1.5 font-display text-lg text-navy">Indian Rupee</div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">Mandate</div>
                      <div className="mt-1.5 font-display text-lg text-navy">Written &amp; risk-limited</div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">Reporting</div>
                      <div className="mt-1.5 font-display text-lg text-navy">Regular, plain-language</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---- Returns vs category ---- */}
        <div className="mt-24 grid grid-cols-1 gap-12 sm:mt-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <h3 className="font-display text-3xl leading-[1.12] text-navy sm:text-4xl">
                Leading returns in its category — by a meaningful margin.
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted">
                Across every measured horizon, the strategy has outpaced its
                category average, with no current competitor operating at a
                comparable level of risk-adjusted performance. The figures
                alongside illustrate the scale of that gap.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-ink-muted">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-5 rounded-full bg-gradient-to-r from-gold to-gold-soft" />
                  My Second Pay (illustrative)
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-5 rounded-full bg-navy-soft/45" />
                  Category average (illustrative)
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={120}>
              <div className="card p-7 sm:p-10">
                <PerformanceBars rows={STAT_ROWS} maxValue={MAX_VALUE} />
              </div>
            </Reveal>

            <Reveal delayMs={200}>
              <p className="mt-6 text-[11px] leading-relaxed text-ink-muted">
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
