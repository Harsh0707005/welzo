import Reveal from "./Reveal";

const PILLARS = [
  {
    index: "01",
    title: "Disciplined process",
    description:
      "Every position is sized and sequenced against a written investment mandate — conviction is never a substitute for process.",
  },
  {
    index: "02",
    title: "Active risk management",
    description:
      "Downside is monitored continuously, with defined exposure limits and hedging protocols reviewed at every allocation decision.",
  },
  {
    index: "03",
    title: "Independent reporting",
    description:
      "Investors receive regular, plain-language reporting on positioning and performance — clarity is treated as a deliverable, not an afterthought.",
  },
  {
    index: "04",
    title: "Aligned incentives",
    description:
      "The team’s own capital is committed alongside investor capital, so outcomes are shared rather than one-sided.",
  },
];

const PROCESS = ["Research", "Mandate", "Sizing", "Monitoring", "Reporting"];

export default function Approach() {
  return (
    <section id="approach" className="relative overflow-hidden bg-navy py-24 text-cream sm:py-32">
      <div className="navy-dots pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-gold-soft/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-gold-soft">
                <span className="gold-rule w-10" />
                02 · Approach
              </p>
              <h2 className="mt-6 font-display text-[2.25rem] leading-[1.08] tracking-[-0.015em] sm:text-5xl">
                Performance that is built to be{" "}
                <em className="italic font-light text-gold-soft">trusted</em>, not just admired.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-cream/70">
                My Second Pay combines disciplined, research-led investing with
                institutional-grade risk controls — built for investors who
                expect more than the category average, and rarely settle for it.
              </p>
            </Reveal>

            <Reveal delayMs={140}>
              <ol className="mt-10 flex flex-wrap items-center gap-y-3 text-[11px] uppercase tracking-[0.18em] text-cream/60">
                {PROCESS.map((step, i) => (
                  <li key={step} className="flex items-center">
                    <span className={i === 0 ? "text-gold-soft" : ""}>{step}</span>
                    {i < PROCESS.length - 1 && (
                      <span className="mx-3 h-px w-5 bg-cream/25" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-cream/12 bg-cream/12 sm:grid-cols-2">
              {PILLARS.map((pillar, index) => (
                <Reveal key={pillar.title} delayMs={index * 90} className="bg-navy">
                  <div className="group h-full p-7 transition-colors duration-300 hover:bg-navy-deep sm:p-8">
                    <div className="font-display text-sm text-gold-soft/80 transition-colors group-hover:text-gold-soft">
                      {pillar.index}
                    </div>
                    <h3 className="mt-5 font-display text-2xl leading-tight text-cream">
                      {pillar.title}
                    </h3>
                    <p className="mt-3.5 text-sm leading-relaxed text-cream/65">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
