// Tab badge persistence (workspace asset 19). Red "needs attention" badges on
// the dashboard tabs; dismissal is per-store and persisted to localStorage.
const BADGE_KEY = "prolook_tab_badges_v1";

export function loadBadgeState(storeId) {
  try {
    const all = JSON.parse(localStorage.getItem(BADGE_KEY) || "{}");
    return all[storeId] || {};
  } catch (e) { return {}; }
}

export function saveBadgeState(storeId, state) {
  try {
    const all = JSON.parse(localStorage.getItem(BADGE_KEY) || "{}");
    all[storeId] = state;
    localStorage.setItem(BADGE_KEY, JSON.stringify(all));
  } catch (e) {}
}
