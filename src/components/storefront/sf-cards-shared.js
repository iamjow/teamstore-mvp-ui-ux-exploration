// Vue conversion of the card helpers (storefront asset 7, sf-cards.jsx).
import { priceFor } from "./sf-data.js";

// bundle / product price resolution for cards
export function cardPrice(p, viewer) {
  if (p.type === "bundle") {
    const msrp = p.items.reduce((s, it) => s + (it.msrp || it.retail), 0);
    if (p.teamSetting === "supplied") return { value: 0, msrp, covered: true };
    const value = p.items.reduce((s, it) => s + it.retail, 0);
    return { value, msrp, covered: false };
  }
  return priceFor(p, viewer);
}

// ─────────────── Filter drawer groups ───────────────
export const FILTER_GROUPS = [
  { id: "general", label: "General", value: "All", opts: ["All", "New Arrivals", "On Sale", "Team Issued"] },
  { id: "gender", label: "Gender", value: "Men/Boys", opts: ["All", "Men/Boys", "Women/Girls"], expandable: true },
  { id: "sport", label: "Sport", value: "Basketball", opts: ["All", "Basketball", "Baseball", "Soccer"] },
  { id: "decoration", label: "Decoration", value: "All", opts: ["All", "Sublimation", "Embroidery", "Screen Print"] },
  { id: "category", label: "Category", value: "All", opts: ["All", "Uniforms", "Fan Gear", "Accessories", "Equipment"], expandable: true },
  { id: "neckline", label: "Neckline", value: "All", opts: ["All", "Crew", "V-Neck", "Scoop"] },
  { id: "line", label: "Product Line", value: "Quickturn", opts: ["All", "Quickturn", "Pro", "Elite"] },
  { id: "sleeve", label: "Sleeve Length", value: "All", opts: ["All", "Sleeveless", "Short", "Long"] },
];
