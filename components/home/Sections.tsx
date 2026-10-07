import Link from "next/link";
import Reveal from "@/components/Reveal";
import { SectionHead } from "@/components/site/ui";

/* ---------- SEBI numbers ---------- */

const STATS = [
  { value: "91%", text: "of individual F&O traders made a net loss in FY25.", source: "SEBI study, July 2025" },
  { value: "₹1.06L Cr", text: "lost by individual F&O traders in FY25. Up 41% in a year.", source: "SEBI study, July 2025" },
  { value: "7 in 10", text: "intraday traders in the equity cash segment lost money in FY23.", source: "SEBI study, July 2024" },
];

export function Numbers() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <figure>
            <div
              className="grid max-w-[460px] grid-cols-10 gap-[6px] sm:gap-2"
              role="img"
              aria-label="100 dots: 91 red for traders who made a net loss, 9 green for those who didn't"
            >
              {Array.from({ length: 100 }, (_, i) => (
                <span
                  key={i}
                  className={`aspect-square rounded-full ${i < 91 ? "bg-loss" : "bg-brand ring-4 ring-lime/50"}`}
                />
              ))}
            </div>
            <figcaption className="mt-5 flex flex-wrap gap-5 text-sm text-muted">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-loss" /> Made a net loss (91%)
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-brand" /> Didn&apos;t (9%)
              </span>
            </figcaption>
          </figure>
        </Reveal>
        <div>
          <SectionHead
            eyebrow="SEBI's own numbers"
            title={
              <>
                The numbers <span className="mark">nobody shows you.</span>
              </>
            }
          />
          <dl className="mt-8 border-t border-line">
            {STATS.map((s) => (
              <div key={s.value} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[14.5rem_1fr] sm:items-center sm:gap-6">
                <dt className="font-display text-5xl font-extrabold tracking-tight text-loss sm:text-[3.25rem]">
                  {s.value}
                </dt>
                <dd>
                  <p className="text-ink">{s.text}</p>
                  <p className="mt-1 font-mono text-xs text-muted">{s.source}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="wrap">
        <p className="font-display mt-16 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          It&apos;s rarely bad luck. It&apos;s the <span className="text-loss">same 10 mistakes</span>,{" "}
          <span className="mark">repeated.</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- Risk rules ---------- */

const RULES = [
  { big: "1–2%", title: "Max risk per trade", body: "Small losses are survivable. Big ones aren't." },
  { big: "0", title: "Trades without a stop-loss", body: "Exit is decided before entry, and never moved further away." },
  { big: "1", title: "Daily loss limit", body: "Hit it, and step away from the screen." },
  { big: "₹0", title: "Cash is a position", body: "No trade is better than a bad trade." },
  { big: "100%", title: "Honesty about losses", body: "Losses are part of trading. Anyone who says otherwise is selling something." },
];

export function Rules() {
  return (
    <section id="rules" className="on-dark bg-forest py-20 text-white sm:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="Our risk rules"
          title={
            <>
              Five rules. <span className="text-lime">Every single time.</span>
            </>
          }
          lede="Simple rules, followed every time, protect capital better than any clever strategy."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {RULES.map((r, i) => (
            <Reveal key={r.title} delayMs={i * 70} className="h-full">
              <div className="h-full rounded-[20px] border border-white/10 bg-forest-2 p-6 transition-colors hover:border-lime/40">
                <span className="font-mono text-xs text-on-dark-muted">Rule {i + 1}</span>
                <p className="font-display mt-2 text-4xl font-extrabold tracking-tight text-lime">{r.big}</p>
                <h3 className="font-display mt-3 text-lg font-bold leading-tight">{r.title}</h3>
                <p className="mt-2 text-[15px] text-on-dark-muted">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Tools ---------- */

const TOOLS = [
  {
    href: "/risk-tools",
    kicker: "Risk tools",
    title: "How many shares should you buy?",
    body: "Position size calculator, a blow-up simulator, and what your trading really costs in charges.",
    cta: "Open risk tools",
    theme: "on-dark bg-forest text-white",
    art: (
      <path d="M60 8 L104 24 V60 C104 88 84 106 60 116 C36 106 16 88 16 60 V24 Z" fill="none" stroke="currentColor" strokeWidth="10" />
    ),
    artColor: "text-white/10",
  },
  {
    href: "/stock-checklist",
    kicker: "Stock checklist",
    title: "Score any stock on 5 pillars.",
    body: "Business quality, financial health, valuation, price trend and risk, plus the red flags to watch.",
    cta: "Open the checklist",
    theme: "on-dark bg-brand text-white",
    art: <path d="M6 100 L44 62 L66 82 L114 26 M84 26 H114 V56" fill="none" stroke="currentColor" strokeWidth="10" strokeLinejoin="round" />,
    artColor: "text-white/15",
  },
  {
    href: "/sip-planner",
    kicker: "SIP planner",
    title: "Start with the goal. Then the SIP.",
    body: "Child's education, retirement, a house. See the real cost after inflation and the SIP that gets you there.",
    cta: "Plan a goal",
    theme: "bg-lime text-forest",
    art: (
      <g fill="none" stroke="currentColor" strokeWidth="10">
        <circle cx="60" cy="60" r="52" />
        <circle cx="60" cy="60" r="30" />
        <circle cx="60" cy="60" r="8" fill="currentColor" />
      </g>
    ),
    artColor: "text-forest/10",
  },
];

export function Tools() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="Free tools"
          title={
            <>
              Think it through <span className="mark">before you invest.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TOOLS.map((t, i) => (
            <Reveal key={t.href} delayMs={i * 90} className="h-full">
              <Link
                href={t.href}
                className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] p-8 transition-transform duration-300 hover:-translate-y-1 ${t.theme}`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className={`absolute -bottom-6 -right-6 h-40 w-40 transition-transform duration-500 group-hover:scale-110 ${t.artColor}`}
                >
                  {t.art}
                </svg>
                <p className={`eyebrow ${t.theme.includes("bg-lime") ? "!text-forest" : ""}`}>{t.kicker}</p>
                <h3 className="font-display mt-4 text-[1.75rem] font-extrabold leading-[1.1] tracking-tight">{t.title}</h3>
                <p className="relative mt-4 flex-1 opacity-90">{t.body}</p>
                <span className="btn btn-white relative mt-7 self-start px-5 py-3 text-[15px]">
                  {t.cta}{" "}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- How we help ---------- */

const HELP = [
  {
    title: "Completely free",
    body: "No monthly fee, no yearly fee, no joining fee.",
    icon: (
      <text x="12" y="18" textAnchor="middle" fontSize="18" fontWeight="700" fill="currentColor" stroke="none">
        ₹
      </text>
    ),
    tint: "bg-lime-soft text-lime-ink",
  },
  {
    title: "Your money never moves",
    body: "We never ask you to transfer money. It stays in your own demat and broker account.",
    icon: (
      <>
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </>
    ),
    tint: "bg-brand-soft text-brand-ink",
  },
  {
    title: "Risk-first learning",
    body: "Sessions, checklists and case studies on position sizing, stop-losses, costs and psychology.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
    tint: "bg-[#e3f1f7] text-[#1b6a8a]",
  },
];

export function Help() {
  return (
    <section className="bg-bg py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="How we help"
          title={
            <>
              Free help. <span className="mark">Your money stays put.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {HELP.map((h) => (
            <div key={h.title} className="card p-8">
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${h.tint}`}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {h.icon}
                </svg>
              </span>
              <h3 className="font-display mt-6 text-xl font-bold tracking-tight">{h.title}</h3>
              <p className="mt-2 text-muted">{h.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap items-center gap-2 text-muted">
          Research and education teams in
          {["Pune", "Mumbai", "Surat"].map((c) => (
            <span key={c} className="rounded-full border border-line bg-white px-3.5 py-1 font-mono text-sm font-bold text-ink">
              {c}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ---------- Red flags ---------- */

const FLAGS = [
  "Transfer money to them to “trade for you”",
  "Share your broker login, password or OTP",
  "“Guaranteed” or “fixed” monthly returns",
  "“Zero loss” or “loss recovery” promises",
  "Pay for a “premium” group to recover losses",
  "Decide fast because a “slot is closing”",
];

export function RedFlags() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="wrap">
        <div className="on-dark grid gap-10 rounded-[28px] bg-loss p-8 text-white sm:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow !text-white/80">Protect yourself</p>
            <h2 className="h-section mt-4">Walk away if anyone asks for these.</h2>
            <p className="mt-5 text-lg text-white/90">Including us. My Second Pay will never do any of these.</p>
          </div>
          <ul className="space-y-3">
            {FLAGS.map((f) => (
              <li key={f} className="flex items-center gap-3 rounded-2xl bg-white/12 px-4 py-3.5 font-semibold">
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm text-loss">
                  ✕
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Community ---------- */

const COMMUNITY = [
  { when: "Every Saturday · Live", title: "Saturday Risk Clinic", body: "A free live session on one risk topic each week, with your questions answered." },
  { when: "Every week · WhatsApp Channel", title: "Mistake of the Week", body: "One common trading mistake and its fix, straight to your phone. No tips, no spam." },
  { when: "Every quarter · In person", title: "City meetups", body: "Meet our team and other traders in Pune, Mumbai and Surat." },
];

export function Community() {
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <div className="wrap">
        <SectionHead
          eyebrow="The community"
          title={
            <>
              Learn every week. <span className="mark">Free, always.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {COMMUNITY.map((c) => (
            <div key={c.title} className="card bg-bg p-7">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-ink">{c.when}</p>
              <h3 className="font-display mt-3 text-xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-muted">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Referral ---------- */

const TIERS = [
  { n: "1 friend", title: "Free 1:1 risk review", body: "We go through your trading habits and position sizing with you, one on one." },
  { n: "5 friends", title: "Risk Champion", body: "Champion badge in the community and early access to every new tool." },
  { n: "10 friends", title: "Founder's circle", body: "A seat at our monthly closed-door session with the founding team.", top: true },
];

export function Referral() {
  return (
    <section className="on-dark bg-forest py-20 text-white sm:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="Bring a friend"
          title={
            <>
              Help a friend trade safer. <span className="text-lime">Unlock more.</span>
            </>
          }
          lede="The best thing you can share is a habit that protects money. Every friend who joins moves you up a level."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.n}
              className={`rounded-[20px] border bg-forest-2 p-7 ${t.top ? "border-lime shadow-[0_0_0_4px_rgb(200_242_90/0.12)]" : "border-white/10"}`}
            >
              <span className="rounded-full bg-lime px-3.5 py-1.5 text-sm font-bold text-forest">{t.n}</span>
              <h3 className="font-display mt-5 text-2xl font-bold tracking-tight">{t.title}</h3>
              <p className="mt-2 text-on-dark-muted">{t.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-on-dark-muted">
          Rewards are access and recognition, not cash. Your friends&apos; money stays in their own accounts too.
        </p>
      </div>
    </section>
  );
}
