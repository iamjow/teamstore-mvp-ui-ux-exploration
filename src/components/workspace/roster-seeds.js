// Roster seed data + helpers (originally defined in workspace asset 19;
// converted early because the wizard's roster-assignment components consume
// them). STANDALONE_ROSTER_SEED is intentionally mutable — TeamAssignPrompt
// pushes newly created teams into it, exactly like the original.
export function rInitials(name) { const w = String(name || "").trim().split(/\s+/).filter((x) => /[a-z0-9]/i.test(x)); if (w.length === 0) return "?"; if (w.length === 1) return w[0].slice(0, 2).toUpperCase(); return (w[0][0] + w[1][0]).toUpperCase(); }

// Jazz Bantum Boys Basketball — a 20-team youth league across 5 cities
// (4 age-division teams per city).
export const ROSTER_GROUP_SEED = [
  { id: "sf", name: "Lone Peak", sport: "Boys Basketball", color: "#7c1d2b", rosters: [
    { id: "sf-8", name: "8U Boys Basketball", division: "8U", players: 11 },
    { id: "sf-10", name: "10U Boys Basketball", division: "10U", players: 11 },
    { id: "sf-12", name: "12U Boys Basketball", division: "12U", players: 11 },
    { id: "sf-14", name: "14U Boys Basketball", division: "14U", players: 11 }] },
  { id: "af", name: "Corner Canyon", sport: "Boys Basketball", color: "#1e3a6e", rosters: [
    { id: "af-8", name: "8U Boys Basketball", division: "8U", players: 10 },
    { id: "af-10", name: "10U Boys Basketball", division: "10U", players: 9 },
    { id: "af-12", name: "12U Boys Basketball", division: "12U", players: 10 },
    { id: "af-14", name: "14U Boys Basketball", division: "14U", players: 10 }] },
  { id: "pg", name: "Farmington", sport: "Boys Basketball", color: "#1f5c3a", rosters: [
    { id: "pg-8", name: "8U Boys Basketball", division: "8U", players: 11 },
    { id: "pg-10", name: "10U Boys Basketball", division: "10U", players: 10 },
    { id: "pg-12", name: "12U Boys Basketball", division: "12U", players: 10 },
    { id: "pg-14", name: "14U Boys Basketball", division: "14U", players: 11 }] },
  { id: "or", name: "Lehi", sport: "Boys Basketball", color: "#4a2367", rosters: [
    { id: "or-8", name: "8U Boys Basketball", division: "8U", players: 11 },
    { id: "or-10", name: "10U Boys Basketball", division: "10U", players: 10 },
    { id: "or-12", name: "12U Boys Basketball", division: "12U", players: 11 },
    { id: "or-14", name: "14U Boys Basketball", division: "14U", players: 11 }] },
  { id: "pv", name: "Skyridge", sport: "Boys Basketball", color: "#b4531a", rosters: [
    { id: "pv-8", name: "8U Boys Basketball", division: "8U", players: 11 },
    { id: "pv-10", name: "10U Boys Basketball", division: "10U", players: 11 },
    { id: "pv-12", name: "12U Boys Basketball", division: "12U", players: 11 },
    { id: "pv-14", name: "14U Boys Basketball", division: "14U", players: 11 }] }];

export const STANDALONE_ROSTER_SEED = [
  { id: "loose-coaches", name: "Coaches & Staff", players: 12 },
  { id: "loose-allstars", name: "Tournament All-Stars", players: 15 }];
