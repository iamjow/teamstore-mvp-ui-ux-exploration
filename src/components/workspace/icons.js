// Vue conversion of workspace asset 1 ("Small SVG icon set — line icons
// matching the PROLOOK admin UI") plus the brand utilities that live in the
// same asset. Functional components mirror the original one-liner React
// components 1:1. The original exposed everything on `window` for cross-asset
// access; here ES module exports replace that.
import { h } from "vue";

// The PROLOOK admin icon primitives shared with the storefront live in
// ../shared/icons.js (consolidated at 1.23.1 — identical in both original
// apps); they are re-exported here so existing imports are unchanged.
export * from "../shared/icons.js";
import { Icon } from "../shared/icons.js";


export const IconColumns = (p) => h(Icon, { ...p, d: ["M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5z", "M10 4v16", "M15 4v16"] });
export const IconCalendar = (p) => h(Icon, { ...p, d: ["M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z", "M4 9h16", "M8 3v4", "M16 3v4"] });
// Folder (Leagues) + nested sub-folder (League Groups)
// ── Workspace side-nav + toolbar icons ──
// Bar-graph-in-box — Reports (figma bar-graph-box, Size=Large Style=Outline)
export const IconBarGraphBox = (p) => h(Icon, { ...p, d: ["M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z", "M7.5 16.5v-2.25", "M10.5 16.5V12", "M13.5 16.5V9.75", "M16.5 16.5v-9"] });

// Bank-inbox icon (originally defined in workspace asset 19; converted early
// because the Overview's Roster Bank panel uses it).
export const IconBankInbox = ({ size = 18, style }) =>
  h(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round", ...(style != null ? { style } : {}) },
    [
      h("path", { d: "M22 12h-6l-2 3h-4l-2-3H2" }),
      h("path", { d: "M5.4 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.4-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.8 1.1Z" }),
    ]
  );

// PROLOOK logo placeholder — angled red "P" badge.

// ─────────── Agnostic Customizer branding ───────────
// Team Stores is brand-agnostic: whichever Customizer the rep signed in from
// brands the platform. The landing page hands the choice off via ?brand=<id>.
// PROLOOK is the default when no brand is specified. Non-PROLOOK brands render
// as text wordmark placeholders — swap in real logo assets when available.
export const CUSTOMIZER_BRANDS = {
  prolook: { name: "PROLOOK", logoInk: "assets/prolook-mark-ink.png", logoBlack: "assets/prolook-mark-black.png", logoWhite: "assets/prolook-mark.png" },
  alli: { name: "Alli Sports", wordmark: "ALLI SPORTS" },
  riddell: { name: "Riddell", wordmark: "Riddell" },
  "game-one": { name: "Game One", wordmark: "GAME ONE" },
  varsity: { name: "Varsity", wordmark: "VARSITY" },
  squadlocker: { name: "SquadLocker", wordmark: "SquadLocker" },
  "bsn-sports": { name: "BSN Sports", wordmark: "BSN SPORTS" },
  augusta: { name: "Augusta", wordmark: "AUGUSTA" },
};
export function getActiveBrand() {
  try {
    const id = new URLSearchParams(window.location.search).get("brand");
    return CUSTOMIZER_BRANDS[id] || CUSTOMIZER_BRANDS.prolook;
  } catch (e) { return CUSTOMIZER_BRANDS.prolook; }
}
// Team Stores is a brand-agnostic platform: the header always shows the neutral
// QX platform mark rather than the signed-in Customizer's brand.
// variant: "ink" (dark on light) | "black" | "white" (on dark)
export function BrandMark({ variant = "ink", height = 38 }) {
  return h("img", { src: "assets/qx-logo.png", alt: "Team Stores", style: { height: typeof height === "number" ? height + "px" : height }, class: "wx-brand-mark-1" });
}

// Small team-emblem placeholders (used in dashboard tab).
