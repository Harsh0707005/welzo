import Counter from "./Counter";
import HeroVisual from "./HeroVisual";
import InterestButton from "./interest/InterestButton";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream">
      <div className="hairline-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="gold-glow pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-gold">
                <span className="gold-rule w-10" />
                Private fund management · India
              </p>
            </Reveal>

            <Reveal delayMs={90}>
              <h1 className="mt-7 font-display text-[2.75rem] font-light leading-[1.04] tracking-[-0.02em] text-navy sm:text-6xl lg:text-[4.4rem]">
                Disciplined capital,
                <br />
                compounded with{" "}
                <em className="font-normal italic text-gold">conviction.</em>
              </h1>
            </Reveal>

            <Reveal delayMs={180}>
              <p className="mt-7 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
                My Second Pay is a research-led private fund manager for investors who
                expect more than the category average. We pair rigorous
                fundamental analysis with institutional-grade risk controls, and
                report on both in plain language.
              </p>
            </Reveal>

            <Reveal delayMs={270}>
              <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                <InterestButton className="btn btn-gold px-8 py-4">
                  Show interest
                </InterestButton>
                <a href="#performance" className="btn btn-ghost px-3 py-4">
                  See the numbers
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M7 2V12M7 12L3 8M7 12L11 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={220} variant="none">
              <HeroVisual />
            </Reveal>
          </div>
        </div>

        <Reveal delayMs={360}>
          <div className="mt-16 border-t border-line pt-8 sm:mt-24 sm:pt-10">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
              <div className="border-l-2 border-gold pl-4 sm:pl-5">
                <dd className="font-display text-3xl text-navy sm:text-[2.6rem] sm:leading-none">
                  ₹1 Cr
                </dd>
                <dt className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Assets under management
                </dt>
              </div>
              <div className="border-l border-line pl-4 sm:pl-5">
                <dd className="font-display text-3xl text-navy sm:text-[2.6rem] sm:leading-none">
                  <Counter value={18.4} decimals={1} suffix="%" />
                </dd>
                <dt className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Illustrative annualized return
                </dt>
              </div>
              <div className="border-l border-line pl-4 sm:pl-5">
                <dd className="font-display text-3xl text-navy sm:text-[2.6rem] sm:leading-none">
                  Top 1%
                </dd>
                <dt className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Illustrative category ranking
                </dt>
              </div>
              <div className="border-l border-line pl-4 sm:pl-5">
                <dd className="font-display text-3xl text-navy sm:text-[2.6rem] sm:leading-none">
                  <Counter value={11} suffix=" yrs" />
                </dd>
                <dt className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Illustrative track record
                </dt>
              </div>
            </dl>
            <p className="mt-7 max-w-2xl text-[11px] leading-relaxed text-ink-muted/80">
              Return, ranking and track-record figures are illustrative and for
              demonstration purposes only. Past performance is not indicative of
              future results.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
