// Vue conversion of the storefront demo data (storefront asset 4,
// sf-data.jsx) — Grizzlies Basketball team store (Spring 2026). Catalog,
// roster (with the number write-back helpers), addresses, cards, order
// history, and the viewer-role pricing helpers, carried verbatim.
export const IMG = {
  jerseyHome: "storefront-assets/bb-jersey-home.png",
  jerseyAway: "storefront-assets/bb-jersey-away.png",
  shortsHome: "storefront-assets/bb-shorts-home.png",
  shortsAway: "storefront-assets/shorts-navy.png",
  pantsNavy: "storefront-assets/pants-navy.png",
};

export const TEAM = {
  name: "Grizzlies Basketball",
  short: "Grizzlies",
  season: "Spring 2026",
  mono: "G",
  city: "Northgate",
  sport: "Basketball",
  deadline: "Aug 15, 2026",
  org: "Northgate Grizzlies Basketball Club",
};

// Size scales
export const SIZES_APPAREL = ["YS", "YM", "YL", "S", "M", "L", "XL", "2XL"];
export const SIZES_HAT = ["S/M", "L/XL"];

// ─────────────── Catalog ───────────────
// teamSetting: "required" | "supplied" | "fan"
// covered: team has waived cost (required item player still must order, pays $0)
export const PRODUCTS = [
  // ——— Bundles (uniform kits) ———
  {
    id: "home-kit", type: "bundle", name: "Home Uniform Kit", category: "Uniforms", sport: "Basketball",
    teamSetting: "required", covered: true, due: "Aug 15",
    sub: "Grizzlies · Spring 2026", img: IMG.jerseyHome, tone: "grey",
    desc: "The required home set every rostered Grizzly needs for the season — game jersey and matching shorts, personalized with your name and number.",
    items: [
      { id: "home-jersey", name: "Grizzlies Home Jersey", img: IMG.jerseyHome, tone: "grey", sub: "Basketball · Set-in V-neck", retail: 40, msrp: 62.5, personalize: true, sizes: SIZES_APPAREL },
      { id: "home-shorts", name: "Grizzlies Home Shorts", img: IMG.shortsHome, tone: "grey", sub: "Basketball · Mesh", retail: 40, msrp: 62.5, personalize: false, sizes: SIZES_APPAREL },
    ],
  },
  {
    id: "away-kit", type: "bundle", name: "Away Uniform Kit", category: "Uniforms", sport: "Basketball",
    teamSetting: "required", covered: false, due: "Aug 15",
    sub: "Grizzlies · Spring 2026", img: IMG.jerseyAway, tone: "navy",
    desc: "Required road set in team navy. Configure each piece with your name and roster number.",
    items: [
      { id: "away-jersey", name: "Grizzlies Away Jersey", img: IMG.jerseyAway, tone: "navy", sub: "Basketball · Set-in V-neck", retail: 40, msrp: 62.5, personalize: true, sizes: SIZES_APPAREL },
      { id: "away-shorts", name: "Grizzlies Away Shorts", img: IMG.shortsAway, tone: "navy", sub: "Basketball · Mesh", retail: 40, msrp: 62.5, personalize: false, sizes: SIZES_APPAREL },
    ],
  },
  // ——— Single required / supplied ———
  {
    id: "shooter", type: "single", name: "Shooting Shirt", category: "Uniforms", sport: "Basketball",
    teamSetting: "required", covered: true, due: "Aug 15",
    sub: "Warm-up · Long sleeve", img: null, tone: "navy", retail: 38, msrp: 48, personalize: true, sizes: SIZES_APPAREL,
    desc: "Long-sleeve warm-up worn during pre-game shootaround. Decorated front and back to match the kit.",
  },
  {
    id: "warmup-pant", type: "single", name: "Team Warm-up Pant", category: "Uniforms", sport: "Basketball",
    teamSetting: "supplied", covered: true,
    sub: "Travel · Tapered", img: IMG.pantsNavy, tone: "navy", retail: 0, msrp: 55, personalize: false, sizes: SIZES_APPAREL,
    desc: "Travel warm-up pant supplied by the club. Select your size — the cost is covered by your team fee.",
  },
  // ——— Recommended / training ———
  { id: "practice-rev", type: "single", name: "Reversible Practice Jersey", category: "Uniforms", sport: "Basketball", teamSetting: "fan", sub: "Practice · Reversible", img: null, tone: "grey", retail: 34, personalize: false, sizes: SIZES_APPAREL, rec: true, desc: "Navy/grey reversible mesh for practice scrimmages." },
  { id: "training-hoodie", type: "single", name: "Performance Hoodie", category: "Fan Gear", sport: "Basketball", teamSetting: "fan", sub: "Training · Midweight", img: null, tone: "navy", retail: 58, personalize: false, sizes: SIZES_APPAREL, rec: true, desc: "Midweight fleece hoodie with embroidered crest." },
  { id: "team-backpack", type: "single", name: "Team Backpack", category: "Accessories", sport: "Basketball", teamSetting: "fan", sub: "Equipment · 30L", img: null, tone: "navy", retail: 40, personalize: true, sizes: ["One Size"], rec: true, desc: "30L roster backpack with ball pocket and embroidered initials." },
  { id: "water-bottle", type: "single", name: "Insulated Bottle", category: "Accessories", sport: "Basketball", teamSetting: "fan", sub: "Equipment · 32oz", img: null, tone: "grey", retail: 22, personalize: true, sizes: ["32oz"], rec: true, desc: "Stainless 32oz bottle with team mark." },
  // ——— Fan gear ———
  { id: "fan-hoodie", type: "single", name: "Grizzlies Team Hoodie", category: "Fan Gear", sport: "Basketball", teamSetting: "fan", sub: "Fleece · Unisex", img: null, tone: "navy", retail: 65, personalize: false, sizes: SIZES_APPAREL, fan: true, desc: "Heavyweight cotton-blend hoodie with chest crest." },
  { id: "fan-cap", type: "single", name: "Logo Snapback", category: "Fan Gear", sport: "Basketball", teamSetting: "fan", sub: "Headwear · Adjustable", img: null, tone: "navy", retail: 25, personalize: false, sizes: SIZES_HAT, fan: true, desc: "Structured snapback with raised embroidery." },
  { id: "fan-tee", type: "single", name: "Supporter Tee", category: "Fan Gear", sport: "Basketball", teamSetting: "fan", sub: "Cotton · Unisex", img: null, tone: "grey", retail: 30, personalize: false, sizes: SIZES_APPAREL, fan: true, desc: "Soft ringspun cotton tee with full-front wordmark." },
  { id: "fan-quarterzip", type: "single", name: "Coaches Quarter-Zip", category: "Fan Gear", sport: "Basketball", teamSetting: "fan", sub: "Outerwear · Brushed", img: null, tone: "navy", retail: 70, personalize: false, sizes: SIZES_APPAREL, fan: true, desc: "Brushed-back quarter-zip with tonal logo." },
  { id: "fan-beanie", type: "single", name: "Cuff Beanie", category: "Fan Gear", sport: "Basketball", teamSetting: "fan", sub: "Headwear · Knit", img: null, tone: "grey", retail: 20, personalize: false, sizes: ["One Size"], fan: true, desc: "Ribbed knit cuff beanie with woven label." },
];

export const CATEGORIES = [
  { id: "Uniforms", label: "Uniforms", desc: "Game kits & required gear", icon: "shirt" },
  { id: "Fan Gear", label: "Fan Gear", desc: "Support your team in style", icon: "bag" },
  { id: "Accessories", label: "Accessories", desc: "Bags, bottles & extras", icon: "briefcase" },
  { id: "Equipment", label: "Equipment", desc: "On-court essentials", icon: "store" },
];

// ─────────────── Roster / players ───────────────
export const PLAYERS = [
  { id: "p15", number: "15", first: "Jalen", last: "Hurts", nameOnJersey: "Hurts" },
  // Jersey number is OPTIONAL on the roster (Roster spec #12) — this player has none yet,
  // so the buyer can assign one (uniqueness-checked + written back). PDP spec 18a, Epic B/C.
  { id: "p11", number: "", first: "Kevin", last: "Rodriguez", nameOnJersey: "Rodriguez" },
];

// ── Roster number helpers ─────────────────────────────────────────────
// Numbers already assigned on the team roster, excluding the player being configured.
// DEPENDENCY PLACEHOLDER: live roster numbers come from the Team Store roster service.
export function rosterTakenNumbers(exceptId) {
  return PLAYERS
    .filter((pl) => pl.id !== exceptId && String(pl.number || "").trim())
    .map((pl) => ({ number: String(pl.number).trim(), who: `${pl.first} ${pl.last}` }));
}
// A buyer-entered number that collides with another rostered player (18a, Epic B).
export function numberConflict(number, taken) {
  const n = String(number || "").trim();
  if (!n) return null;
  return (taken || []).find((t) => t.number === n) || null;
}
// Persist a buyer-entered number / name back onto the roster entry (18a, Epic C).
// DEPENDENCY PLACEHOLDER: POST player personalization to the roster service.
export function rosterWriteBack(playerId, patch) {
  const pl = PLAYERS.find((p) => p.id === playerId);
  if (!pl) return;
  if (patch.number != null && !String(pl.number || "").trim()) pl.number = patch.number;
  if (patch.nameOnJersey != null && !String(pl.nameOnJersey || "").trim()) pl.nameOnJersey = patch.nameOnJersey;
}

// ─────────────── Addresses & payment ───────────────
export const ADDRESSES = [
  { id: "a1", name: "Jalen Hurts", line1: "123 Main St", line2: "Apt 4B", city: "Surprise", state: "AZ", zip: "85335", country: "United States", default: true },
  { id: "a2", name: "Jalen Hurts", line1: "4870 Desert Vista Dr", line2: "", city: "Phoenix", state: "AZ", zip: "85048", country: "United States", default: false },
];
export const CARDS = [
  { id: "c1", brand: "mastercard", name: "Austin Novy", last4: "6642", exp: "08 / 27", default: true },
];

// ─────────────── Order history ───────────────
export const ORDERS = [
  {
    id: "6549", num: "6549", date: "Jan 10, 2026", status: "processing", total: 90,
    cancelRequested: false,
    items: [
      { pid: "fan-hoodie", name: "Grizzlies Team Hoodie", badge: "fan", size: "L", qty: 1, price: 65, img: null, tone: "navy" },
      { pid: "fan-cap", name: "Logo Snapback", badge: "fan", size: "L/XL", qty: 1, price: 25, img: null, tone: "navy" },
    ],
    ship: { name: "Jalen Hurts", line1: "123 Main St", line2: "Apt 4B", city: "Surprise", state: "AZ", zip: "85335" },
    timeline: [
      { k: "Order placed", d: "Jan 10, 2026", done: true },
      { k: "Order confirmed", d: "Jan 11, 2026", done: true },
      { k: "Artwork production", d: "Jan 13, 2026", done: true },
      { k: "Factory production", d: "In progress", done: false, active: true },
      { k: "Shipped", d: "Est. Feb 2", done: false },
      { k: "Delivered", d: "Est. Feb 6", done: false },
    ],
  },
  {
    id: "5102", num: "5102", date: "Dec 2, 2025", status: "shipped", total: 80,
    cancelRequested: false,
    items: [
      { pid: "away-jersey", name: "Grizzlies Away Jersey", badge: "required", size: "M", qty: 1, price: 40, img: IMG.jerseyAway, tone: "navy", name2: "Hurts · #15" },
      { pid: "away-shorts", name: "Grizzlies Away Shorts", badge: "required", size: "M", qty: 1, price: 40, img: IMG.shortsAway, tone: "navy" },
    ],
    tracking: "1Z 999 AA1 01 2345 6784",
    ship: { name: "Jalen Hurts", line1: "123 Main St", line2: "Apt 4B", city: "Surprise", state: "AZ", zip: "85335" },
    timeline: [
      { k: "Order placed", d: "Dec 2, 2025", done: true },
      { k: "Order confirmed", d: "Dec 3, 2025", done: true },
      { k: "Artwork production", d: "Dec 5, 2025", done: true },
      { k: "Factory production", d: "Dec 12, 2025", done: true },
      { k: "Shipped", d: "Dec 18, 2025", done: true, active: true },
      { k: "Delivered", d: "Est. Dec 23", done: false },
    ],
  },
  {
    id: "1234", num: "1234", date: "Sep 20, 2025", status: "delivered", total: 0,
    cancelRequested: false,
    items: [
      { pid: "home-jersey", name: "Grizzlies Home Jersey", badge: "supplied", size: "M", qty: 1, price: 0, covered: true, img: IMG.jerseyHome, tone: "grey", name2: "Hurts · #15" },
      { pid: "warmup-pant", name: "Team Warm-up Pant", badge: "supplied", size: "M", qty: 1, price: 0, covered: true, img: IMG.pantsNavy, tone: "navy" },
    ],
    ship: { name: "Jalen Hurts", line1: "123 Main St", line2: "Apt 4B", city: "Surprise", state: "AZ", zip: "85335" },
    timeline: [
      { k: "Order placed", d: "Sep 20, 2025", done: true },
      { k: "Order confirmed", d: "Sep 21, 2025", done: true },
      { k: "Artwork production", d: "Sep 23, 2025", done: true },
      { k: "Factory production", d: "Sep 30, 2025", done: true },
      { k: "Shipped", d: "Oct 6, 2025", done: true },
      { k: "Delivered", d: "Oct 10, 2025", done: true, active: true },
    ],
  },
];

export const CANCEL_REASONS = ["Ordered wrong size", "Ordered extra", "Don't want it anymore", "Wrong name on jersey", "Ordered the wrong product"];

// ─────────────── Helpers ───────────────
export function getProduct(id) { return PRODUCTS.find((p) => p.id === id); }

// price a product for a given viewer role ("parent" | "player" | "fan")
export function priceFor(p, viewer) {
  const isFan = viewer === "fan";
  // fans buy team gear like any other product — full retail, never covered/required
  if (isFan && (p.teamSetting === "supplied" || p.teamSetting === "required")) {
    return { value: p.retail || p.msrp || 0, msrp: p.msrp || null, covered: false };
  }
  // supplied items are always $0 (sizes only) for rostered players
  if (p.teamSetting === "supplied") return { value: 0, msrp: p.msrp, covered: true };
  // required items always pay full retail — prices are never waived for required gear
  if (p.teamSetting === "required") {
    return { value: p.retail, msrp: p.msrp, covered: false };
  }
  // fan gear => full retail for everyone
  return { value: p.retail, msrp: p.msrp || null, covered: false };
}

// what a viewer sees on the home "team gear" rail
export function teamGearFor(viewer) {
  if (viewer === "fan") return [];
  return PRODUCTS.filter((p) => p.teamSetting === "required" || p.teamSetting === "supplied");
}
export function recommendedFor() { return PRODUCTS.filter((p) => p.rec); }
export function fanGearFor() { return PRODUCTS.filter((p) => p.fan); }
