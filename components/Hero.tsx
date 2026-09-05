import InterestButton from "./interest/InterestButton";
import Reveal from "./Reveal";

const HIGHLIGHTS = [
  { value: "18.4%", label: "Illustrative annualized return" },
  { value: "Top 1%", label: "Illustrative category ranking" },
  { value: "11 yrs", label: "Illustrative track record" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #faf7f0 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-soft">
            Private Fund Management
          </p>
        </Reveal>

        <Reveal delayMs={80}>
          <h1 className="mt-6 max-w-3xl font-display text-4xl leading-[1.12] sm:text-5xl md:text-6xl">
            A distinguished record of{" "}
            <span className="italic text-gold-soft">category-leading</span>{" "}
            returns.
          </h1>
        </Reveal>

        <Reveal delayMs={160}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
            ABC Fund Management combines disciplined, research-led investing with
            institutional-grade risk controls — built for investors who expect
            more than the category average, and rarely settle for it.
          </p>
        </Reveal>

        <Reveal delayMs={240}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <InterestButton className="rounded-sm bg-gold px-7 py-3.5 text-sm font-medium text-navy-deep transition hover:bg-gold-soft cursor-pointer">
              Show interest
            </InterestButton>
            <a
              href="#performance"
              className="rounded-sm border border-cream/25 px-7 py-3.5 text-sm font-medium text-cream transition hover:border-cream/60"
            >
              View performance
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={320}>
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-cream/15 pt-10 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <div className="font-display text-3xl text-cream sm:text-4xl">
                  {item.value}
                </div>
                <div className="mt-1.5 text-xs leading-relaxed text-cream/60">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-[11px] leading-relaxed text-cream/45">
            Figures shown are illustrative and for demonstration purposes only.
            Past performance is not indicative of future results.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
