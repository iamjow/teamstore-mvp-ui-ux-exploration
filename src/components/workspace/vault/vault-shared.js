// ─────────── Product Vault — workspace-level overlay (Epic F) ───────────
// Vue conversion from workspace-app-integrated.jsx. Vault categories are
// data-driven per third-party vendor (this seller uses Stock · Custom);
// refPrice is a reference/default only — pricing is re-confirmed on every
// deploy. The window.__vaultItems seeding is module-scope in the integrated
// React file; here it runs at import time gated on the integration flag so
// the standard build never grows the global.
import { INTEGRATION } from "../integration.js";

if (typeof window !== "undefined" && INTEGRATION.on) {
  window.__vaultItems = window.__vaultItems || [
    { id: "v1", title: "Fleece Hoodie — Lions left chest", sku: "MAFLHD-BK", refPrice: 54, vaultCategory: "Stock", brand: "Marucci", source: "Decorated stock", photo: "performance-hoodie", category: "Fleece", deco: "Lincoln Lions primary · Left chest 3.5in · Embroidery · Approved", used: "3 stores" },
    { id: "v2", title: "Performance Tee — Lions full front", sku: "MATEE-PF-GR", refPrice: 28, vaultCategory: "Stock", brand: "Marucci", source: "Decorated stock", photo: "hooded-tech-tee", category: "Tees", deco: "Lincoln Lions wordmark · Full front 10in · Screen print · Approved", used: "2 stores" },
    { id: "v3", title: "Coaches Polo — Wordmark", sku: "VCPOLO-NV", refPrice: 46, vaultCategory: "Stock", brand: "Victus", source: "Decorated stock", letter: "P", category: "Polos", deco: "Wordmark · Left chest 3in · Embroidery · Approved", used: "1 store" },
    { id: "v4", title: "Sideline Cap — Alternate mark", sku: "VCCAP-ALT", refPrice: 24, vaultCategory: "Stock", brand: "Victus", source: "Decorated stock", letter: "C", category: "Accessories", deco: "Alternate mark · Cap front 2.5in · Embroidery · Approved", used: "4 stores" },
    { id: "v5", title: "Legacy Dugout Jacket — Lions", sku: "MADGJ-LEG", refPrice: 89, vaultCategory: "Stock", brand: "Marucci", source: "Decorated stock", letter: "J", category: "Fleece", deco: "Lions primary · Left chest 3.5in · Embroidery · Approved", used: "2 stores", discontinued: true },
    { id: "v6", title: "Custom Sublimated Game Jersey — Lions", sku: "CUS-LJ-24", refPrice: 72, vaultCategory: "Custom", brand: "Marucci", source: "Custom design", letter: "G", category: "Jerseys", deco: "Full sublimation · Lions home set · Approved", used: "2 stores" },
    { id: "v7", title: "Custom Warm-Up Jacket — Lions script", sku: "CUS-WU-11", refPrice: 64, vaultCategory: "Custom", brand: "Marucci", source: "Custom design", letter: "W", category: "Fleece", deco: "Lions script · Full back 12in · Sublimation · Approved", used: "1 store" },
  ];
}

// Shared Vault search — matches product name or SKU; a pasted exact SKU
// returns its item as the top result.
export function vaultSearch(items, q) {
  const s = (q || "").trim().toLowerCase();
  if (!s) return items;
  const hits = items.filter((v) => [v.title, v.brand, v.source, v.deco, v.sku].filter(Boolean).some((x) => String(x).toLowerCase().includes(s)));
  return hits.slice().sort((a, b) => (((b.sku || "").toLowerCase() === s) ? 1 : 0) - (((a.sku || "").toLowerCase() === s) ? 1 : 0));
}
