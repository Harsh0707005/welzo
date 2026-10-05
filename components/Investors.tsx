import Reveal from "./Reveal";

const STEPS = [
  {
    index: "01",
    title: "Introduction",
    description:
      "Share a few details through “Show interest”. Our investor relations team confirms eligibility, investor classification and the minimums that apply to you.",
  },
  {
    index: "02",
    title: "Documentation",
    description:
      "You receive the full offering documentation — including liquidity terms and the written investment mandate — before any commitment is made.",
  },
  {
    index: "03",
    title: "Onboarding & reporting",
    description:
      "Once invested, you receive regular, plain-language reporting on positioning and performance, supplemented by periodic calls with the investment team.",
  },
];

const MARKERS = [
  {
    title: "Written investment mandate",
    description: "Positions are governed by a documented mandate, not discretion alone.",
  },
  {
    title: "Defined exposure limits",
    description: "Downside is monitored continuously against pre-set limits.",
  },
  {
    title: "Team capital invested alongside yours",
    description: "Incentives are aligned because outcomes are shared.",
  },
  {
    title: "Plain-language reporting",
    description: "Clarity is a deliverable, delivered on a regular cadence.",
  },
];

function MarkerIcon() {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold-pale text-gold">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Investors() {
  return (
    <section id="investors" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="gold-rule w-10" />
            03 · Investor experience
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-navy sm:text-5xl">
            A relationship built on clarity, from first conversation onward.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} delayMs={index * 110}>
              <div className="card card-lift h-full p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-light text-gold">{step.index}</span>
                  <span className="gold-rule w-16" aria-hidden="true" />
                </div>
                <h3 className="mt-7 font-display text-2xl leading-tight text-navy">{step.title}</h3>
                <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <blockquote className="border-l-2 border-gold pl-6">
                <p className="font-display text-2xl leading-snug text-navy sm:text-3xl">
                  “Clarity is treated as a deliverable, not an afterthought.”
                </p>
                <footer className="mt-4 text-xs uppercase tracking-[0.18em] text-ink-muted">
                  The My Second Pay investment mandate
                </footer>
              </blockquote>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {MARKERS.map((marker, index) => (
                <Reveal key={marker.title} delayMs={index * 80}>
                  <li className="flex items-start gap-4">
                    <MarkerIcon />
                    <div>
                      <div className="font-medium text-navy">{marker.title}</div>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{marker.description}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
