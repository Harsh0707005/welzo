"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const FAQ_ITEMS = [
  {
    question: "How does ABC Fund Management generate its returns?",
    answer:
      "Returns are pursued through a disciplined, research-led strategy that combines fundamental analysis with active risk controls. The illustrative figures on this page are shown to demonstrate the format of our reporting, not to represent audited results.",
  },
  {
    question: "What is the minimum investment?",
    answer:
      "Minimums vary by structure and investor category. Submit your details via the \"Show interest\" form and our investor relations team will confirm what applies to you.",
  },
  {
    question: "Who can invest with the fund?",
    answer:
      "Eligibility depends on your jurisdiction and investor classification. This site is informational only and does not constitute an offer or solicitation to any person in any jurisdiction where it would be unlawful.",
  },
  {
    question: "How is risk managed?",
    answer:
      "Every position operates within defined exposure limits, with downside monitored continuously and hedging protocols reviewed as part of every allocation decision.",
  },
  {
    question: "How often will I receive reporting?",
    answer:
      "Investors receive regular, plain-language reporting on positioning and performance, supplemented by periodic calls with the investment team.",
  },
  {
    question: "Can I withdraw my capital early?",
    answer:
      "Liquidity terms depend on the specific vehicle and are outlined in full in the offering documentation provided during onboarding.",
  },
  {
    question: "Is past performance a guarantee of future results?",
    answer:
      "No. Past performance is not indicative of future results, and all figures shown on this site are illustrative for demonstration purposes only.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream-dim py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Reveal>
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Questions
          </p>
          <h2 className="mt-4 text-center font-display text-3xl leading-tight text-navy sm:text-4xl">
            Questions in mind?
          </h2>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-lg text-navy">
                        {item.question}
                      </span>
                      <span
                        className={`shrink-0 text-lg text-gold transition-transform duration-300 ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    className="grid overflow-hidden transition-all duration-300 ease-out"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="min-h-0">
                      <p className="pb-5 text-sm leading-relaxed text-ink-muted">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
