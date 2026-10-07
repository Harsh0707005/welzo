import Link from "next/link";
import { HeroBackdrop } from "@/components/site/ui";
import { MISTAKES } from "@/lib/content";
import ReadyChecklist from "./ReadyChecklist";

const PILLS = ["100% free, no fees ever", "Your money stays in your account", "No tips, no hype"];

export default function Hero() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-forest text-white">
        <HeroBackdrop />
        <div className="wrap relative grid items-center gap-14 pb-24 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow">Risk management first · Pune · Mumbai · Surat</p>
            <h1 className="font-display mt-6 text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-[0.98]">
              9 out of 10
              <br />
              F&amp;O traders <span className="text-loss">lose money.</span>
              <span className="mt-3 block text-lime">Learn what the 1 does differently.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-on-dark-muted">
              My Second Pay teaches everyday traders the risk rules most people skip: stop-losses, position sizing,
              and knowing when not to trade. Completely free.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {PILLS.map((pill) => (
                <li
                  key={pill}
                  className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold"
                >
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-mint" />
                  {pill}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#mistakes" className="btn btn-lime">
                Check your mistakes <span aria-hidden="true">→</span>
              </Link>
              <Link href="#join" className="btn btn-ghost-dark">
                Join free
              </Link>
            </div>
          </div>
          <ReadyChecklist />
        </div>
      </section>

      <div className="overflow-hidden border-y-2 border-forest bg-lime py-4" aria-hidden="true">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {MISTAKES.map((m) => (
                <span key={m.short} className="font-display flex items-center gap-6 pl-6 text-lg font-bold text-forest">
                  {m.short}
                  <span className="text-loss">✕</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
