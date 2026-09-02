// Order status badge styles (workspace asset 22) — pulled forward for the
// roster Team Gear drawer in phase 8b; the phase-10 Orders tab imports this
// same module.
export const STATUS_STYLES = {
  "artwork-production": { label: "Artwork Production", bg: "#fff1e6", fg: "#c2410c", border: "#fdd6b4" },
  "order-confirmed": { label: "Order Confirmed", bg: "#eef3fb", fg: "#1e40af", border: "#dbe7f8" },
  "factory-production": { label: "Factory Production", bg: "#f3eefb", fg: "#6d28d9", border: "#e6dcf6" },
  "shipped": { label: "Shipped", bg: "#e7f0fc", fg: "#1d4ed8", border: "#cfddf9" },
  "delivered": { label: "Delivered", bg: "#e7f5ed", fg: "#1f7a3d", border: "#bfe6cf" },
  "on-hold": { label: "On Hold", bg: "#e1251b", fg: "#fff", border: "#e1251b" },
  "submitted": { label: "Submitted", bg: "#eef3fb", fg: "#1e40af", border: "#dbe7f8" },
};

// Human-readable definition for each order status, shown in the Status info modal.
// Ordered to follow the natural order lifecycle.
export const STATUS_DEFINITIONS = [
  { key: "submitted", desc: "The order has been placed and submitted into the production queue." },
  { key: "order-confirmed", desc: "Payment cleared and the order is confirmed — queued for artwork." },
  { key: "artwork-production", desc: "Logos and artwork are being prepared and proofed before manufacturing." },
  { key: "factory-production", desc: "Items are actively being manufactured at the factory." },
  { key: "shipped", desc: "The order has left the factory. A tracking number is available." },
  { key: "delivered", desc: "The order has been delivered to the recipient." },
  { key: "on-hold", desc: "The order is paused and needs attention — a payment, approval, or production issue must be resolved." },
];
