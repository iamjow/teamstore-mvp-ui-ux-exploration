// All Orders option lists + sort/filter helpers (workspace asset 22).
// Verbatim Figma option lists.
export const ALL_ORDERS_SORT_OPTIONS = [
{ id: "none", label: "None" },
{ id: "organization", label: "Organization" },
{ id: "factoryOrderNum", label: "Factory Order #" },
{ id: "webOrderNum", label: "Web Order #" },
{ id: "cartName", label: "Cart Name" },
{ id: "product", label: "Product" },
{ id: "shipTo", label: "Ship To" },
{ id: "rep", label: "Rep" },
{ id: "sport", label: "Sport" },
{ id: "quantity", label: "Quantity" },
{ id: "shippingGroup", label: "Shipping Group" },
{ id: "dueDate", label: "Due/Ship Date" },
{ id: "tempShipDate", label: "Temporary Ship Date" },
{ id: "status", label: "Status" }];

export const ALL_ORDERS_FILTER_OPTIONS = [
{ id: "none", label: "None" },
{ id: "rework", label: "Rework Needed" },
{ id: "submitted", label: "Submitted" },
{ id: "order-confirmed", label: "Order Confirmed" },
{ id: "artwork-production", label: "Artwork Production" },
{ id: "factory-production", label: "Factory Production" },
{ id: "deleted", label: "Deleted" },
{ id: "ontime", label: "Due/Ship - On Time" },
{ id: "early", label: "Due/Ship - Early" },
{ id: "late", label: "Due/Ship - Late" },
{ id: "shipped", label: "Shipped" },
{ id: "delivered", label: "Delivered" }];

// MM/DD/YYYY → epoch ms (0 when absent) for date sorting / range filters.
export function parseOrderDate(s) {
  if (!s) return 0;
  const [m, d, y] = String(s).split("/").map(Number);
  return new Date(y, (m || 1) - 1, d || 1).getTime();
}

// Lateness bucket for the Due/Ship filter options, derived from status
// (mirrors DueDateCell's overdue logic).
export function dueShipBucket(o) {
  if (o.status === "artwork-production" || o.status === "on-hold") return "late";
  if (o.status === "factory-production") return "early";
  return "ontime";
}

export function orderMatchesFilter(o, filter) {
  switch (filter) {
    case "none": return true;
    case "rework": return o.status === "on-hold";
    case "deleted": return false;
    case "ontime": case "early": case "late": return dueShipBucket(o) === filter;
    default: return o.status === filter;
  }
}

// Value used when sorting by a given key.
export function orderSortValue(o, key) {
  switch (key) {
    case "product": return o.product?.title || "";
    case "shipTo": return o.customer || o.delivery?.name || o.rep || "";
    case "quantity": return o.quantity || 0;
    case "dueDate": return parseOrderDate(o.dueDate);
    case "tempShipDate": return parseOrderDate(o.tempShipDate);
    default: return o[key] ?? "";
  }
}

export const ALL_ORDERS_RICH_MIN_WIDTH = 1480;
export const ORDERS_TABLE_MIN_WIDTH = 1480;
