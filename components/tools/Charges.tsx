"use client";

import { useState } from "react";
import { inr, inrShort } from "@/lib/format";
import { InputPanel, NumberField, Stat } from "./kit";

/** NSE equity intraday, typical 2026 rates. */
export default function Charges() {
  const [tradeValue, setTradeValue] = useState("100000");
  const [perDay, setPerDay] = useState("5");
  const [days, setDays] = useState("240");
  const [brokerage, setBrokerage] = useState("20");

  const v = Number(tradeValue) || 0;
  const n = Number(perDay) || 0;
  const d = Number(days) || 0;
  const bo = Number(brokerage) || 0;

  const brok = 2 * Math.min(bo, v * 0.0003);
  const stt = v * 0.00025;
  const exch = 2 * v * 0.0000297;
  const sebi = (2 * v * 10) / 1e7;
  const stamp = v * 0.00003;
  const gst = 0.18 * (brok + exch + sebi);
  const total = brok + stt + exch + sebi + stamp + gst;
  const yearly = total * n * d;

  const rows: [string, string, number][] = [
    ["Brokerage", `₹${bo} or 0.03% per order, lower`, brok],
    ["STT", "0.025% on sell", stt],
    ["Exchange fee", "0.00297% (NSE)", exch],
    ["SEBI fee", "₹10 per crore", sebi],
    ["Stamp duty", "0.003% on buy", stamp],
    ["GST", "18% on brokerage and fees", gst],
  ];

  return (
    <>
      <InputPanel>
        <NumberField id="ch-val" label="Value of each trade (₹)" value={tradeValue} onChange={setTradeValue} />
        <NumberField id="ch-n" label="Trades per day" value={perDay} onChange={setPerDay} step={1} />
        <NumberField id="ch-days" label="Trading days a year" value={days} onChange={setDays} step={1} />
        <NumberField id="ch-brok" label="Brokerage per order (₹)" value={brokerage} onChange={setBrokerage} />
      </InputPanel>
      <div className="min-w-0 space-y-4">
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Stat
            tone="loss"
            label="Charges in a year"
            value={inrShort(yearly)}
            note={`${(n * d).toLocaleString("en-IN")} trades a year`}
          />
          <Stat label="Per trade (buy + sell)" value={inr(total, 2)} />
          <Stat label="Per month" value={inrShort(yearly / 12)} />
          <Stat
            label="Break-even move"
            value={v ? `${((total / v) * 100).toFixed(3)}%` : "–"}
            note="price must move this much just to cover costs"
          />
        </div>
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Charge</th>
                <th scope="col">Rate used</th>
                <th scope="col" className="!text-right">
                  Per trade
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, rate, amount]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td className="font-mono text-sm text-muted">{rate}</td>
                  <td className="text-right font-mono">{inr(amount, 2)}</td>
                </tr>
              ))}
              <tr className="is-current">
                <td>Total</td>
                <td />
                <td className="text-right font-mono">{inr(total, 2)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted">
          Uses typical NSE equity intraday rates in 2026. Brokers and rates differ, so check your broker&apos;s charges
          page. Income tax on profits is not included.
        </p>
      </div>
    </>
  );
}
