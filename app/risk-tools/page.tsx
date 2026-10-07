import type { Metadata } from "next";
import Link from "next/link";
import { CtaPanel, PageHero } from "@/components/site/ui";
import BlowUp from "@/components/tools/BlowUp";
import Charges from "@/components/tools/Charges";
import { ToolSection } from "@/components/tools/kit";
import PositionSize from "@/components/tools/PositionSize";

export const metadata: Metadata = {
  title: "Risk tools",
  description:
    "Free position size calculator, blow-up simulator and intraday charges calculator. Do the maths before the market does it for you.",
};

const JUMPS = [
  { href: "#position-size", label: "Position size" },
  { href: "#blow-up", label: "Blow-up simulator" },
  { href: "#charges", label: "Charges and break-even" },
];

export default function RiskToolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Risk tools · Free"
        title={
          <>
            Do the maths <span className="text-lime">before</span> the market does it for you.
          </>
        }
        lede="Three calculators every trader should use: how much to buy, how fast a strategy can blow up, and what your trading really costs."
      >
        <nav aria-label="Tools on this page" className="mt-8 flex flex-wrap gap-2.5">
          {JUMPS.map((j) => (
            <Link
              key={j.href}
              href={j.href}
              className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-lime hover:text-lime"
            >
              {j.label}
            </Link>
          ))}
        </nav>
      </PageHero>

      <div className="wrap">
        <ToolSection
          id="position-size"
          kicker="Tool 1 · Position size calculator"
          title="How many shares should you buy?"
          lede="Start from how much you're willing to lose, not how much you hope to make."
        >
          <PositionSize />
        </ToolSection>
        <ToolSection
          id="blow-up"
          kicker="Tool 2 · Blow-up simulator"
          title="How fast can you lose half your account?"
          lede="We run 1,000 simulated traders with your numbers over 200 trades. Change only the risk per trade and watch what happens."
        >
          <BlowUp />
        </ToolSection>
        <ToolSection
          id="charges"
          kicker="Tool 3 · Charges and break-even"
          title="What does your intraday trading really cost?"
          lede="Every trade pays brokerage, STT, exchange fees, stamp duty and GST, win or lose. Here's the yearly bill."
        >
          <Charges />
        </ToolSection>
      </div>

      <CtaPanel
        eyebrow="Learn the rules behind the numbers"
        title="Join free. Every Saturday, live."
        body="Our free Saturday Risk Clinic walks through position sizing, stop-losses and costs with real examples. No fees, and your money stays in your account."
      />
    </>
  );
}
