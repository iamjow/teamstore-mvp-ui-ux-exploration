// Active Order Window · per-team-code scheduling helpers (workspace asset 19,
// Epic E+). One store entity, N independent ordering windows — mapped to team
// codes.
import { rTeamCode } from "./roster-org.js";

export const OW_TZS = [
  { value: "America/Los_Angeles", label: "Pacific · PT" },
  { value: "America/Denver", label: "Mountain · MT" },
  { value: "America/Chicago", label: "Central · CT" },
  { value: "America/New_York", label: "Eastern · ET" },
];
export const OW_TZ_SHORT = { "America/Los_Angeles": "PT", "America/Denver": "MT", "America/Chicago": "CT", "America/New_York": "ET" };
export const OW_MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const OW_MONTHS_FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export function owPad(n) { return String(n).padStart(2, "0"); }
export function owToLocal(d) { return d.getFullYear() + "-" + owPad(d.getMonth() + 1) + "-" + owPad(d.getDate()) + "T" + owPad(d.getHours()) + ":" + owPad(d.getMinutes()); }
export function owParse(s) { return s ? new Date(s) : null; }
export function owFmtDate(s) { const d = owParse(s); if (!d || isNaN(d)) return "—"; return OW_MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }
export function owFmtTime(s) {
  const d = owParse(s); if (!d || isNaN(d)) return "";
  let h = d.getHours(); const m = d.getMinutes(); const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12; return h + ":" + owPad(m) + " " + ap;
}
export function owDayDiff(a, b) { return Math.round((b - a) / 86400000); }

// Every team code inside the store — flattened from the shared roster org so the
// list always mirrors My Teams. Read-only here; teams are added on that tab.
export function owTeams(org, store) {
  const out = [];
  ((org && org.groups) || []).forEach((g) => (g.rosters || []).forEach((r) =>
    out.push({ id: r.id, name: r.name, division: g.name, color: g.color || "#3f3f46", players: r.players || 0, code: rTeamCode(r.id) })));
  ((org && org.loose) || []).forEach((r) =>
    out.push({ id: r.id, name: r.name, division: null, color: "#3f3f46", players: r.players || 0, code: rTeamCode(r.id) }));
  if (!out.length) out.push({ id: "store-team", name: (store && (store.teamName || store.storeTitle)) || "Team Roster", division: null, color: "#3f3f46", players: 0, code: rTeamCode((store && store.id) || "store") });
  return out;
}

// Seeded demo schedule: a deliberate mix of closed / active / pending / unset so
// the sequential sort, status pills and validation flags are all exercised.
export const OW_SEED_OFFSETS = [[-34, -6], [-19, 5], [-11, 12], [2, 23], null, [9, 30]];
export function owSeed(teams) {
  const w = {};
  teams.forEach((t, i) => {
    const tz = OW_TZS[i % 4].value;
    const off = OW_SEED_OFFSETS[i % OW_SEED_OFFSETS.length];
    if (!off) { w[t.id] = { start: "", end: "", tz }; return; }
    const s = new Date(2026, 5, 4 + off[0], 9, 0);
    const e = new Date(2026, 5, 4 + off[1], 21, 0);
    w[t.id] = { start: owToLocal(s), end: owToLocal(e), tz };
  });
  return w;
}

export function owStatus(win, today, storeClosed) {
  if (!win || !win.start || !win.end)
    return { key: "unset", label: "Not set", bg: "#fff", color: "#b81d14", ring: "#f3c9c5", dashed: true, sort: 0 };
  const s = owParse(win.start), e = owParse(win.end);
  if (isNaN(s) || isNaN(e) || e <= s)
    return { key: "error", label: "Invalid range", bg: "#fbe3e1", color: "#b81d14", ring: "#f3c9c5", sort: 0 };
  if (storeClosed) return { key: "closed", label: "Closed · store", bg: "#f1f1f3", color: "#6b6b72", ring: "#e4e4e7", sort: 3 };
  if (today < s) return { key: "pending", label: "Pending", bg: "#fdf6e7", color: "#8a5f10", ring: "#efdcae", sort: 2 };
  if (today > e) return { key: "closed", label: "Closed", bg: "#f1f1f3", color: "#6b6b72", ring: "#e4e4e7", sort: 3 };
  return { key: "active", label: "Active", bg: "#e7f5ed", color: "#1f7a44", ring: "#bfe3ce", sort: 1 };
}
