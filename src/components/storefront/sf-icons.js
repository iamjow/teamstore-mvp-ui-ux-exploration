// Vue conversion of the storefront icon sets (storefront assets 0 + 6).
// The asset-0 icons (Icon factory, 53 glyphs, ProlookLogo, TeamCrest) were
// byte-identical to the workspace's asset-1 set and now live in
// ../shared/icons.js (consolidated at 1.23.1) — re-exported here so existing
// imports are unchanged. The storefront-only SFIcon extras stay below.
import { h } from "vue";

export * from "../shared/icons.js";

// ── extra inline icons not in the admin set (storefront asset 6) ──
export const SFIcon = ({ d, size = 22, sw = 1.7, fill = "none", style }) =>
  h(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", fill, stroke: "currentColor", "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round", ...(style != null ? { style } : {}) },
    Array.isArray(d) ? d.map((p, i) => h("path", { key: i, d: p })) : [h("path", { d })]
  );

export const IconMenu = (p) => h(SFIcon, { ...p, d: ["M3 6h18", "M3 12h18", "M3 18h18"] });
export const IconHomeNav = (p) => h(SFIcon, { ...p, d: ["M3 11l9-8 9 8", "M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"] });
export const IconBagNav = (p) => h(SFIcon, { ...p, d: ["M6 8a6 6 0 1 1 12 0", "M4 8h16l-1.2 12.1a2 2 0 0 1-2 1.9H7.2a2 2 0 0 1-2-1.9L4 8z"] });
export const IconMinus = (p) => h(SFIcon, { ...p, d: ["M5 12h14"] });
export const IconHash = (p) => h(SFIcon, { ...p, d: ["M9 3L7 21", "M17 3l-2 18", "M3.5 8.5h17", "M3 15.5h17"] });
export const IconTruck = (p) => h(SFIcon, { ...p, d: ["M3 6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v9H3V6z", "M15 9h3.5l2.5 3v3H15", "M7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z", "M18 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"] });
export const IconRepeat = (p) => h(SFIcon, { ...p, d: ["M17 2l4 4-4 4", "M3 11V9a4 4 0 0 1 4-4h14", "M7 22l-4-4 4-4", "M21 13v2a4 4 0 0 1-4 4H3"] });
export const IconHeadset = (p) => h(SFIcon, { ...p, d: ["M4 13a8 8 0 0 1 16 0", "M4 13v3a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 1z", "M20 13v3a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 1z", "M12 21h2"] });
export const IconLogout = (p) => h(SFIcon, { ...p, d: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17l5-5-5-5", "M21 12H9"] });
