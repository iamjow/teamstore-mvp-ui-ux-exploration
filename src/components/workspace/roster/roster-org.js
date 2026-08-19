// Shared roster-org state + helpers (workspace asset 19) — the Rosters tab
// and the Settings manager mapping read/write the same org object.
import { ROSTER_GROUP_SEED, STANDALONE_ROSTER_SEED } from "../roster-seeds.js";
import { TEAMS_ONLY_GROUP_SEED, WASATCH_BANK_SEED, BAYSHORE_BANK_SEED } from "../roster-bank-seeds.js";

export const ROSTER_BRAND_COLORS = ["#7c1d2b", "#1e3a6e", "#1f5c3a", "#4a2367", "#b4531a", "#0f6e6e", "#8a3a12", "#2f3a8f"];

export function rHexToRgb(h) { h = String(h || "").replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
export function rTint(h, a) { const [r, g, b] = rHexToRgb(h); return `rgba(${r},${g},${b},${a})`; }

export function groupPlayerCount(g) { return g.rosters.reduce((n, r) => n + (r.players || 0), 0); }

// Deterministic, human-readable team code per group (e.g. "RT47A") — stable across renders.
export function rTeamCode(seed) {
  let h = 5381; const s = String(seed || "");
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  const L = "ABCDEFGHJKMNPQRSTUVWXYZ";
  return L[h % 23] + L[(h >>> 5) % 23] + String(10 + ((h >>> 10) % 90)) + L[(h >>> 17) % 23];
}

export const MANAGER_SEED = {
  "sf": { firstName: "Marcus", lastName: "Whitfield", name: "Marcus Whitfield", email: "marcus.w@jazzbantum.org", phone: "(480) 555-0132", address: "1420 E Highland Dr, Draper, UT 84020" },
  "af": { firstName: "Denise", lastName: "Alvarez", name: "Denise Alvarez", email: "denise.a@jazzbantum.org", phone: "(480) 555-0148", address: "883 Canyon View Rd, Sandy, UT 84094" },
  "pg": { name: "", email: "", phone: "" },
  "or": { firstName: "Terrence", lastName: "Cole", name: "Terrence Cole", email: "terrence.c@jazzbantum.org", phone: "(480) 555-0175", address: "2210 N Center St, Lehi, UT 84043" },
  "pv": { name: "", email: "", phone: "" },
};
// Individual team (roster) overrides — assigning at the team level does NOT
// require the rest of the group to be assigned.
export const TEAM_MANAGER_SEED = {
  "sf-14": { firstName: "Rico", lastName: "DiBiase", name: "Rico DiBiase", email: "rico.d@jazzbantum.org", phone: "(480) 555-0166", address: "77 W Vine St, Murray, UT 84107" },
  "pg-8": { firstName: "Renee", lastName: "Park", name: "Renee Park", email: "renee.p@jazzbantum.org", phone: "(480) 555-0210", address: "512 S 900 E, Farmington, UT 84025" },
};

export function makeBankSeed(singleMode, startEmpty) {
  if (startEmpty) return {};
  const seed = (p) => [
    // Pre-grouped by shared contact email — includes a WRONG merge (Ellie is
    // Mason's sibling on the family email) for the split demo.
    { id: p + "-bz1", committed: false, captures: [
      { id: p + "-c1", player: "Mason Rivera", nameOnJersey: "Rivera", jersey: "23", size: "YM", item: "Home Game Jersey", tier: "team-required", email: "rivera.family@gmail.com", phone: "(385) 555-0114", address: "1180 Fox Hollow Ln, Draper, UT 84020", order: "435AFHSPY4D91", date: "Jul 21, 2026" },
      { id: p + "-c2", player: "Mason Rivera", nameOnJersey: "Rivera", jersey: "23", size: "YM", item: "Home Game Shorts", tier: "team-required", email: "rivera.family@gmail.com", phone: "(385) 555-0114", address: "1180 Fox Hollow Ln, Draper, UT 84020", order: "435AFHSPY4D91", date: "Jul 21, 2026" },
      { id: p + "-c3", player: "Ellie Rivera", nameOnJersey: "E. Rivera", jersey: "15", size: "YS", item: "Home Game Jersey", tier: "team-required", email: "rivera.family@gmail.com", phone: "(385) 555-0114", address: "1180 Fox Hollow Ln, Draper, UT 84020", order: "435AFHSPY4D92", date: "Jul 22, 2026" }] },
    // "Jonathan" vs "Jon" under different emails — the merge demo.
    { id: p + "-bz2", committed: false, captures: [
      { id: p + "-c4", player: "Jonathan Pruitt", nameOnJersey: "Pruitt", jersey: "4", size: "YL", item: "Away Game Jersey", tier: "team-required", email: "j.pruitt.home@gmail.com", phone: "(801) 555-0177", address: "44 S Cedar St, Lehi, UT 84043", order: "435AFHSPY4D93", date: "Jul 23, 2026" }] },
    { id: p + "-bz3", committed: false, captures: [
      { id: p + "-c5", player: "Jon Pruitt", nameOnJersey: "Pruitt", jersey: "4", size: "YL", item: "Team Warm-Up Hoodie", tier: "team-supplied", email: "jpruitt@velocityhvac.com", phone: "(801) 555-0142", address: "PO Box 210, Lehi, UT 84043", order: "435AFHSPY4D94", date: "Jul 24, 2026" }] },
    // Claims #15 — conflicts with Ellie's uncommitted capture above.
    { id: p + "-bz4", committed: false, captures: [
      { id: p + "-c6", player: "Ava Chen", nameOnJersey: "Chen", jersey: "15", size: "YM", item: "Home Game Jersey", tier: "team-required", email: "chenfam@yahoo.com", phone: "(385) 555-0163", address: "2210 E Aspen Way, Sandy, UT 84094", order: "435AFHSPY4D95", date: "Jul 25, 2026" }] }];
  // Live captures written by the storefront prototype's consent-gated checkout
  // (same-origin localStorage bridge) land alongside the seeded clusters.
  const liveFor = (prefix) => {
    let raw = [];
    try { raw = JSON.parse(localStorage.getItem("prolook_bank_captures_v1") || "[]"); } catch (e) {}
    if (!Array.isArray(raw)) raw = [];
    return raw.map((c, i) => ({
      id: prefix + "-live-" + (c.id || i), committed: false,
      captures: (c.items || []).map((it, j) => ({
        id: prefix + "-live-" + (c.id || i) + "-" + j, player: c.player || "Unknown player",
        nameOnJersey: it.nameOnJersey || "", jersey: String(it.jersey || ""), size: it.size || "",
        item: it.item || "Team item", tier: it.tier || "team-required",
        email: c.email || "", phone: c.phone || "", address: c.address || "",
        order: c.order || "", date: c.date || "" })),
    })).filter((cl) => cl.captures.length);
  };
  return singleMode
    ? { "single-roster": [...seed("single"), ...liveFor("single")] }
    : { "sf-8": [...seed("sf8"), ...liveFor("sf8")] };
}

export function makeRosterOrg(store, startEmpty) {
  const singleMode = (store && store.storeType) === "single";
  const singleName = (store && (store.teamName || store.storeTitle)) || "Team Roster";
  const profile = store && store.rosterProfile;
  if (!singleMode && !startEmpty && profile === "teams-only") {
    // Team mapping complete, zero rosters — the bank back-fills every team.
    const groups = TEAMS_ONLY_GROUP_SEED.map((g) => ({ ...g, rosters: g.rosters.map((r) => ({ ...r })) }));
    const modes = {}; groups.forEach((g) => { modes[g.id] = "league"; });
    return { groups, loose: [], managers: {}, modes, bank: JSON.parse(JSON.stringify(WASATCH_BANK_SEED)) };
  }
  if (!singleMode && !startEmpty && profile === "unstructured") {
    // No teams, no rosters — captures wait store-wide under "__store".
    return { groups: [], loose: [], managers: {}, modes: {}, bank: JSON.parse(JSON.stringify(BAYSHORE_BANK_SEED)) };
  }
  const groups = singleMode || startEmpty ? [] : ROSTER_GROUP_SEED.map((g) => ({ ...g, rosters: g.rosters.map((r) => ({ ...r })) }));
  const loose = singleMode ? [{ id: "single-roster", name: singleName, players: startEmpty ? 0 : 18 }]
    : startEmpty ? [] : STANDALONE_ROSTER_SEED.map((r) => ({ ...r }));
  const managers = {}, modes = {};
  if (!singleMode && !startEmpty) {
    groups.forEach((g) => {
      managers[g.id] = { ...(MANAGER_SEED[g.id] || { name: "", email: "", phone: "" }) };
      g.rosters.forEach((r) => { if (TEAM_MANAGER_SEED[r.id]) managers[r.id] = { ...TEAM_MANAGER_SEED[r.id] }; });
      // Per-group fulfillment mode: two modes only (flattened structure):
      // league-level or individual teams.
      modes[g.id] = g.rosters.some((r) => TEAM_MANAGER_SEED[r.id]) ? "teams" : "league";
    });
  }
  return { groups, loose, managers, modes, bank: makeBankSeed(singleMode, startEmpty) };
}

export function leagueManagerName(store) { return (store && (store.shipName || store.teamName)) || "League Manager"; }

// Roster field validation: phone must be a 10-digit US number; email a basic
// valid address. Both are optional, but if entered they must be well-formed.
export function formatPhone(raw) {
  const d = String(raw || "").replace(/\D/g, "").slice(0, 10);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
export function phoneDigits(v) { return String(v || "").replace(/\D/g, ""); }
export function isValidPhone(v) { return phoneDigits(v).length === 10; }
export function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim()); }

// Jersey number is optional (Roster spec #12) but, when present, must be 0–99
// and unique on the roster. Returns the colliding player, or null.
export function rosterNumberConflict(number, existing, selfId) {
  const n = String(number || "").trim();
  if (!n) return null;
  return (existing || []).find((p) => p.id !== selfId && String(p.number || "").trim() === n) || null;
}

// A manager entry is submit-ready only when it has a full name, valid email,
// 10-digit phone, and a street address (required for order fulfillment).
export function managerComplete(m) {
  if (!m) return false;
  const hasName = (m.firstName && m.lastName) || m.name;
  return !!(hasName && isValidEmail(m.email) && isValidPhone(m.phone) && String(m.address || "").trim());
}

// Effective manager for a roster: team manager (in teams mode) → group manager
// (in group mode) → league manager (league mode / standalone fallback).
export function effectiveManagerFor(org, store, groupId, rosterId) {
  const managers = (org && org.managers) || {}, modes = (org && org.modes) || {};
  const league = { name: leagueManagerName(store), email: (store && store.email) || "", phone: (store && store.phone) || "", src: "league" };
  if (groupId) {
    const mode = modes[groupId] || "league";
    if (mode === "teams") {
      const t = managers[rosterId];
      if (t && t.name) return { ...t, src: "team" };
      return { name: "", email: "", phone: "", src: "unassigned" };
    }
    return league;
  } else if (rosterId) {
    const t = managers[rosterId];
    if (t && t.name) return { ...t, src: "team" };
  }
  return league;
}

// Freight gate: given a roster-org and a pending shipping container key,
// report what blocks submission. Returns null when fully resolved.
export function freightGateFor(org, store, shippingGroup) {
  if (!org || (store && store.storeType) === "single") return null;
  const key = String(shippingGroup || "").toLowerCase();
  const g = (org.groups || []).find((x) => x.id.toLowerCase() === key);
  if (!g) return null; // standalone rosters route to the league manager
  const mode = (org.modes || {})[g.id] || "league";
  const managers = org.managers || {};
  if (mode === "teams") {
    const missing = g.rosters.filter((r) => !managerComplete(managers[r.id]));
    if (missing.length) return { kind: "teams", group: g, missing };
  }
  return null;
}

// ── Bank-zone cluster helpers ──
export function bzTierBadge(tier) {
  return tier === "team-supplied"
    ? { label: "Team Supplied", color: "#2944a8", bg: "#eef1fb" }
    : { label: "Team Required", color: "#b81d14", bg: "#fdecea" };
}
export function bzClusterJersey(cl) { const c = cl.captures.find((x) => x.jersey); return c ? String(c.jersey) : ""; }
export function bzClusterName(cl) { return (cl.captures[0] && cl.captures[0].player) || "Unknown player"; }
export function bzSignals(cl) {
  if (cl.captures.length < 2) return null;
  const same = (k) => cl.captures.every((c) => c[k] && c[k] === cl.captures[0][k]);
  if (same("email")) return "same contact email";
  if (same("phone")) return "same phone";
  if (same("address")) return "same shipping address";
  return "similar player name";
}
export function bzToPlayer(cl, jersey) {
  const c0 = cl.captures[0];
  const parts = String(c0.player || "").trim().split(/\s+/);
  const first = parts[0] || "", last = parts.slice(1).join(" ");
  return { id: "bank-" + cl.id + "-" + Date.now(), first, last, number: jersey, nameOnJersey: c0.nameOnJersey || last || first, email: c0.email || "", phone: c0.phone || "", associatedEmails: [], shippingAddress: c0.address || "", addressFromCheckout: true };
}
