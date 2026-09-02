// Cross-store orders flattening (workspace asset 13b).
import { makeOrdersDataset } from "./orders-dataset.js";

// Flatten the per-store demo datasets into a single cross-store view.
export function buildCrossStoreOrders(stores) {
  const seeded = stores.filter((s) => s.seeded);
  const all = [];
  const pendingGroups = [];
  seeded.forEach((store, si) => {
    const ds = makeOrdersDataset(store);
    const merged = [
      ...(ds.myOrders || []).map((o) => ({ ...o, orderType: "my" })),
      ...(ds.fanOrders || []).map((o) => ({ ...o, orderType: "fan" })),
    ].slice(0, 4);
    merged.forEach((o) => all.push({ ...o, __store: store, organization: store.teamName || store.storeTitle }));
    // One pending group per store (rotate PMP / BLB for variety).
    const grp = (ds.pending || [])[si % Math.max((ds.pending || []).length, 1)];
    if (grp) pendingGroups.push({ ...grp, __store: store });
  });
  return { all, pendingGroups };
}
