// Bundle pricing model (workspace asset 21).
// Mirrors the individual-item model one level up: members’ base cost + dealer
// profit + team profit (+ fundraising when the store allows it) is what the
// shopper pays. Precedence follows the item model, which has exactly one profit
// set per priced thing: the bundle’s own profit REPLACES the summed per-member
// profit on the bundle line. Per-member profit still governs an item sold alone.
// One profit set for the whole bundle — base cost is what varies by size, the
// profit doesn’t, so the item model’s per-size rows collapse to a single set.
import { defaultPricing } from "../product-config/product-photos.js";

export function defaultBundleProfit() {
  return { dealerUnit: "$", dealer: "10.00", teamUnit: "$", team: "5.00", fundUnit: "$", fund: "0.00" };
}
export function bnum(v) { const n = parseFloat(v); return isNaN(n) ? 0 : n; }
export function bmoney(v) { return "$" + v.toFixed(2); }
export function brange(s) { return s.lo === s.hi ? bmoney(s.lo) : bmoney(s.lo) + " – " + bmoney(s.hi); }

// One size’s derived numbers. All-Items → a single combined price;
// Choice → one price per option (the shopper buys exactly one member).
export function bundleSizeMath(items, pricings, profit, size, bundleType, fundOn) {
  const bases = items.map((it) => bnum(((pricings || {})[it.id] || it.pricing || defaultPricing())[size]?.base));
  if (bases.length === 0) return null;
  const combos = bundleType === "choice" ? bases : [bases.reduce((a, b) => a + b, 0)];
  const p = profit || defaultBundleProfit();
  const amt = (unit, val, base) => unit === "%" ? base * bnum(val) / 100 : bnum(val);
  const rows = combos.map((base) => {
    const dealer = amt(p.dealerUnit, p.dealer, base);
    const team = amt(p.teamUnit, p.team, base);
    const fund = fundOn ? amt(p.fundUnit, p.fund, base) : 0;
    return { base, dealer, team, fund, customer: base + dealer + team + fund };
  });
  const span = (k) => ({ lo: Math.min.apply(null, rows.map((r) => r[k])), hi: Math.max.apply(null, rows.map((r) => r[k])) });
  return { rows, base: span("base"), dealer: span("dealer"), team: span("team"), fund: span("fund"), customer: span("customer") };
}
// Card snapshot — the catalog card’s "from $X" reads the low end of this.
export function bundleCardPricing(items, pricings, profit, bundleType, supplied, fundOn) {
  const one = (size) => {
    if (supplied) return "0.00";
    const m = bundleSizeMath(items, pricings, profit, size, bundleType, fundOn);
    if (!m) return "—";
    return m.customer.lo === m.customer.hi
      ? m.customer.lo.toFixed(2)
      : m.customer.lo.toFixed(2) + " - " + m.customer.hi.toFixed(2);
  };
  return { youth: { retail: one("youth") }, adult: { retail: one("adult") } };
}

// Helper used by ProductCard to compute price range.
export function bundlePriceRange(items, size) {
  const vals = items
    .map((p) => parseFloat(p?.pricing?.[size]?.retail))
    .filter((v) => !isNaN(v));
  if (vals.length === 0) return "—";
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  if (min === max) return `$${min.toFixed(2)}`;
  return `$${min.toFixed(2)} - $${max.toFixed(2)}`;
}
