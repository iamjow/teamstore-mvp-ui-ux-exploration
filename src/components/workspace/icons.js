// Vue conversion of workspace asset 1 ("Small SVG icon set — line icons
// matching the PROLOOK admin UI") plus the brand utilities that live in the
// same asset. Functional components mirror the original one-liner React
// components 1:1. The original exposed everything on `window` for cross-asset
// access; here ES module exports replace that.
import { h } from "vue";

export const Icon = ({ d, size = 18, stroke = 1.6, fill = "none", style }) =>
  h(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", fill, stroke: "currentColor", "stroke-width": stroke, "stroke-linecap": "round", "stroke-linejoin": "round", ...(style != null ? { style } : {}) },
    Array.isArray(d) ? d.map((p, i) => h("path", { key: i, d: p })) : [h("path", { d })]
  );

export const IconUser = (p) => h(Icon, { ...p, d: ["M20 21a8 8 0 1 0-16 0", "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"] });
export const IconUserSolid = (p) => h(Icon, { ...p, fill: "currentColor", stroke: "none", d: "M12 12c2.7 0 4.9-2.2 4.9-4.9S14.7 2.2 12 2.2 7.1 4.4 7.1 7.1 9.3 12 12 12zm0 2.5c-3.3 0-9.9 1.7-9.9 4.9V22h19.8v-2.5c0-3.3-6.6-5-9.9-5z" });
export const IconPin = (p) => h(Icon, { ...p, d: ["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z", "M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"] });
export const IconImage = (p) => h(Icon, { ...p, d: ["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z", "M3 16l5-5 4 4 3-3 6 6", "M9 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"] });
export const IconBriefcase = (p) => h(Icon, { ...p, d: ["M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z", "M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1", "M3 12h18"] });
export const IconCart = (p) => h(Icon, { ...p, d: ["M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6", "M10 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z", "M17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"] });
export const IconBag = (p) => h(Icon, { ...p, d: ["M6 7a6 6 0 1 1 12 0", "M4 7h16l-1.4 12.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 7z"] });
export const IconStore = (p) => h(Icon, { ...p, d: ["M3 9l1.5-5h15L21 9", "M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9", "M9 20v-5h6v5", "M3 9h18"] });
export const IconDollar = (p) => h(Icon, { ...p, d: ["M12 1v22", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"] });
export const IconSearch = (p) => h(Icon, { ...p, d: ["M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z", "M16 16l4 4"] });
export const IconSliders = (p) => h(Icon, { ...p, d: ["M4 6h10", "M18 6h2", "M4 12h2", "M10 12h10", "M4 18h12", "M16 18h4", "M14 4v4", "M8 10v4", "M14 16v4"] });
export const IconChevron = (p) => h(Icon, { ...p, d: "M6 9l6 6 6-6" });
export const IconChevronRight = (p) => h(Icon, { ...p, d: "M9 6l6 6-6 6" });
export const IconColumns = (p) => h(Icon, { ...p, d: ["M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5z", "M10 4v16", "M15 4v16"] });
export const IconPlus = (p) => h(Icon, { ...p, d: ["M12 5v14", "M5 12h14"] });
export const IconX = (p) => h(Icon, { ...p, d: ["M5 5l14 14", "M19 5L5 19"] });
export const IconCheck = (p) => h(Icon, { ...p, d: "M4 12l5 5L20 6" });
export const IconExternal = (p) => h(Icon, { ...p, d: ["M14 4h6v6", "M20 4l-9 9", "M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"] });
export const IconCircleCheck = (p) => h(Icon, { ...p, d: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M8.5 12l2.5 2.5L16 9"] });
export const IconClipboard = (p) => h(Icon, { ...p, d: ["M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z", "M8 6H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2"] });
export const IconEdit = (p) => h(Icon, { ...p, d: ["M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z", "M14 6l4 4"] });
export const IconUpload = (p) => h(Icon, { ...p, d: ["M12 16V4", "M6 10l6-6 6 6", "M4 20h16"] });
export const IconTrash = (p) => h(Icon, { ...p, d: ["M3 6h18", "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"] });
export const IconAlert = (p) => h(Icon, { ...p, d: ["M12 2L1 22h22L12 2z", "M12 9v5", "M12 18h.01"] });
export const IconShield = (p) => h(Icon, { ...p, d: ["M12 2l9 4v6c0 5-3.6 9.4-9 10-5.4-.6-9-5-9-10V6l9-4z", "M9 12l2 2 4-4"] });
export const IconLock = (p) => h(Icon, { ...p, d: ["M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z", "M8 11V7a4 4 0 0 1 8 0v4"] });
export const IconUnlock = (p) => h(Icon, { ...p, d: ["M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z", "M8 11V7a4 4 0 0 1 7.5-1.9"] });
export const IconArrowRight = (p) => h(Icon, { ...p, d: ["M4 12h16", "M14 6l6 6-6 6"] });
export const IconClock = (p) => h(Icon, { ...p, d: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 7v5l3 2"] });
export const IconCalendar = (p) => h(Icon, { ...p, d: ["M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z", "M4 9h16", "M8 3v4", "M16 3v4"] });
export const IconTrophy = (p) => h(Icon, { ...p, d: ["M6 4h12v4a6 6 0 0 1-12 0V4z", "M6 6H3.5a2.5 2.5 0 0 0 4 2", "M18 6h2.5a2.5 2.5 0 0 1-4 2", "M9 14.5V18", "M15 14.5V18", "M8 21h8", "M9 21v-1.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V21"] });
export const IconUsers = (p) => h(Icon, { ...p, d: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"] });
export const IconLayers = (p) => h(Icon, { ...p, d: ["M12 2l9 5-9 5-9-5 9-5z", "M3 12l9 5 9-5", "M3 17l9 5 9-5"] });
export const IconGrid = (p) => h(Icon, { ...p, d: ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M13 13h7v7h-7z"] });
export const IconGroupAdd = (p) => h(Icon, { ...p, d: ["M3.5 3.5h6v6h-6z", "M14.5 3.5h6v6h-6z", "M3.5 14.5h6v6h-6z", "M17.5 14.5v6", "M14.5 17.5h6"] });
export const IconChevronLeft = (p) => h(Icon, { ...p, d: "M15 18l-6-6 6-6" });
export const IconSettings = (p) => h(Icon, { ...p, d: ["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"] });
export const IconShare = (p) => h(Icon, { ...p, d: ["M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M8.6 13.5l6.8 3.9", "M15.4 6.6L8.6 10.5"] });
export const IconLink = (p) => h(Icon, { ...p, d: ["M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5", "M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"] });
export const IconMail = (p) => h(Icon, { ...p, d: ["M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z", "M3 7l9 6 9-6"] });
export const IconPhone = (p) => h(Icon, { ...p, d: ["M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2.2 2A16 16 0 0 1 2.2 6.2 2 2 0 0 1 4 4z"] });
export const IconDownload = (p) => h(Icon, { ...p, d: ["M12 4v12", "M6 10l6 6 6-6", "M4 20h16"] });
export const IconPaperclip = (p) => h(Icon, { ...p, d: ["M21.44 11.05l-8.49 8.49a5.5 5.5 0 0 1-7.78-7.78l8.49-8.49a3.67 3.67 0 0 1 5.19 5.19l-8.5 8.49a1.83 1.83 0 0 1-2.59-2.59l7.84-7.84"] });
// Folder (Leagues) + nested sub-folder (League Groups)
export const IconFolder = (p) => h(Icon, { ...p, d: ["M3 7a2 2 0 0 1 2-2h4l2 2.2h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"] });
export const IconSubfolder = (p) => h(Icon, { ...p, d: ["M5 8a1.6 1.6 0 0 1 1.6-1.6h3.2l1.6 1.7h6.4A1.6 1.6 0 0 1 19.4 9.4V17a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 17V8z", "M9 19.2h9.4a1.6 1.6 0 0 0 1.6-1.6V11"] });
// ── Workspace side-nav + toolbar icons ──
export const IconInfo = (p) => h(Icon, { ...p, d: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 11v5", "M12 8h.01"] });
// Bar-graph-in-box — Reports (figma bar-graph-box, Size=Large Style=Outline)
export const IconBarGraphBox = (p) => h(Icon, { ...p, d: ["M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z", "M7.5 16.5v-2.25", "M10.5 16.5V12", "M13.5 16.5V9.75", "M16.5 16.5v-9"] });
export const IconReceipt = (p) => h(Icon, { ...p, d: ["M6 3h12a1 1 0 0 1 1 1v17l-3-2-2 2-2-2-2 2-2-2-3 2V4a1 1 0 0 1 1-1z", "M9 8h6", "M9 12h6"] });
export const IconShirt = (p) => h(Icon, { ...p, d: ["M8 3l4 3 4-3 4.5 3.2-2.3 4-2.2-1.1V21H8V9.1L5.8 10.2 3.5 6.2 8 3z"] });
export const IconList = (p) => h(Icon, { ...p, d: ["M8 6h13", "M8 12h13", "M8 18h13", "M3.5 6h.01", "M3.5 12h.01", "M3.5 18h.01"] });
export const IconFilter = (p) => h(Icon, { ...p, d: ["M3 5h18l-7 8v6l-4-2v-4L3 5z"] });
export const IconSort = (p) => h(Icon, { ...p, d: ["M7 4v16", "M4 8l3-4 3 4", "M17 20V4", "M14 16l3 4 3-4"] });
export const IconTrendUp = (p) => h(Icon, { ...p, d: ["M3 17l6-6 4 4 8-8", "M15 7h6v6"] });
export const IconTrendDown = (p) => h(Icon, { ...p, d: ["M3 7l6 6 4-4 8 8", "M15 17h6v-6"] });
export const IconWallet = (p) => h(Icon, { ...p, d: ["M3 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v0H5a2 2 0 0 0-2 2z", "M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z", "M16 13h.01"] });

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
export const ProlookLogo = ({ size = 32 }) =>
  h("svg", { width: size, height: size * 0.85, viewBox: "0 0 40 34", "aria-label": "PROLOOK" }, [
    h("path", { d: "M3 2 H22 A12 12 0 0 1 22 22 H14 V32 H3 Z", fill: "#e1251b" }),
    h("path", { d: "M13 9 H21 A3 3 0 0 1 21 15 H13 Z", fill: "#ffffff" }),
    h("text", { x: "2", y: "33", "font-family": "Inter, sans-serif", "font-size": "5.5", "font-weight": "800", "letter-spacing": "0.5", fill: "#0e0e10" }, "PROLOOK"),
  ]);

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
export const TeamCrest = ({ kind = "shield", color = "#e1251b" }) => {
  if (kind === "shield") return h("svg", { width: "22", height: "22", viewBox: "0 0 24 24" }, [
    h("path", { d: "M12 2l9 3v7c0 5-4 8-9 10-5-2-9-5-9-10V5l9-3z", fill: color }),
    h("circle", { cx: "12", cy: "12", r: "3", fill: "#fff" }),
  ]);
  if (kind === "ball") return h("svg", { width: "22", height: "22", viewBox: "0 0 24 24" }, [
    h("circle", { cx: "12", cy: "12", r: "10", fill: color }),
    h("path", { d: "M5 8 Q12 14 19 8 M5 16 Q12 10 19 16", stroke: "#fff", "stroke-width": "1.4", fill: "none" }),
  ]);
  return null;
};
