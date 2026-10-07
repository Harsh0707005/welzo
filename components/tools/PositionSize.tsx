"use client";

import { useState } from "react";
import { inr, inrShort } from "@/lib/format";
import { InputPanel, Note, NumberField, Stat } from "./kit";

export default function PositionSize() {
  const [capital, setCapital] = useState("200000");
  const [riskPct, setRiskPct] = useState("1");
  const [entry, setEntry] = useState("500");
  const [stop, setStop] = useState("485");

  const cap = Number(capital) || 0;
  const risk = (Number(riskPct) || 0) / 100;
  const en = Number(entry) || 0;
  const st = Number(stop) || 0;
  const perShare = Math.abs(en - st);
  const valid = cap > 0 && en > 0 && perShare > 0;

  let qty = 0;
  let capped = false;
  if (valid) {
    qty = Math.floor((cap * risk) / perShare);
    if (qty * en > cap) {
      qty = Math.floor(cap / en);
      capped = true;
    }
  }
  const isLong = st < en;
  const target = isLong ? en + 2 * perShare : en - 2 * perShare;
  const streakLoss = Math.round((1 - Math.pow(1 - risk, 10)) * 100);

  let note: { tone: "ok" | "warn"; text: string };
  if (!valid) note = { tone: "warn", text: "Enter capital, entry and a stop-loss different from the entry." };
  else if (qty === 0)
    note = { tone: "warn", text: "Your stop is too far away for this risk budget. Skip the trade or find a tighter setup." };
  else if (capped)
    note = {
      tone: "warn",
      text: "Full size would need more than your capital. We capped it at your capital. Don’t borrow to fill the gap.",
    };
  else if (risk > 0.02)
    note = {
      tone: "warn",
      text: `You’re risking more than 2% per trade. A losing streak of 10 would cost over ${streakLoss}% of your account.`,
    };
  else
    note = {
      tone: "ok",
      text: `Stop-loss is ${((perShare / en) * 100).toFixed(2)}% away from entry. Ten losses in a row would cost about ${streakLoss}% of your account. Survivable.`,
    };

  return (
    <>
      <InputPanel>
        <NumberField id="ps-cap" label="Trading capital (₹)" value={capital} onChange={setCapital} />
        <NumberField id="ps-risk" label="Risk per trade (% of capital)" value={riskPct} onChange={setRiskPct} step={0.1} />
        <NumberField id="ps-entry" label="Entry price (₹)" value={entry} onChange={setEntry} />
        <NumberField id="ps-stop" label="Stop-loss price (₹)" value={stop} onChange={setStop} />
      </InputPanel>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Stat
            tone="hero"
            label="Buy this many shares"
            value={valid ? qty.toLocaleString("en-IN") : "–"}
            note={valid ? (isLong ? "Long trade" : "Short trade") : undefined}
          />
          <Stat
            label="Max loss if stop hits"
            value={valid ? inr(qty * perShare) : "–"}
            note={valid ? `${((qty * perShare * 100) / cap).toFixed(2)}% of capital` : undefined}
          />
          <Stat
            label="Position value"
            value={valid ? inrShort(qty * en) : "–"}
            note={valid ? `${((qty * en * 100) / cap).toFixed(0)}% of capital` : undefined}
          />
          <Stat
            label="Target for 1:2 reward"
            value={valid ? inr(target, 2) : "–"}
            valueClassName="!text-brand-ink"
            note={valid ? `Gain ${inr(qty * perShare * 2)} if reached` : undefined}
          />
        </div>
        <Note tone={note.tone}>{note.text}</Note>
      </div>
    </>
  );
}
