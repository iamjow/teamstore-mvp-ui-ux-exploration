// "Kickoff Checklist" shared data + helpers (workspace asset 27) — a
// persistent, non-blocking onboarding panel that replaces the old
// guided-tooltip tour. Completion is derived from the live store object and
// persisted per-store to localStorage.

// ─────────── Steps (verbatim from the old tooltip flow) ───────────
export const CHECKLIST_STEPS = [
{
  id: "product-added",
  title: "Add & verify your first product",
  desc: "Customize a new design, pull from a saved cart, or drop in a saved design — then confirm the logo application sizes. Your draft becomes Ready.",
  cta: "Add a product",
},
{
  id: "product-published",
  title: "Publish your product",
  desc: "Your product is Ready. Publish it so it appears on your storefront — a store needs at least one published product before it can go live.",
  cta: "Publish a product",
},
{
  id: "roster",
  title: "Add your teams (optional)",
  desc: "Rosters are optional — front-load players by CSV, manual entry, or a share link, or launch now and let rosters back-fill from team-gear orders.",
  cta: "Open My Teams",
},
{
  id: "launch",
  title: "Launch your store",
  desc: "Take your store live. Share the link and team codes — team-gear orders can build your roster from there.",
  cta: "Launch your store",
}];

// ─────────── Accent presets (PROLOOK palette) ───────────
export const CHECKLIST_ACCENTS = {
  red: { base: "#e1251b", deep: "#b81d14", soft: "#fbe7e5" },
  navy: { base: "#1d3a8a", deep: "#152c6b", soft: "#e4e9f6" },
  green: { base: "#1f9d55", deep: "#177a41", soft: "#e7f5ed" },
};
export function resolveAccent(name) {
  return CHECKLIST_ACCENTS[name] || CHECKLIST_ACCENTS.red;
}

// ─────────── Derive completion from the live store object ───────────
export function deriveDone(store) {
  const done = {};
  const products = store && store.products || [];
  if (products.length > 0) done["product-added"] = true;
  if (products.some((p) => p.status === "published")) {
    done["product-added"] = true;
    done["product-published"] = true;
  }
  if (store && store.live) {
    done["product-added"] = true;
    done["product-published"] = true;
    done["launch"] = true;
  }
  return done;
}

export const ckKey = (id) => id ? "prolook_checklist_" + id : null;
export function loadPersisted(id) {
  const k = ckKey(id);
  if (!k) return {};
  try { return JSON.parse(localStorage.getItem(k) || "{}"); } catch (e) { return {}; }
}
export function savePersisted(id, done) {
  const k = ckKey(id);
  if (!k) return;
  try { localStorage.setItem(k, JSON.stringify(done)); } catch (e) {}
}
export const dismissKey = (id) => id ? "prolook_checklist_dismissed_" + id : null;
