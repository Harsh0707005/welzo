import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead } from "@/components/site/ui";
import StockChecklist from "@/components/tools/StockChecklist";

export const metadata: Metadata = {
  title: "Stock checklist",
  description:
    "Before you buy any stock, run it through five pillars: business quality, financial health, valuation, price trend and risk. A free learning checklist.",
};

const RATIOS = [
  ["ROCE", "How much profit the business makes on the capital it uses", "Consistently above 15% is strong"],
  ["ROE", "Return earned for shareholders on their money", "Above 15%, without heavy debt behind it"],
  ["Debt-to-equity", "How much the company relies on borrowed money", "Below 1 for most non-financial companies"],
  ["Operating cash flow vs profit", "Whether reported profit is turning into real cash", "Close to 1 over several years"],
  ["P/E", "How much you pay for each rupee of profit", "Compare with the stock's own history and peers"],
  ["PEG", "P/E adjusted for profit growth", "Around 1 or below is reasonable"],
  ["Promoter holding and pledge", "Whether owners are invested, and whether they borrowed against shares", "Stable holding, pledge close to zero"],
  ["Sales growth (5 yr)", "Whether the business is actually growing", "Steady growth ahead of inflation"],
];

const FLAGS = [
  ["Profit without cash", "Profits keep rising but operating cash flow doesn't follow."],
  ["Rising promoter pledge", "Owners borrowing against their shares can trigger forced selling."],
  ["Auditor resigns", "Especially mid-term, or with a vague reason."],
  ["Frequent new shares", "Repeated equity issues dilute your ownership."],
  ["Large related-party deals", "Money moving between the company and promoter-linked firms."],
  ["Tip-driven spikes", "A small stock jumping on WhatsApp buzz, with no news from the company."],
];

export default function StockChecklistPage() {
  return (
    <>
      <PageHero
        eyebrow="Stock analysis · Free tool"
        title={
          <>
            Before you buy any stock, run it through <span className="text-lime">five pillars.</span>
          </>
        }
        lede="Most retail traders buy on a tip or a chart pattern. We look at the business, its finances, its price and its risk before anything else. Use the same checklist on any stock you're considering."
      />

      <section className="wrap py-16 sm:py-20">
        <StockChecklist />
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="The numbers that matter"
            title={
              <>
                Eight ratios every investor <span className="mark">should know.</span>
              </>
            }
            lede="You'll find all of these free on your broker's app or on stock screener websites. Rules of thumb vary by industry, so always compare a company with its own sector."
          />
          <div className="card mt-10 overflow-x-auto">
            <table className="data-table min-w-[640px]">
              <thead>
                <tr>
                  <th scope="col">Ratio</th>
                  <th scope="col">What it tells you</th>
                  <th scope="col">General rule of thumb</th>
                </tr>
              </thead>
              <tbody>
                {RATIOS.map(([ratio, what, rule]) => (
                  <tr key={ratio}>
                    <th scope="row" className="!text-[15px] !font-bold !normal-case !tracking-normal !text-ink">
                      {ratio}
                    </th>
                    <td className="text-muted">{what}</td>
                    <td className="font-semibold text-brand-ink">{rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Red flags" title="Any one of these is a reason to slow down." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FLAGS.map(([title, body]) => (
              <div key={title} className="card border-l-4 !border-l-loss p-6">
                <h3 className="font-display text-lg font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pb-20 sm:pb-28">
        <div className="on-dark grid gap-8 rounded-[28px] bg-forest p-8 text-white sm:p-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="eyebrow">Coming after SEBI registration</p>
            <h2 className="h-section mt-4">Stock research reports from our desks.</h2>
            <p className="mt-4 text-lg text-on-dark-muted">
              Once My Second Pay is registered as a Research Analyst, our Pune, Mumbai and Surat desks will publish
              research on specific stocks. Each report will cover all five pillars, with a clear exit level and risk
              notes.
            </p>
          </div>
          <div className="md:text-right">
            <Link href="/#join" className="btn btn-lime">
              Join free to get notified <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
