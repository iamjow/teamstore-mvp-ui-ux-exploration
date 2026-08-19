// Reports-tab constants + helpers (workspace asset 19).
export const REP_INK = "#0e0e10";
export const REP_MUTED = "#6b6b72";
export const REP_LINE = "#ececf0";
export const REP_RED = "#e1251b";
export const REP_GREEN = "#1f9d55";

export function repFmt(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}
export function repFmtK(n) {
  if (n >= 1000) return "$" + (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "K";
  return "$" + Math.round(n);
}

// Deterministic monthly profit series that builds to a clean trend.
export function buildProfit(total) {
  const weights = [0.6, 0.8, 1.1, 0.7, 0.9, 1.2, 1.35, 1.5, 1.0, 1.15, 1.3, 1.05];
  const wsum = weights.reduce((a, b) => a + b, 0);
  const now = new Date();
  return weights.map((w, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (11 - i), 1);
    return { month: d.toLocaleDateString("en-US", { month: "short" }), profit: Math.round((total * w) / wsum), current: i === 11 };
  });
}

// ── Fundraising Report ──
export const FR_GREEN = "#6cbd45";
export const FR_GREEN_HOVER = "#5faf3a";

export function frMoney(n) {
  return "$" + (Math.round(n * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function frShortDate(d) {
  const dt = d instanceof Date ? d : new Date(d);
  const p = (n) => String(n).padStart(2, "0");
  return `${p(dt.getMonth() + 1)}/${p(dt.getDate())}/${String(dt.getFullYear()).slice(2)}`;
}
export function frLongDate(d) {
  const dt = d instanceof Date ? d : new Date(d);
  const p = (n) => String(n).padStart(2, "0");
  return `${p(dt.getMonth() + 1)}/${p(dt.getDate())}/${dt.getFullYear()}`;
}

// Internal helper — produces a "$min - $max" string for a given size, used when
// snapshotting bundle pricing.
export function rangePart(items, size) {
  const vals = items
    .map((p) => parseFloat(p?.pricing?.[size]?.retail))
    .filter((v) => !isNaN(v));
  if (vals.length === 0) return "—";
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  if (min === max) return min.toFixed(2);
  return `${min.toFixed(2)} - ${max.toFixed(2)}`;
}

export function formatStoreDate(iso) {
  if (!iso) return "—";
  // Accept "YYYY-MM-DD" → "MM/DD/YYYY"
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (m) return `${m[2]}/${m[3]}/${m[1]}`;
  return iso;
}
