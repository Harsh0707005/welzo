import type { Metadata } from "next";
import { CtaPanel, PageHero, SectionHead } from "@/components/site/ui";
import SipPlanner from "@/components/tools/SipPlanner";

export const metadata: Metadata = {
  title: "SIP planner",
  description:
    "Start with the goal, then work out the SIP. See what your goal will really cost after inflation and the monthly step-up SIP that gets you there.",
};

const RULES = [
  ["One goal, one SIP", "Give each goal its own SIP so you always know what money is meant for what."],
  ["Match risk to time", "Money needed in under 3 years shouldn't sit in equity. Long goals can ride out market falls."],
  ["Step it up yearly", "Raise your SIP when your income rises. Even 5–10% a year makes a big difference."],
  ["Don't stop in a fall", "Market falls let your SIP buy more units at lower prices. Stopping then locks in the worst of it."],
];

export default function SipPlannerPage() {
  return (
    <>
      <PageHero
        eyebrow="SIP planner · Free tool"
        title={
          <>
            Start with the goal. <span className="text-lime">Then work out the SIP.</span>
          </>
        }
        lede="Most people pick a SIP amount first and hope it's enough. Pick what you're saving for, and we'll show what it will really cost after inflation and the monthly SIP that gets you there."
      />

      <section className="wrap py-16 sm:py-20">
        <SipPlanner />
      </section>

      <section className="border-t border-line bg-white py-20 sm:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Goal-based investing" title="Four rules that keep a SIP on track." />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {RULES.map(([title, body], i) => (
              <li key={title} className="border-t-2 border-brand pt-5">
                <span className="font-mono text-xs font-bold text-muted">0{i + 1}</span>
                <h3 className="font-display mt-2 text-lg font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaPanel
        eyebrow="Want help with your plan?"
        title="Join free. Learn to plan every goal."
        body="Our free community covers goal planning, choosing fund categories, and staying invested through market falls. No fees, and your money stays in your own account."
      />
    </>
  );
}
