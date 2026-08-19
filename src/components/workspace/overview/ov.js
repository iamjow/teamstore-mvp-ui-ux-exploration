// Shared Overview constants + helpers (workspace asset 13).
export const OV_INK = "#0e0e10";
export const OV_MUTED = "#6b6b72";
export const OV_LINE = "#ececf0";
export const OV_RED = "#e1251b";
export const OV_GREEN = "#1f9d55";

export function ovFmt(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}
export function ovFmtK(n) {
  if (n >= 1000) return "$" + (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "K";
  return "$" + Math.round(n);
}

// Deterministic revenue series near `total` for a given time scale:
// "day" (last 14 days), "month" (trailing 9 months), or "year" (last 4 years).
export function buildRevenueSeries(total, scale) {
  if (scale === "day") {
    const days = 14;
    const now = new Date();
    const daily = total / 30; // approx daily run-rate
    const out = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const w = 0.55 + 0.9 * Math.abs(Math.sin((d.getDate() + d.getMonth() * 3) * 1.3));
      out.push({
        label: d.toLocaleDateString("en-US", { month: "numeric", day: "numeric" }),
        revenue: Math.round(daily * w),
      });
    }
    return out;
  }
  if (scale === "year") {
    const nowY = new Date().getFullYear();
    const factors = [0.42, 0.61, 0.78, 1.0]; // growth curve into the current year
    const annual = total * 12; // annualized run-rate
    return factors.map((f, i) => ({
      label: String(nowY - (factors.length - 1) + i),
      revenue: Math.round(annual * f),
      current: i === factors.length - 1,
    }));
  }
  // month (default) — trailing 12 months ending in the current month.
  const weights = [0.6, 0.8, 1.1, 0.7, 0.9, 1.2, 1.35, 1.5, 1.0, 1.15, 1.3, 1.05];
  const wsum = weights.reduce((a, b) => a + b, 0);
  const now = new Date();
  return weights.map((w, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (11 - i), 1);
    return { label: d.toLocaleDateString("en-US", { month: "short" }), revenue: Math.round((total * w) / wsum), current: i === 11 };
  });
}

export function fmtWindowDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
