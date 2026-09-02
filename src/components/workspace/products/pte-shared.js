// PTE (product-table experience) shared helpers (workspace asset 28, pulled
// forward for phase 9 — ProductsListV2/EditProductDrawer/ProductsTab use them).
// isMultiSourceStore / pteSourceBadge / pteRestricted branch on the
// integration flag — those are the third-party fork's only logic deltas here.
import { seedTmInvites } from "../settings/TMAccessSection.vue";
import { INTEGRATION } from "../integration.js";

// Zinc-ramp literals match the PROLOOK DS tokens the prototype uses.
export const PTE_C = { ink: "#09090b", z800: "#27272a", z700: "#3f3f46", z600: "#52525b", z500: "#71717a", z400: "#a1a1aa", z300: "#d4d4d8", z200: "#e4e4e7", z100: "#f4f4f5", z50: "#fafafa", red: "#e1251b", redInk: "#b81d14", ok: "#1f8a55", okBg: "#e7f5ed", warn: "#b5760a", warnBg: "#fff4e0", blue: "#1d5fbf", blueBg: "#e8f1fd", indigo: "#4353b8", indigoBg: "#eef2ff", rejBg: "#fdeaea" };

// Standard build: no third-party integration — Prolook is the seller
// everywhere. Integrated fork: platform-wide, every store is seller-of-record
// Marucci.
export function isMultiSourceStore(store) { return INTEGRATION.on; }

export function pteCategoryOf(p) {
  if (p.category) return p.category;
  const t = (p.title || "").toLowerCase();
  if (/(pant|short|legging|tight|jogger)/.test(t)) return "Pants";
  if (/(bag|backpack|towel)/.test(t)) return "Bags";
  if (/(bat|glove)/.test(t)) return "Hard goods";
  if (/(hoodie|fleece|pullover|quarter)/.test(t)) return "Fleece";
  if (/polo/.test(t)) return "Polos";
  if (/(tee|shirt(?! jersey))/.test(t)) return "Tees";
  return "Uniforms";
}
// Canonical-record defaults — legacy single-brand products read as Prolook custom.
export function pteMeta(p) {
  return {
    brand: p.brand || "Prolook",
    source: p.source || "Prolook custom",
    category: pteCategoryOf(p),
    stock: p.stock || "na",
    deco: p.deco || "na",
    decoratable: !!p.decoratable,
  };
}
export const PTE_DECO = {
  none: { label: "Not decorated", bg: PTE_C.z100, ink: PTE_C.z600, dot: PTE_C.z400 },
  render: { label: "Render pending", bg: PTE_C.indigoBg, ink: PTE_C.indigo, dot: PTE_C.indigo },
  draft: { label: "Art: Draft", bg: PTE_C.warnBg, ink: PTE_C.warn, dot: PTE_C.warn },
  submitted: { label: "Art: Submitted", bg: PTE_C.blueBg, ink: PTE_C.blue, dot: PTE_C.blue },
  approved: { label: "Art: Approved", bg: PTE_C.okBg, ink: PTE_C.ok, dot: PTE_C.ok },
  rejected: { label: "Art: Rejected", bg: PTE_C.rejBg, ink: PTE_C.redInk, dot: PTE_C.redInk },
  na: { label: "—", bg: "transparent", ink: PTE_C.z300, dot: "transparent" },
};
// ── Lifecycle removal (July 2026): single live list, source-keyed locks ──
// Source badge — standard build sources are all made to order ("restricted");
// the third-party fork adds Vault and the seller catalog.
export function pteSourceBadge(p) {
  if (INTEGRATION.on) {
    const s = String(p.srcKind || p.source || "").toLowerCase();
    const sub = String(p.subtitle || "").toLowerCase() + " " + String(p.style || "").toLowerCase();
    if (s === "vault" || s.includes("vault") || sub.includes("vault")) return "Vault";
    if (s.includes("marucci") || s.includes("stock")) return "Marucci Catalog";
    if (s.includes("design")) return "Saved Design";
    if (s.includes("cart")) return "Saved Cart";
    return "Custom";
  }
  const s = String(p.source || "").toLowerCase();
  if (s.includes("design")) return "Saved Design";
  if (s.includes("cart")) return "Saved Cart";
  return "Custom";
}
// Standard build: every source is made to order. Integrated fork: Vault /
// seller-catalog items are not made to order — no design or order locks.
export function pteRestricted(p) {
  if (!INTEGRATION.on) return true;
  const b = pteSourceBadge(p);
  return b !== "Vault" && b !== "Marucci Catalog";
}
// Lock trigger = any non-cancelled order (data-driven via p.hasOrders); a bundle
// with orders also locks its restricted members.
export function pteHasOrders(p, store) {
  if (p.hasOrders) return true;
  return !!(store && (store.products || []).some((b) => b.isBundle && b.hasOrders && (b.bundleItemIds || []).includes(p.id)));
}
export function pteLockState(p, store) {
  if (!pteRestricted(p)) return "none";
  return pteHasOrders(p, store) ? "full" : "design";
}
export const PTE_LOCK_TIPS = {
  design: "Design is locked once an item is added to the store.",
  full: "This item has orders — changes are locked because it is made to order.",
};
// Send for Approval renders only when the store has an Active team manager.
export function pteHasActiveTM(store) {
  try { return seedTmInvites(store).some((i) => i.status === "active"); } catch (e) { return false; }
}

// Publish gates: render-set existence is policy-independent; art approval
// blocks publish only under the strict (default) policy.
export function ptePublishBlocked(p, store) {
  const m = pteMeta(p);
  if (m.deco === "render") return "renders";
  if ((store.artPolicy || "block-publish") !== "block-publish") return null;
  return ["draft", "submitted", "rejected"].includes(m.deco) ? "art" : null;
}
export function pteChip(bg, ink, extra) { return Object.assign({ fontSize: "10.5px", fontWeight: 700, letterSpacing: ".4px", padding: "3px 9px", borderRadius: "999px", background: bg, color: ink, whiteSpace: "nowrap", display: "inline-block" }, extra || {}); }
export function pteRetail(p, tier) { const v = parseFloat(String((p.pricing && p.pricing[tier] && p.pricing[tier].retail) != null ? p.pricing[tier].retail : "").replace(/[^0-9.]/g, "")); return isNaN(v) ? null : v; }
export function ptePriceText(p) {
  if (p.teamSetting === "team-supplied") return "Covered";
  if (p.isBundle && p.bundleType === "choice") {
    const vals = [pteRetail(p, "youth"), pteRetail(p, "adult")].filter((v) => v != null);
    if (!vals.length) return "—";
    return "from $" + Math.min(...vals).toFixed(2);
  }
  const y = pteRetail(p, "youth"), a = pteRetail(p, "adult");
  if (y == null && a == null) return "—";
  const f = (v) => v == null ? "—" : "$" + (v % 1 ? v.toFixed(2) : v.toFixed(0));
  return f(y) + " / " + f(a);
}
