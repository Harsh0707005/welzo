import InterestButton from "./interest/InterestButton";
import Reveal from "./Reveal";

export default function CtaBand() {
  return (
    <section className="bg-cream pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[4px] bg-navy px-7 py-14 text-cream sm:px-14 sm:py-20">
            <div className="navy-dots pointer-events-none absolute inset-0" aria-hidden="true" />
            <div
              className="gold-glow pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full opacity-60"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="eyebrow text-gold-soft">Begin the conversation</p>
                <h2 className="mt-5 font-display text-3xl leading-[1.1] sm:text-5xl">
                  Expect more than the category average.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/70">
                  Share your details and our investor relations team will follow
                  up with the appropriate materials. No obligation, and no
                  pressure — just a clear next step.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <InterestButton className="btn btn-gold w-full px-8 py-4 sm:w-auto">
                  Show interest
                </InterestButton>
                <a href="#faq" className="btn btn-outline-cream w-full px-8 py-4 sm:w-auto">
                  Read the FAQ
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
