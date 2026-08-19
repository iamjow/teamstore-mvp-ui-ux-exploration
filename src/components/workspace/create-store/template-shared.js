// Quick-turn store template system — shared data + helpers (workspace asset
// 14). The unused TplBrandOverlay component from the original is not carried.
import { IconShirt, IconBag } from "../icons.js";

// Pick a vivid brand color for the live-branding overlay (skip near-white/black/grey).
export function tplPrimary(colors) {
  const list = colors || [];
  const lum = (hex) => {
    const h = (hex || "").replace("#", "");
    if (h.length < 6) return 0.5;
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  };
  const sat = (hex) => {
    const h = (hex || "").replace("#", "");
    if (h.length < 6) return 0;
    const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    return mx === 0 ? 0 : (mx - mn) / mx;
  };
  const vivid = list.find((c) => { const l = lum(c); return l > 0.14 && l < 0.86 && sat(c) > 0.28; });
  return vivid || list[1] || "#e1251b";
}

export const TPL_LEVELS = [
  { key: "hs", label: "HIGH SCHOOL/COLLEGE", blurb: "Official-grade apparel meeting scholastic and collegiate standards." },
  { key: "club", label: "CLUB/TRAVEL", blurb: "Performance gear built for competitive club teams and travel tournaments." },
  { key: "youth", label: "YOUTH", blurb: "Built for the next generation. Small in size. Elite in performance." },
];

export const TPL_PRODUCTS = {
  "home-uniform":  { cat: "uniforms", role: "HOME", title: "SFN Lite Uniform",     photo: "sfn-lite",          tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 189 },
  "away-uniform":  { cat: "uniforms", role: "AWAY", title: "Zone Uniform",         photo: "zone",              tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 171 },
  "alt-uniform":   { cat: "uniforms", title: "SFN Twill Uniform",                photo: "sfn-twill",         tag: "Twill",       fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 225 },
  "sfn-lite":      { cat: "uniforms", title: "Halo Uniform",                     photo: "halo",              tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 7 days",     msrp: 189 },
  "reversible":    { cat: "practice", title: "2-Ply Reversible Uniform",         photo: "reversible",        tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 7 days",     msrp: 133 },
  "practice-short":{ cat: "practice", title: "Practice Gear Set",               photo: "practice-gear",     tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 7 days",     msrp: 89 },
  "pro-jogger":    { cat: "practice", title: "Pro Stock Jogger",                 photo: "pro-jogger",        tag: "Stock",       fulfill: "3 Colors",    ships: "Ships in 4 days",     msrp: 92 },
  "sfn-warmup":    { cat: "shooting", title: "SFN Hooded Warmup",                photo: "sfn-warmup",        tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 112 },
  "tech-tee":      { cat: "shooting", title: "Hooded Tech Tee Shooting Shirt",   photo: "hooded-tech-tee",   tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 7 days",     msrp: 64 },
  "hooded-tech":   { cat: "shooting", title: "Performance Hoodie",               photo: "performance-hoodie",tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 112 },
  "pro-hoodie":    { cat: "travel",   title: "Performance Hoodie",               photo: "performance-hoodie",tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 112 },
  "travel-pant":   { cat: "travel",   title: "Pro Stock Travel Pant",            photo: "pro-jogger",        tag: "Stock",       fulfill: "3 Colors",    ships: "Ships in 4 days",     msrp: 92 },
  "squad-bag":     { cat: "bags",     title: "Squad Bag",                        photo: "squad-bag",         tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 99 },
  "duffel-bag":    { cat: "bags",     title: "Duffel Bag",                       photo: "duffel-bag",        tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 158 },
  "team-bag":      { cat: "bags",     title: "Team Bag",                         photo: "team-bag",          tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 3-4 weeks", msrp: 120 },
  "arm-sleeve":    { cat: "bags",     title: "Team Arm Sleeve",                  photo: "arm-sleeve",        tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 7 days",     msrp: 23 },
  "fan-tee":       { cat: "fan",      title: "Fan Spirit Tee",                   photo: "hooded-tech-tee",   tag: "Sublimation", fulfill: "Full Custom", ships: "Ships in 7 days",     msrp: 34 },
  "fan-hoodie":    { cat: "fan",      title: "Fan Spirit Hoodie",                photo: "performance-hoodie",tag: "Stock",       fulfill: "6 Colors",    ships: "Ships in 4 days",     msrp: 72 },
};

export const TPL_SIDEBAR = [
  { key: "uniforms", label: "Uniforms",           thumb: "cat-uniforms" },
  { key: "practice", label: "Practice Gear",      thumb: "reversible" },
  { key: "shooting", label: "Shooting Shirts",    thumb: "cat-shooting" },
  { key: "travel",   label: "Travel Gear",        thumb: "cat-travel" },
  { key: "bags",     label: "Bags & Accessories", thumb: "cat-bags" },
];

export const TPL_CAT_PRODUCTS = (() => {
  const m = {};
  Object.keys(TPL_PRODUCTS).forEach((id) => { const c = TPL_PRODUCTS[id].cat; (m[c] = m[c] || []).push(id); });
  return m;
})();

export const TPL_EXTRAS = [
  { key: "alt",         label: "Alternative Uniform Options", desc: "Add a third jersey set for tournaments and rivalry games.", cat: "uniforms", ids: ["alt-uniform", "sfn-lite"] },
  { key: "accessories", label: "Accessories",                 desc: "Arm sleeves, squad bags and finishing pieces.",           cat: "bags",     ids: ["arm-sleeve", "squad-bag"] },
  { key: "practice",    label: "Practice Gear",               desc: "Reversibles and shorts for everyday training.",           cat: "practice", ids: ["reversible", "practice-short"] },
  { key: "travel",      label: "Travel Gear",                 desc: "Hoodies and joggers for the road.",                       cat: "travel",   ids: ["pro-hoodie", "travel-pant"] },
  { key: "fan",         label: "Fan Gear",                    desc: "Spirit wear so families can rep the team.",               cat: "fan",      ids: ["fan-tee", "fan-hoodie"] },
];

// ═══ User-generated store templates ═══
export const AGNOSTIC_BLOCKS = {
  uniform:  { label: "SFN Lite, Round Neck Jersey", cat: "Uniforms",   icon: IconShirt },
  jersey:   { label: "SFN Lite, V-Neck Jersey",     cat: "Uniforms",   icon: IconShirt },
  pant:     { label: "SFN Lite Short",              cat: "Uniforms",   icon: IconShirt },
  shooting: { label: "SFN Lite Shooting Shirt",     cat: "Warm-Ups",   icon: IconShirt },
  hoodie:   { label: "SFN Performance Hoodie",      cat: "Warm-Ups",   icon: IconShirt },
  tee:      { label: "SFN Lite Tee",                cat: "Spirit Wear", icon: IconShirt },
  bag:      { label: "SFN Squad Bag",               cat: "Bags",       icon: IconBag },
};
export const AGNOSTIC_ORDER = Object.keys(AGNOSTIC_BLOCKS);

// Map one customized product back to its baseline silhouette.
export function classifyAgnostic(p) {
  const s = ((p.title || "") + " " + (p.subtitle || "")).toLowerCase();
  if (/bag|duffel|backpack/.test(s)) return "bag";
  if (/pant|jogger|tight/.test(s)) return "pant";
  if (/shooting/.test(s)) return "shooting";
  if (/hoodie|warm.?up|jacket|pullover/.test(s)) return "hoodie";
  if (/uniform/.test(s)) return "uniform";
  if (/jersey/.test(s)) return "jersey";
  if (/tee|t-shirt|shirt|spirit/.test(s)) return "tee";
  return "jersey";
}

// Build serializable block descriptors from key→count pairs.
export function mkBlocks(counts) {
  return AGNOSTIC_ORDER.filter((k) => counts[k]).map((k) => ({
    key: k, count: counts[k], label: AGNOSTIC_BLOCKS[k].label, cat: AGNOSTIC_BLOCKS[k].cat,
  }));
}

// Reduce a store's products into counted agnostic blocks. Falls back to a
// representative starter bundle when the source store has no products yet.
export function agnostifyProducts(store) {
  const products = (store && store.products) || [];
  const counts = {};
  products.forEach((p) => { const k = classifyAgnostic(p); counts[k] = (counts[k] || 0) + 1; });
  if (!Object.keys(counts).length) { counts.uniform = 2; counts.bag = 1; }
  return mkBlocks(counts);
}

// Expand template blocks into wizard curatedProducts (pre-loaded in Path B).
export function blocksToCuratedProducts(blocks) {
  const out = [];
  (blocks || []).forEach((b) => {
    for (let i = 0; i < b.count; i++) out.push({ id: `${b.key}-${i}`, srcId: `${b.key}-${i}`, title: b.label, subtitle: b.cat, status: "draft", teamSetting: "team-required", rosters: [] });
  });
  return out;
}

// Curated system templates (Tab 1 of the repository).
export const CURATED_TEMPLATES = [
  { id: "cur-hoops",    name: "Hardwood Locker",     sport: "Basketball", storeType: "single", distributionModel: "home",  blocks: mkBlocks({ uniform: 2, shooting: 1, hoodie: 1, bag: 1 }) },
  { id: "cur-gridiron", name: "Gridiron League Kit", sport: "Football",   storeType: "league", distributionModel: "coach", blocks: mkBlocks({ jersey: 2, pant: 2, hoodie: 1, bag: 1 }) },
  { id: "cur-diamond",  name: "Diamond Team Pack",   sport: "Baseball",   storeType: "single", distributionModel: "coach", blocks: mkBlocks({ jersey: 2, pant: 1, tee: 1, bag: 1 }) },
  { id: "cur-pitch",    name: "Pitch Club Bundle",   sport: "Soccer",     storeType: "league", distributionModel: "coach", blocks: mkBlocks({ jersey: 2, pant: 1, hoodie: 1, bag: 1 }) },
];
