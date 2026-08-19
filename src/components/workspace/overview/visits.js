// Frequently Visited tracking (workspace asset 13). One-click shortcuts to
// the stores this rep actually opens, ranked by visit count with recency
// breaking ties. Recorded in localStorage on every store open — no rep-side
// curation, nothing to set up.
const VISITS_KEY = "prolook_store_visits_v1";

export function readStoreVisits() {
  try { return JSON.parse(localStorage.getItem(VISITS_KEY) || "{}") || {}; } catch (e) { return {}; }
}

export function recordStoreVisit(id) {
  if (!id) return;
  try {
    const v = readStoreVisits();
    const cur = v[id] || { n: 0, ts: 0 };
    v[id] = { n: cur.n + 1, ts: Date.now() };
    localStorage.setItem(VISITS_KEY, JSON.stringify(v));
  } catch (e) {}
}

// Demo history, so the shelf reflects a rep mid-season on first load. Real
// visits accumulate on top of these counts.
const SEED_VISITS = [24, 19, 15, 9, 6, 4];

export function rankFrequentStores(stores, visits) {
  return stores
    .map((s, i) => {
      const rec = visits[s.id];
      const seeded = s.seeded ? SEED_VISITS[i % SEED_VISITS.length] : 0;
      return { store: s, n: seeded + (rec ? rec.n : 0), ts: rec ? rec.ts : 0 };
    })
    .filter((r) => r.n > 0)
    .sort((a, b) => (b.n - a.n) || (b.ts - a.ts))
    .slice(0, 5);
}

export function visitLabel(r) {
  if (!r.ts) return r.n + " visits";
  const days = Math.floor((Date.now() - r.ts) / 86400000);
  const when = days <= 0 ? "today" : days === 1 ? "yesterday" : new Date(r.ts).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return r.n + " visits · " + when;
}
