// Image Editor helpers (workspace asset 28, pulled forward for phase 9) —
// artwork placement across the variant image set. Placement is the record:
// layers are stored per variant (colorway × view), the server compositor
// derives every storefront render from them.
export const IE_FONTS = [
  { id: "block", label: "Block", stack: "Archivo, sans-serif", weight: 800, ls: "1px" },
  { id: "sans", label: "Sans", stack: "Inter, sans-serif", weight: 700, ls: ".5px" },
  { id: "mono", label: "Mono", stack: "'JetBrains Mono', ui-monospace, Menlo, monospace", weight: 500, ls: "1.5px" },
];
export const IE_VIEWS = [{ id: "front", name: "Front" }, { id: "back", name: "Back" }];
// Only an em/en-dash suffix is a colorway ("Fleece Hoodie — Charcoal"); a hyphen
// inside a product word is not ("Quarter-Zip"). Alternates that collide with the
// derived primary drop out, so every label in the variant strip stays unique.
export function ieColorways(product) {
  const seg = /[—–]\s*([A-Za-z][A-Za-z ]*)$/.exec(product.title || "");
  const raw = seg ? seg[1].trim() : "";
  const primary = { id: "primary", name: raw || "Primary", filter: "none", dark: false };
  const alts = [
    { id: "navy", name: "Navy", filter: "brightness(.45) sepia(1) hue-rotate(190deg) saturate(3.2)", dark: true },
    { id: "black", name: "Black", filter: "brightness(.32) saturate(.12)", dark: true },
  ];
  return [primary].concat(alts.filter((a) => a.name.toLowerCase() !== primary.name.toLowerCase()));
}
// Store titles carry a season ("Lincoln High Baseball — Fall 2026"); artwork never
// does, so season and year tokens are stripped before a mark is derived.
export function ieTeamWords(store) {
  const name = String(store.teamName || store.storeTitle || "Team").split(/[—–]/)[0];
  const drop = /^(fall|spring|summer|winter|season|\d{2,4}(-\d{2,4})?)$/i;
  const words = name.split(/[\s\-_/]+/).filter((w) => w && !drop.test(w));
  return words.length ? words : ["Team"];
}
export function ieTeamName(store) {
  const w = ieTeamWords(store);
  const two = w.slice(0, 2).join(" ");
  return (two.length <= 14 ? two : w[0]).toUpperCase();
}
export function ieTeamArt(store) {
  const words = ieTeamWords(store);
  const initials = words.slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const word = words[0].toUpperCase();
  return [
    { id: "primary", name: "team-primary.svg", mark: initials, meta: "Vector · 2 color", w: 14 },
    { id: "wordmark", name: "team-wordmark.svg", mark: word, meta: "Vector · 1 color", w: 34 },
    { id: "alt", name: "alternate-mark.png", mark: "ALT", meta: "PNG · needs vector", w: 20 },
  ];
}
// Garment reads ~20in across the render, so width% maps to imprint inches.
export function ieZone(l) {
  if (l.w >= 45) return "Full front";
  if (l.y > 66) return "Lower front";
  if (l.y < 30) return "Collar · upper";
  if (l.x < 42) return "Left chest";
  if (l.x > 58) return "Right chest";
  return "Center chest";
}
export function ieInches(w) { return (Math.round(w * 0.2 * 10) / 10).toFixed(1) + " in"; }
