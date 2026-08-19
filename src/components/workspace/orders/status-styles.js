// Order status badge styles (workspace asset 22) — pulled forward for the
// roster Team Gear drawer (phase 8b); the phase-10 Orders tab imports this
// same module instead of reconverting.
export const STATUS_STYLES = {
  "artwork-production": { label: "Artwork Production", bg: "#fff1e6", fg: "#c2410c", border: "#fdd6b4" },
  "order-confirmed": { label: "Order Confirmed", bg: "#eef3fb", fg: "#1e40af", border: "#dbe7f8" },
  "factory-production": { label: "Factory Production", bg: "#f3eefb", fg: "#6d28d9", border: "#e6dcf6" },
  "shipped": { label: "Shipped", bg: "#e7f0fc", fg: "#1d4ed8", border: "#cfddf9" },
  "delivered": { label: "Delivered", bg: "#e7f5ed", fg: "#1f7a3d", border: "#bfe6cf" },
  "on-hold": { label: "On Hold", bg: "#e1251b", fg: "#fff", border: "#e1251b" },
  "submitted": { label: "Submitted", bg: "#eef3fb", fg: "#1e40af", border: "#dbe7f8" },
};
