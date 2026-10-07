"use client";

import { useMemo, useState } from "react";
import { InputPanel, RangeField } from "./kit";

const TRADERS = 1000;
const TRADES = 200;
const SHOWN = 30;

/** Seeded PRNG (mulberry32) so the same inputs always give the same result. */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulate(win: number, rr: number, risk: number, keepPaths: boolean) {
  const rand = rng(42);
  let ruined = 0;
  const ends: number[] = [];
  const paths: { points: number[]; hit: boolean }[] = [];
  for (let s = 0; s < TRADERS; s++) {
    let equity = 1;
    let hit = false;
    const points = keepPaths && s < SHOWN ? [1] : null;
    for (let t = 0; t < TRADES; t++) {
      equity *= rand() < win ? 1 + risk * rr : 1 - risk;
      if (equity <= 0.5) hit = true;
      points?.push(equity);
    }
    if (hit) ruined++;
    ends.push(equity);
    if (points) paths.push({ points, hit });
  }
  ends.sort((a, b) => a - b);
  return { ruin: ruined / TRADERS, median: ends[TRADERS >> 1], paths };
}

const W = 640;
const H = 260;
const L = 48;
const R = 12;
const T = 12;
const B = 28;

export default function BlowUp() {
  const [win, setWin] = useState(45);
  const [rr, setRr] = useState(1.3);
  const [risk, setRisk] = useState(5);

  const result = useMemo(() => simulate(win / 100, rr, risk / 100, true), [win, rr, risk]);
  const table = useMemo(
    () => [1, 2, 5, 10].map((rp) => ({ rp, ...simulate(win / 100, rr, rp / 100, false) })),
    [win, rr]
  );

  const expectancy = (win / 100) * rr - (1 - win / 100);
  let message =
    expectancy <= 0
      ? "This setup loses money on average. No position size can fix a strategy with negative expectancy."
      : result.ruin > 0.3
        ? "Too much risk per trade. A normal losing streak can cut your account in half."
        : result.ruin > 0.05
          ? "Risky. Lower the risk per trade and see how fast this number falls."
          : "Survivable. Small risk per trade keeps a losing streak from ending your trading.";
  if (expectancy > 0 && result.ruin > 0.05)
    message += " Notice in the table below: past a point, more risk also shrinks the typical result.";

  let max = 1;
  result.paths.forEach((p) => p.points.forEach((v) => (max = Math.max(max, v))));
  max = Math.min(Math.max(max, 1.5), 20);
  const x = (t: number) => L + ((W - L - R) * t) / TRADES;
  const y = (v: number) => T + (H - T - B) * (1 - Math.min(v, max) / max);
  const gridLines = [0.5, 1, max / 2 > 1.2 ? max / 2 : null, max].filter((v): v is number => v !== null);
  const danger = result.ruin > 0.3;

  return (
    <>
      <InputPanel>
        <RangeField
          id="bu-win"
          label="Win rate"
          display={`${win}%`}
          hint="How many of your trades are winners"
          value={win}
          min={20}
          max={80}
          step={1}
          onChange={setWin}
        />
        <RangeField
          id="bu-rr"
          label="Reward to risk"
          display={`1 : ${rr.toFixed(1)}`}
          hint="Average win ÷ average loss"
          value={rr}
          min={0.5}
          max={4}
          step={0.1}
          onChange={setRr}
        />
        <RangeField
          id="bu-risk"
          label="Risk per trade"
          display={`${risk.toFixed(1)}%`}
          hint="% of account risked on each trade"
          value={risk}
          min={0.5}
          max={20}
          step={0.5}
          onChange={setRisk}
        />
      </InputPanel>

      <div className="min-w-0 space-y-4">
        <div className="on-dark grid gap-4 rounded-[20px] bg-forest p-6 text-white sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
          <div>
            <p className="text-[13px] font-semibold text-white/85">Chance of losing half your account</p>
            <p
              aria-live="polite"
              className={`font-display text-6xl font-extrabold tracking-tight ${danger ? "text-loss" : "text-lime"}`}
            >
              {Math.round(result.ruin * 100)}%
            </p>
          </div>
          <p className="text-on-dark-muted">{message}</p>
        </div>

        <figure className="card p-5">
          <figcaption className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-display text-lg font-bold tracking-tight">
              {SHOWN} of the {TRADERS.toLocaleString("en-IN")} simulated traders
            </span>
            <span className="flex gap-4 text-[13px] text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-loss" /> Lost half or more
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-brand" /> Survived
              </span>
            </span>
          </figcaption>
          <svg viewBox={`0 0 ${W} ${H}`} className="chart mt-3 w-full" role="img" aria-label="Simulated account balances over 200 trades">
            {gridLines.map((v) => (
              <g key={v}>
                <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="var(--line)" />
                <text x={L - 6} y={y(v) + 4} textAnchor="end">
                  {v.toFixed(1)}x
                </text>
              </g>
            ))}
            {[0, 50, 100, 150, 200].map((k) => (
              <text key={k} x={x(k)} y={H - 8} textAnchor={k === 0 ? "start" : k === TRADES ? "end" : "middle"}>
                {k} trades
              </text>
            ))}
            {result.paths.map((p, i) => (
              <polyline
                key={i}
                points={p.points.map((v, t) => `${x(t).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}
                fill="none"
                stroke={p.hit ? "var(--loss)" : "var(--brand)"}
                strokeWidth="1.2"
                opacity=".5"
              />
            ))}
            <line x1={L} x2={W - R} y1={y(0.5)} y2={y(0.5)} stroke="var(--loss)" strokeDasharray="5 4" strokeWidth="1.5" />
            <text x={W - R} y={y(0.5) - 6} textAnchor="end" style={{ fill: "var(--loss)" }}>
              Half your account
            </text>
          </svg>
        </figure>

        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Risk per trade</th>
                <th scope="col">Chance of losing half</th>
                <th scope="col">Typical account after 200 trades</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {table.map((row) => (
                <tr key={row.rp} className={row.rp === risk ? "is-current" : undefined}>
                  <td>{row.rp}%</td>
                  <td>{Math.round(row.ruin * 100)}%</td>
                  <td>{(row.median * 100).toFixed(0)}% of start</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
