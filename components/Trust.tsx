import Reveal from "./Reveal";

const PILLARS = [
  {
    title: "Disciplined process",
    description:
      "Every position is sized and sequenced against a written investment mandate — conviction is never a substitute for process.",
  },
  {
    title: "Active risk management",
    description:
      "Downside is monitored continuously, with defined exposure limits and hedging protocols reviewed at every allocation decision.",
  },
  {
    title: "Independent reporting",
    description:
      "Investors receive regular, plain-language reporting on positioning and performance — clarity is treated as a deliverable, not an afterthought.",
  },
  {
    title: "Aligned incentives",
    description:
      "The team's own capital is committed alongside investor capital, so outcomes are shared rather than one-sided.",
  },
];

export default function Trust() {
  return (
    <section id="approach" className="bg-navy py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-soft">
            Approach
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight sm:text-4xl">
            Performance that is built to be trusted, not just admired.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
          {PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delayMs={index * 90}>
              <div className="border-t border-cream/15 pt-6">
                <h3 className="font-display text-xl text-cream">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
