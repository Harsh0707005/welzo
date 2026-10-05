"use client";

import { useState } from "react";
import InterestButton from "./interest/InterestButton";
import Reveal from "./Reveal";

const FAQ_ITEMS = [
  {
    question: "How does My Second Pay generate its returns?",
    answer:
      "Returns are pursued through a disciplined, research-led strategy that combines fundamental analysis with active risk controls. The illustrative figures on this page are shown to demonstrate the format of our reporting, not to represent audited results.",
  },
  {
    question: "What is the minimum investment?",
    answer:
      "Minimums vary by structure and investor category. Submit your details via the “Show interest” form and our investor relations team will confirm what applies to you.",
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
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow flex items-center gap-3 text-gold">
                  <span className="gold-rule w-10" />
                  04 · Questions
                </p>
                <h2 className="mt-6 font-display text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-navy sm:text-5xl">
                  Questions in mind?
                </h2>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-muted">
                  The answers investors most often ask for. If yours isn’t
                  here, our investor relations team will be glad to help.
                </p>
                <InterestButton className="btn btn-outline-navy mt-8 px-7 py-3.5">
                  Ask us directly
                </InterestButton>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Reveal delayMs={100}>
              <div className="card divide-y divide-line px-6 sm:px-9">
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
                          className="group flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left sm:py-6"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="hidden font-display text-sm text-gold/70 sm:inline">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={`font-display text-lg leading-snug transition-colors sm:text-xl ${
                                isOpen ? "text-navy" : "text-navy/85 group-hover:text-navy"
                              }`}
                            >
                              {item.question}
                            </span>
                          </span>
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300 ${
                              isOpen
                                ? "rotate-45 border-gold bg-gold text-navy-deep"
                                : "border-line text-gold group-hover:border-gold"
                            }`}
                            aria-hidden="true"
                          >
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                              <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                          </span>
                        </button>
                      </h3>
                      <div
                        id={`faq-panel-${index}`}
                        role="region"
                        className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out"
                        style={{
                          gridTemplateRows: isOpen ? "1fr" : "0fr",
                          opacity: isOpen ? 1 : 0,
                        }}
                      >
                        <div className="min-h-0">
                          <p className="pb-6 text-sm leading-relaxed text-ink-muted sm:pl-9 sm:text-[15px]">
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
        </div>
      </div>
    </section>
  );
}
