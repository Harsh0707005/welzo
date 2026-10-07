"use client";

import { useState, type PointerEvent } from "react";
import { inr, inrShort } from "@/lib/format";
import { NumberField, RangeField, Stat } from "./kit";

const GOALS = [
  { id: "edu", name: "Child's higher education", cost: 2500000, years: 15, infl: 10 },
  { id: "ret", name: "Retirement", cost: 15000000, years: 25, infl: 6 },
  { id: "house", name: "House down payment", cost: 2000000, years: 7, infl: 7 },
  { id: "wed", name: "Child's wedding", cost: 1500000, years: 18, infl: 7 },
  { id: "car", name: "Car", cost: 800000, years: 4, infl: 5 },
  { id: "emg", name: "Emergency fund", cost: 300000, years: 2, infl: 6 },
  { id: "own", name: "My own goal", cost: 1000000, years: 10, infl: 6 },
];

function mixFor(years: number) {
  if (years < 3)
    return {
      title: "Short term: debt and liquid funds",
      rate: 6.5,
      text: "Under 3 years there isn’t time to recover from an equity fall. Keep this money in liquid, money-market or short-duration debt funds.",
    };
  if (years < 5)
    return {
      title: "3–5 years: conservative hybrid",
      rate: 8,
      text: "Mostly debt with a small equity portion, such as conservative hybrid or balanced advantage funds.",
    };
  if (years < 8)
    return {
      title: "5–7 years: balanced mix",
      rate: 10,
      text: "A mix of equity and debt, such as aggressive hybrid or multi-asset funds, with equity around half.",
    };
  return {
    title: "7+ years: equity-oriented",
    rate: 11,
    text: "Long horizons can ride out market falls. Diversified equity such as index, flexi-cap or large-and-mid-cap funds. Move to debt in the last 2–3 years before the goal.",
  };
}

/** Monthly step-up SIP needed to reach an inflated goal, with a year-by-year projection. */
function solve(cost: number, n: number, inflation: number, saved: number, annualReturn: number, stepUp: number) {
  const target = cost * Math.pow(1 + inflation, n);
  const r = Math.pow(1 + annualReturn, 1 / 12) - 1;
  const yearFactor = r > 0 ? ((Math.pow(1 + r, 12) - 1) / r) * (1 + r) : 12;
  const need = Math.max(0, target - saved * Math.pow(1 + annualReturn, n));
  let f = 0;
  for (let y = 0; y < n; y++) f += Math.pow(1 + stepUp, y) * Math.pow(1 + annualReturn, n - 1 - y);
  const sip = need / (yearFactor * f);
  const rows = [{ y: 0, v: saved, i: saved }];
  let value = saved;
  let invested = saved;
  for (let y = 0; y < n; y++) {
    const monthly = sip * Math.pow(1 + stepUp, y);
    value = value * (1 + annualReturn) + monthly * yearFactor;
    invested += monthly * 12;
    rows.push({ y: y + 1, v: value, i: invested });
  }
  return { target, sip, rows, invested };
}

const W = 640;
const H = 280;
const L = 64;
const RM = 16;
const T = 16;
const B = 32;

export default function SipPlanner() {
  const [goalId, setGoalId] = useState(GOALS[0].id);
  const [cost, setCost] = useState(String(GOALS[0].cost));
  const [years, setYears] = useState(String(GOALS[0].years));
  const [infl, setInfl] = useState(String(GOALS[0].infl));
  const [saved, setSaved] = useState("0");
  const [ret, setRet] = useState(mixFor(GOALS[0].years).rate);
  const [step, setStep] = useState("5");
  const [hover, setHover] = useState<number | null>(null);

  const pick = (g: (typeof GOALS)[number]) => {
    setGoalId(g.id);
    setCost(String(g.cost));
    setYears(String(g.years));
    setInfl(String(g.infl));
    setSaved("0");
    setRet(mixFor(g.years).rate);
    setHover(null);
  };

  const c = Number(cost) || 0;
  const n = Math.max(1, Math.min(40, Math.round(Number(years) || 1)));
  const inflation = (Number(infl) || 0) / 100;
  const s0 = Number(saved) || 0;
  const g = (Number(step) || 0) / 100;
  const mix = mixFor(n);
  const plan = solve(c, n, inflation, s0, ret / 100, g);
  const lower = solve(c, n, inflation, s0, Math.max(0, ret / 100 - 0.02), g);
  const goalYear = new Date().getFullYear() + n;

  const rows = plan.rows;
  const max = Math.max(plan.target, rows[rows.length - 1].v) * 1.08 || 1;
  const x = (yr: number) => L + ((W - L - RM) * yr) / n;
  const yy = (v: number) => T + (H - T - B) * (1 - v / max);
  const tickStep = Math.max(1, Math.ceil(n / 8));
  const valuePts = rows.map((r) => `${x(r.y)},${yy(r.v)}`).join(" ");
  const investPts = rows.map((r) => `${x(r.y)},${yy(r.i)}`).join(" ");
  const last = rows[rows.length - 1];
  const hovered = hover === null ? null : rows[hover];

  const onMove = (e: PointerEvent<SVGRectElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    if (!svg) return;
    const rc = svg.getBoundingClientRect();
    const sx = ((e.clientX - rc.left) * W) / rc.width;
    setHover(Math.max(0, Math.min(n, Math.round(((sx - L) / (W - L - RM)) * n))));
  };

  return (
    <>
      <div role="radiogroup" aria-label="What are you saving for?" className="flex flex-wrap gap-2.5">
        {GOALS.map((goal) => {
          const active = goal.id === goalId;
          return (
            <button
              key={goal.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => pick(goal)}
              className={`cursor-pointer rounded-full border px-4 py-2.5 text-[15px] font-semibold transition-colors ${
                active ? "border-forest bg-forest text-lime" : "border-line bg-white text-ink hover:border-brand"
              }`}
            >
              {goal.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.4fr)]">
        <div className="card space-y-5 self-start p-6 ring-4 ring-lime/40">
          <NumberField id="sip-cost" label="What it costs today (₹)" value={cost} onChange={setCost} />
          <NumberField id="sip-years" label="Years until you need it" value={years} onChange={setYears} step={1} min={1} />
          <NumberField id="sip-infl" label="Expected inflation for this goal (% a year)" value={infl} onChange={setInfl} step={0.5} />
          <NumberField id="sip-saved" label="Already saved for this goal (₹)" value={saved} onChange={setSaved} />
          <RangeField
            id="sip-ret"
            label="Assumed return (% a year)"
            display={`${ret.toFixed(1)}%`}
            hint={`Typical planning assumption for this horizon: ${mix.rate}%`}
            value={ret}
            min={4}
            max={14}
            step={0.5}
            onChange={setRet}
          />
          <NumberField id="sip-step" label="Increase SIP each year by (%)" value={step} onChange={setStep} step={1} />
        </div>

        <div className="min-w-0 space-y-4">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <Stat
              tone="hero"
              label="Monthly SIP to start"
              value={plan.sip > 0 ? inr(plan.sip) : "₹0"}
              note={plan.sip <= 0 ? "Your savings may already cover it" : g > 0 ? `rising ${g * 100}% each year` : "same every month"}
            />
            <Stat
              label={
                <>
                  Goal cost in <em>{goalYear}</em>
                </>
              }
              value={inrShort(plan.target)}
              note={`${inrShort(c, 1)} today at ${(inflation * 100).toFixed(1)}% inflation`}
            />
            <Stat label="Total you'll invest" value={inrShort(plan.invested, 1)} />
            <Stat
              label="If returns are 2% lower"
              value={lower.sip > 0 ? inr(lower.sip) : "₹0"}
              valueClassName="!text-loss"
              note="monthly SIP needed instead"
            />
          </div>

          <figure className="card relative p-5">
            <figcaption className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-display text-lg font-bold tracking-tight">How your goal fund builds up</span>
              <span className="flex flex-wrap gap-4 text-[13px] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-4 bg-brand" /> Projected value
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-4 bg-lime-ink" /> Amount invested
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0 w-4 border-t-2 border-dashed border-muted" /> Goal
                </span>
              </span>
            </figcaption>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="chart mt-3 w-full touch-none"
              role="img"
              aria-label={`Projected value reaches ${inrShort(last.v)} by year ${n}, against a goal of ${inrShort(plan.target)}`}
            >
              {[0, 1, 2, 3, 4].map((k) => {
                const tv = (max * k) / 4;
                return (
                  <g key={k}>
                    <line x1={L} x2={W - RM} y1={yy(tv)} y2={yy(tv)} stroke="var(--line)" />
                    <text x={L - 8} y={yy(tv) + 4} textAnchor="end">
                      {inrShort(tv, 1).replace("₹", "")}
                    </text>
                  </g>
                );
              })}
              {Array.from({ length: Math.floor(n / tickStep) + 1 }, (_, i) => i * tickStep).map((k) => (
                <text key={k} x={x(k)} y={H - 10} textAnchor="middle">
                  Yr {k}
                </text>
              ))}
              <line
                x1={L}
                x2={W - RM}
                y1={yy(plan.target)}
                y2={yy(plan.target)}
                stroke="var(--muted)"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <text x={L + 6} y={yy(plan.target) - 6} style={{ fill: "var(--ink)" }}>
                Goal {inrShort(plan.target)}
              </text>
              <polygon points={`${x(0)},${yy(0)} ${valuePts} ${x(n)},${yy(0)}`} fill="var(--brand)" opacity=".09" />
              <polyline points={investPts} fill="none" stroke="var(--lime-ink)" strokeWidth="2" strokeLinejoin="round" />
              <polyline points={valuePts} fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx={x(n)} cy={yy(last.v)} r="4.5" fill="var(--brand)" stroke="var(--surface)" strokeWidth="2" />
              {hovered && (
                <g>
                  <line x1={x(hovered.y)} x2={x(hovered.y)} y1={T} y2={H - B} stroke="var(--muted)" />
                  <circle cx={x(hovered.y)} cy={yy(hovered.v)} r="4" fill="var(--brand)" stroke="var(--surface)" strokeWidth="2" />
                  <circle cx={x(hovered.y)} cy={yy(hovered.i)} r="4" fill="var(--lime-ink)" stroke="var(--surface)" strokeWidth="2" />
                </g>
              )}
              <rect
                x={L}
                y={T}
                width={W - L - RM}
                height={H - T - B}
                fill="transparent"
                onPointerMove={onMove}
                onPointerDown={onMove}
                onPointerLeave={() => setHover(null)}
              />
            </svg>
            {hovered && (
              <div
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-xl bg-forest px-3 py-2 font-mono text-xs leading-relaxed text-white shadow-lg"
                style={{
                  left: `clamp(70px, ${(x(hovered.y) / W) * 100}%, calc(100% - 70px))`,
                  top: `calc(${(yy(hovered.v) / H) * 100}% + 40px)`,
                }}
              >
                Year {hovered.y}
                <br />
                Value {inrShort(hovered.v)}
                <br />
                Invested {inrShort(hovered.i)}
              </div>
            )}
          </figure>

          <div className="rounded-r-2xl border-l-4 border-brand bg-white py-4 pl-5 pr-4">
            <p className="eyebrow">Suggested mix for this horizon</p>
            <h3 className="font-display mt-2 text-xl font-bold tracking-tight">{mix.title}</h3>
            <p className="mt-1 text-muted">{mix.text}</p>
          </div>
        </div>
      </div>

      <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-muted">
        Returns shown are assumptions you choose, not predictions or guarantees. Mutual fund investments are subject to
        market risks. Actual returns can be lower, and in some years negative. This planner suggests fund categories for
        learning purposes, not specific schemes.
      </p>
    </>
  );
}
