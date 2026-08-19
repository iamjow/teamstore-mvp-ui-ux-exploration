// Roster player-table constants + Team Gear demo catalog (workspace asset 19).
export const ROSTER_COLS = "44px 1.5fr .8fr 1.2fr 1.4fr 1.1fr 1.2fr 56px";
// Direct-to-Home Delivery stores expose an extra Player Address column (Epic 3),
// so the grid gains one track between Phone and the row-actions cell.
export const ROSTER_COLS_HOME = "44px 1.3fr .66fr 1fr 1.25fr 1fr 1.5fr 1.1fr 56px";

export const ROSTER_SORT_OPTIONS = ["Name (A-Z)", "Name (Z-A)", "Number (low to high)", "Number (high to low)"];

// ─────────── Team Gear (roster column + drawer) ───────────
// Team Required / Team Supplied items assigned to the roster. Pulled from the
// store's products when configured; falls back to a demo catalog.
export const DEFAULT_TEAM_GEAR = [
  { id: "tg-1", title: "HOME GAME JERSEY", setting: "team-required", price: 65 },
  { id: "tg-2", title: "HOME GAME SHORTS", setting: "team-required", price: 65 },
  { id: "tg-3", title: "AWAY GAME JERSEY", setting: "team-required", price: 65 },
  { id: "tg-4", title: "AWAY GAME SHORTS", setting: "team-required", price: 58 },
  { id: "tg-5", title: "TEAM WARM-UP HOODIE", setting: "team-supplied", price: 0 },
];
export function teamGearCatalog(store) {
  const fromStore = (store?.products || [])
    .filter((p) => p.teamSetting === "team-required" || p.teamSetting === "team-supplied")
    .map((p, i) => ({
      id: p.id || `p-${i}`,
      title: String(p.title || "Team Item").toUpperCase(),
      setting: p.teamSetting,
      price: typeof p.adult === "number" ? p.adult : 65,
    }));
  return fromStore.length ? fromStore : DEFAULT_TEAM_GEAR;
}
// Deterministic demo mix per player — some complete, some partial, some none.
export function playerTeamGear(player, store) {
  const catalog = teamGearCatalog(store);
  const seed = (parseInt(player.number, 10) || 0) +
    String(player.first || "").length * 3 + String(player.last || "").length;
  const orderedCount = seed % (catalog.length + 1);
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const statuses = ["delivered", "shipped", "artwork-production", "order-confirmed"];
  const dates = ["Jan 10, 2026", "Jan 14, 2026", "Feb 2, 2026", "Feb 9, 2026"];
  const items = catalog.map((g, i) => i < orderedCount ? {
    ...g, ordered: true,
    size: sizes[(seed + i) % sizes.length], qty: 1,
    orderNumber: "435AFHSPY4D" + (90 + ((seed + i) % 10)),
    orderDate: dates[(seed + i) % dates.length],
    status: statuses[(seed + i) % statuses.length],
  } : { ...g, ordered: false });
  return { items, orderedCount, total: catalog.length };
}
