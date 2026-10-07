export function inr(value: number, decimals = 0) {
  return (
    "₹" +
    Number(value).toLocaleString("en-IN", {
      maximumFractionDigits: decimals,
      minimumFractionDigits: decimals,
    })
  );
}

/** ₹1.04 Cr / ₹47.2 L style amounts for big numbers. */
export function inrShort(value: number, lakhDecimals = 2) {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(lakhDecimals)} L`;
  return sign + inr(abs);
}

export const NAV = [
  { href: "/#mistakes", label: "Mistakes" },
  { href: "/#rules", label: "Risk rules" },
  { href: "/risk-tools", label: "Risk tools" },
  { href: "/stock-checklist", label: "Stock checklist" },
  { href: "/sip-planner", label: "SIP planner" },
] as const;
