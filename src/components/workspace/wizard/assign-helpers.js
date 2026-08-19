// Flatten selection helpers shared by the roster-assignment variants
// (workspace asset 15).
import { ROSTER_GROUP_SEED, STANDALONE_ROSTER_SEED } from "../roster-seeds.js";

export function assignAllRosterIds() {
  const ids = [];
  ROSTER_GROUP_SEED.forEach((g) => g.rosters.forEach((r) => ids.push(r.id)));
  STANDALONE_ROSTER_SEED.forEach((r) => ids.push(r.id));
  return ids;
}

export function assignRosterLabel(id) {
  for (const g of ROSTER_GROUP_SEED) {
    const r = g.rosters.find((x) => x.id === id);
    if (r) return { name: r.name, group: g.name, color: g.color };
  }
  const l = STANDALONE_ROSTER_SEED.find((x) => x.id === id);
  if (l) return { name: l.name, group: "Standalone", color: "#6b6b72" };
  return null;
}
