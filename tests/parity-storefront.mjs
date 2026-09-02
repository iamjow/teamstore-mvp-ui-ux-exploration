// React-vs-Vue parity harness for the storefront conversion.
//
// Renders the ORIGINAL React components (storefront-app.jsx, Babel-transformed,
// react-dom/server) against the Vue conversions (Vite SSR) and compares
// normalized DOM. Store-consuming components render on both sides against the
// SAME fixture store object — React via SFStoreContext.Provider, Vue via
// provide("sfStore") — so every screen/state is driven identically. The real
// provider + root app are covered by the SFApp case. Run from the project
// root:  node tests/parity-storefront.mjs
import fs from "node:fs";
import { transformSync } from "@babel/core";
import { parseFragment } from "parse5";
import React from "react";
import ReactDOMServer from "react-dom/server";

const { createServer } = await import("vite");
const { createSSRApp, h } = await import("vue");
const { renderToString } = await import("vue/server-renderer");

const noop = () => {};
global.window = {
  addEventListener: noop, removeEventListener: noop, dispatchEvent: noop,
  location: { search: "", hash: "", href: "" },
};
global.document = {
  body: { style: {} },
  addEventListener: noop, removeEventListener: noop,
  querySelector: () => null,
};

// ── load the ORIGINAL React storefront ──
const src = fs.readFileSync("_reference/storefront-app.jsx", "utf8")
  // expose internals the original never window-exported
  + "\nObject.assign(window, { SFRosterPlayer, SFAddPlayer, SFGuestAccountOffer, SFScreenShell, SFFrameInner, STORE_CONFIG, cardPrice: cardPrice });";
const compiled = transformSync(src, { presets: [["@babel/preset-react", { runtime: "classic" }]] }).code;
const R = {};
new Function("React", "window", "document", compiled)(React, new Proxy(global.window, {
  set(t, k, v) { R[k] = v; t[k] = v; return true; },
}), global.document);

// ── load the Vue conversions via Vite SSR ──
const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, logLevel: "error" });
const V = {};
for (const name of [
  "SFGlobalStyle", "SFBadge", "SFDot", "SFStatus", "SFPrice", "SFProductImg", "SFSectionTitle", "SFCrest", "SFButton",
  "SFStoreProvider", "SFMobileHeader", "SFCartButton", "SFDesktopHeader", "SFBottomNav", "SFMenuDrawer", "SFSearchBar", "SFSizeGrid", "SFQty", "SFToast",
  "SFTeamGearCard", "SFProductCard", "SFCategoryCard", "SFCartModal", "SFFilterDrawer",
  "SFField", "SFInput", "SFSelect", "SFInvite", "SFRosterPlayer", "SFAddPlayer", "SFCreate", "SFSignIn", "SFSuccess", "SFOnbHeader",
  "SFWindowBanner", "SFRequiredNudge", "SFHome", "SFCollection",
  "SFSheetHeader", "SFAccordion", "SFProductInfo", "SFPersonalize", "SFAddBar", "SFCheckCircle", "SFPlayerKitCard", "SFProductDetail", "SFBundleDetail",
  "SFCartLine", "SFSummaryRow", "SFOrderSummary", "SFCart",
  "SFStepper", "SFRadioCard", "SFSecure", "SFCheckoutLeftCol", "SFCheckout", "SFReviewBlock", "SFConfirm", "SFGuestAccountOffer",
  "SFToggle", "SFAccountTabs", "SFCard", "SFInfoRow", "SFProfileBody", "SFOrderCard", "SFOrdersBody", "SFAccount", "SFOrderDetail", "SFCancelModal", "SFModalShell",
  "SFScreenShell", "SFFrameInner",
]) {
  V[name] = (await server.ssrLoadModule(`/src/components/storefront/${name}.vue`)).default;
}
V.SFApp = (await server.ssrLoadModule("/src/pages/storefront/SFApp.vue")).default;

// ── fixture store (same object drives both sides) ──
const mkStore = (over = {}) => ({
  viewer: "parent", windowState: "open", emphasis: "spotlight", bypassPassword: false, mode: "mobile", approvalRequired: false,
  route: { screen: "home", params: {} }, go: noop, back: noop, resetTo: noop,
  cart: [], cartCount: 0, cartTotals: { subtotal: 0, contributions: 0, shipping: 0, tax: 0, total: 0 },
  addToCart: noop, removeFromCart: noop, setQty: noop,
  cartModal: null, setCartModal: noop, menuOpen: false, setMenuOpen: noop, filterOpen: false, setFilterOpen: noop,
  toastMsg: null, toast: noop, checkoutStep: 1, setCheckoutStep: noop, selAddress: "a1", setSelAddress: noop, selCard: "c1", setSelCard: noop,
  placeOrder: noop, lastOrder: null, orders: R.ORDERS, requestCancel: noop,
  teamAccess: null, setTeamAccess: noop, guestEmail: "", setGuestEmail: noop,
  ...over,
});

const CART = [
  { uid: "u1", pid: "fan-hoodie", name: "Grizzlies Team Hoodie", sub: "Fleece · Unisex", img: null, tone: "navy", size: "L", qty: 1, personalization: { name: "", number: "" }, badge: "fan", price: 65, covered: false, msrp: null },
  { uid: "u2", pid: "home-jersey", bundleId: "home-kit:p15", bundleLabel: "Home Uniform Kit · Jalen Hurts", playerLabel: "Jalen Hurts", name: "Grizzlies Home Jersey", sub: "Basketball · Set-in V-neck", img: "storefront-assets/bb-jersey-home.png", tone: "grey", size: "M", qty: 2, personalization: { name: "HURTS", number: "15" }, badge: "required", price: 40, covered: false, msrp: 62.5 },
  { uid: "u3", pid: "warmup-pant", name: "Team Warm-up Pant", sub: "Travel · Tapered", img: "storefront-assets/pants-navy.png", tone: "navy", size: "M", qty: 1, personalization: { name: "", number: "" }, badge: "supplied", price: 0, covered: true, msrp: 55 },
];
const TOTALS = { subtotal: 145, contributions: 55, shipping: 0, tax: 11.24, total: 156.24 };
const FAN_CART = [CART[0]];
const GATE = { code: "RT47A", player: "Jalen Hurts", email: "jalen@example.com", phone: "", optIn: true };
const LAST_ORDER = {
  id: "6642", num: "6642", date: "Jul 28, 2026", status: "processing", pendingApproval: false, email: "jalen@example.com", guest: true,
  teamCode: "RT47A", orderFor: "Jalen Hurts", total: 156.24, cancelRequested: false,
  items: CART.map((i) => ({ pid: i.pid, name: i.name, name2: i.personalization.name ? (i.personalization.name + (i.personalization.number ? " · #" + i.personalization.number : "")) : null, badge: i.badge, size: i.size, qty: i.qty, price: i.price, covered: i.covered, img: i.img, tone: i.tone })),
  ship: R.ADDRESSES[0],
  timeline: [
    { k: "Order placed", d: "Jul 28, 2026", done: true, active: true },
    { k: "Order confirmed", d: "Pending", done: false },
  ],
};

// ── normalization (same rules as the workspace harness) ──
const IGNORED_ATTRS = new Set(["id", "for", "autofocus"]);
function parseStyle(s) {
  return s.split(";").map((d) => d.trim()).filter(Boolean)
    .map((d) => { const i = d.indexOf(":"); return d.slice(0, i).trim() + ":" + d.slice(i + 1).trim(); })
    .sort().join(";");
}
function norm(node) {
  if (node.nodeName === "#text") {
    const t = node.value.replace(/\s+/g, " ").trim();
    return t ? { text: t } : null;
  }
  if (!node.tagName) return null;
  if (node.tagName === "style") {
    const css = (node.childNodes || []).map((c) => c.value || "").join("").replace(/\s+/g, " ").trim();
    return { tag: "style", css };
  }
  const attrs = {};
  for (const { name, value } of node.attrs || []) {
    if (IGNORED_ATTRS.has(name)) continue;
    if (name === "style") { const p = parseStyle(value); if (p) attrs.style = p; continue; }
    attrs[name] = value;
  }
  const children = (node.childNodes || []).map(norm).filter(Boolean);
  return { tag: node.tagName, attrs: Object.fromEntries(Object.entries(attrs).sort()), children };
}
function canon(html) {
  const clean = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<link rel="preload"[^>]*\/?>/g, "");
  return JSON.stringify(parseFragment(clean).childNodes.map(norm).filter(Boolean));
}

// ── render helpers: both sides share the fixture store ──
const renderReact = (store, comp, props, children) =>
  ReactDOMServer.renderToStaticMarkup(
    React.createElement(R.SFStoreContext.Provider, { value: store },
      React.createElement(R[comp], props, ...(children != null ? [children] : []))));
const renderVue = (store, comp, props, children) =>
  renderToString(createSSRApp({
    provide: { sfStore: store },
    render: () => h(V[comp], { ...props }, children != null ? () => children : undefined),
  }));

// ── case battery: [name, comp, props, storeOverrides, children] ──
const CASES = [
  // atoms (asset 3)
  ["SFGlobalStyle", "SFGlobalStyle", {}],
  ["SFBadge required", "SFBadge", { kind: "required" }],
  ["SFBadge supplied", "SFBadge", { kind: "supplied" }],
  ["SFBadge covered", "SFBadge", { kind: "covered" }],
  ["SFBadge custom children", "SFBadge", { kind: "fan" }, null, "Custom Label"],
  ["SFStatus processing", "SFStatus", { status: "processing" }],
  ["SFStatus shipped", "SFStatus", { status: "shipped" }],
  ["SFStatus cancel", "SFStatus", { status: "cancel" }],
  ["SFPrice plain", "SFPrice", { value: 40 }],
  ["SFPrice msrp waived right", "SFPrice", { value: 0, msrp: 62.5, covered: true, size: 22, align: "right" }],
  ["SFProductImg src", "SFProductImg", { src: "storefront-assets/bb-jersey-home.png", label: "Jersey", tone: "grey", radius: 16 }],
  ["SFProductImg placeholder navy", "SFProductImg", { label: "Hoodie", tone: "navy", ratio: "4 / 3", pad: "9%" }],
  ["SFSectionTitle count+action", "SFSectionTitle", { count: 4, action: "View All", onAction: noop }, null, "Team Gear"],
  ["SFCrest", "SFCrest", { size: 64, color: "rgba(255,255,255,.14)" }],
  ["SFButton primary lg full", "SFButton", { variant: "primary", size: "lg", full: true, onClick: noop }, null, "Shop the Store"],
  ["SFButton danger disabled", "SFButton", { variant: "danger", disabled: true }, null, "Request Cancellation"],
  ["SFButton ghost sm", "SFButton", { variant: "ghost", size: "sm", onClick: noop }, null, "Cancel"],
  // chrome (asset 6)
  ["SFMobileHeader menu", "SFMobileHeader", {}],
  ["SFMobileHeader back+title", "SFMobileHeader", { title: "Checkout", leading: "back", trailing: "none" }],
  ["SFCartButton with count", "SFCartButton", { dark: true, onClick: noop }, { cartCount: 3 }],
  ["SFDesktopHeader parent", "SFDesktopHeader", {}, { mode: "desktop" }],
  ["SFDesktopHeader fan on orders", "SFDesktopHeader", {}, { mode: "desktop", viewer: "fan", route: { screen: "orders", params: {} } }],
  ["SFBottomNav home", "SFBottomNav", {}, { cartCount: 2 }],
  ["SFBottomNav cart screen", "SFBottomNav", {}, { route: { screen: "cart", params: {} }, cartCount: 2 }],
  ["SFMenuDrawer open", "SFMenuDrawer", {}, { menuOpen: true }],
  ["SFSearchBar", "SFSearchBar", {}],
  ["SFSizeGrid", "SFSizeGrid", { sizes: ["YS", "YM", "YL", "S", "M", "L", "XL", "2XL"], value: "M", onChange: noop }],
  ["SFQty", "SFQty", { value: 2, onChange: noop, size: 30 }],
  ["SFToast", "SFToast", {}, { toastMsg: "Added to cart" }],
  // cards (asset 7)
  ["SFTeamGearCard bundle covered", "SFTeamGearCard", { p: R.PRODUCTS[0] }],
  ["SFTeamGearCard single supplied", "SFTeamGearCard", { p: R.PRODUCTS.find((p) => p.id === "warmup-pant"), wide: true }],
  ["SFProductCard fan compact", "SFProductCard", { p: R.PRODUCTS.find((p) => p.id === "fan-hoodie"), compact: true }],
  ["SFProductCard required as fan viewer", "SFProductCard", { p: R.PRODUCTS.find((p) => p.id === "shooter") }, { viewer: "fan" }],
  ["SFCategoryCard", "SFCategoryCard", { cat: R.CATEGORIES[0] }],
  ["SFCartModal", "SFCartModal", {}, { cartModal: { items: CART, bundleLabel: null } }],
  ["SFFilterDrawer open", "SFFilterDrawer", {}, { filterOpen: true }],
  // onboarding (asset 8)
  ["SFInvite mobile", "SFInvite", {}],
  ["SFInvite desktop", "SFInvite", {}, { mode: "desktop" }],
  ["SFRosterPlayer roster", "SFRosterPlayer", { p: R.PLAYERS[0], onRemove: noop }],
  ["SFRosterPlayer added", "SFRosterPlayer", { p: { ...R.PLAYERS[0], added: true }, onRemove: noop }],
  ["SFAddPlayer", "SFAddPlayer", { onAdd: noop, onCancel: noop }],
  ["SFCreate parent", "SFCreate", {}],
  ["SFCreate fan bypass", "SFCreate", {}, { viewer: "fan", bypassPassword: true }],
  ["SFSignIn", "SFSignIn", {}],
  ["SFSuccess parent", "SFSuccess", {}],
  ["SFSuccess fan desktop", "SFSuccess", {}, { viewer: "fan", mode: "desktop" }],
  ["SFOnbHeader", "SFOnbHeader", { title: "Sign In", onBack: noop }],
  // home + collection (assets 9-10)
  ["SFWindowBanner open", "SFWindowBanner", {}],
  ["SFWindowBanner closing", "SFWindowBanner", {}, { windowState: "closing" }],
  ["SFWindowBanner closed", "SFWindowBanner", {}, { windowState: "closed" }],
  ["SFRequiredNudge parent", "SFRequiredNudge", {}],
  ["SFHome parent mobile", "SFHome", {}],
  ["SFHome parent desktop", "SFHome", {}, { mode: "desktop" }],
  ["SFHome fan", "SFHome", {}, { viewer: "fan" }],
  ["SFCollection all mobile", "SFCollection", {}, { route: { screen: "collection", params: { category: null } } }],
  ["SFCollection uniforms desktop", "SFCollection", {}, { mode: "desktop", route: { screen: "collection", params: { category: "Uniforms" } } }],
  ["SFCollection fan gear as fan", "SFCollection", {}, { viewer: "fan", route: { screen: "collection", params: { category: "Fan Gear" } } }],
  // pdp (asset 11)
  ["SFSheetHeader", "SFSheetHeader", { title: "Shooting Shirt", onClose: noop }],
  ["SFAccordion open", "SFAccordion", { label: "Description", defaultOpen: true }, null, "Body copy"],
  ["SFAccordion closed", "SFAccordion", { label: "Material" }, null, "Body copy"],
  ["SFProductInfo", "SFProductInfo", { p: R.PRODUCTS.find((p) => p.id === "shooter") }],
  ["SFPersonalize free", "SFPersonalize", { name: "SMITH", number: "7", onName: noop, onNumber: noop, roster: null, taken: [] }],
  ["SFPersonalize roster locked", "SFPersonalize", { name: "HURTS", number: "15", onName: noop, onNumber: noop, roster: { name: "Hurts", number: "15" }, taken: [] }],
  ["SFPersonalize conflict", "SFPersonalize", { name: "RODRIGUEZ", number: "15", onName: noop, onNumber: noop, roster: { name: "Rodriguez", number: "" }, taken: [{ number: "15", who: "Jalen Hurts" }] }],
  ["SFCheckCircle on", "SFCheckCircle", { on: true, onClick: noop }],
  ["SFProductDetail shooter player", "SFProductDetail", {}, { viewer: "player", route: { screen: "pdp", params: { id: "shooter" } } }],
  ["SFProductDetail fan hoodie desktop", "SFProductDetail", {}, { viewer: "fan", mode: "desktop", route: { screen: "pdp", params: { id: "fan-hoodie" } } }],
  ["SFProductDetail closed window", "SFProductDetail", {}, { windowState: "closed", route: { screen: "pdp", params: { id: "fan-tee" } } }],
  ["SFBundleDetail home-kit parent", "SFBundleDetail", {}, { route: { screen: "bundle", params: { id: "home-kit" } } }],
  ["SFBundleDetail away-kit player", "SFBundleDetail", {}, { viewer: "player", route: { screen: "bundle", params: { id: "away-kit" } } }],
  ["SFBundleDetail fan desktop", "SFBundleDetail", {}, { viewer: "fan", mode: "desktop", route: { screen: "bundle", params: { id: "home-kit" } } }],
  // cart (asset 12)
  ["SFCartLine", "SFCartLine", { i: CART[1], desktop: false }],
  ["SFSummaryRow strong", "SFSummaryRow", { label: "Total", value: "$113.14", strong: true }],
  ["SFOrderSummary with cta", "SFOrderSummary", { totals: TOTALS, cta: true, onCta: noop }],
  ["SFCart empty", "SFCart", {}],
  ["SFCart mobile", "SFCart", {}, { cart: CART, cartTotals: TOTALS }],
  ["SFCart desktop", "SFCart", {}, { mode: "desktop", cart: CART, cartTotals: TOTALS }],
  // checkout (asset 13)
  ["SFStepper mid", "SFStepper", { step: 2, steps: ["Team Access", "Shipping", "Payment", "Review"] }],
  ["SFRadioCard on", "SFRadioCard", { on: true, onClick: noop }, null, "Card body"],
  ["SFSecure", "SFSecure", {}],
  ["SFReviewBlock", "SFReviewBlock", { title: "Ship to", onEdit: noop }, null, "Address line"],
  ["SFGuestAccountOffer", "SFGuestAccountOffer", { email: "jalen@example.com" }],
  ["SFCheckout empty", "SFCheckout", {}],
  ["SFCheckout team gate step", "SFCheckout", {}, { cart: CART, cartTotals: TOTALS }],
  ["SFCheckout fan shipping step", "SFCheckout", {}, { cart: FAN_CART, cartTotals: { subtotal: 65, contributions: 0, shipping: 0, tax: 5.04, total: 70.04 } }],
  ["SFCheckout payment step desktop", "SFCheckout", {}, { mode: "desktop", cart: FAN_CART, cartTotals: { subtotal: 65, contributions: 0, shipping: 0, tax: 5.04, total: 70.04 }, checkoutStep: 2 }],
  ["SFCheckout review step", "SFCheckout", {}, { cart: CART, cartTotals: TOTALS, checkoutStep: 4, teamAccess: GATE }],
  ["SFConfirm", "SFConfirm", {}, { lastOrder: LAST_ORDER }],
  ["SFConfirm pending approval desktop", "SFConfirm", {}, { mode: "desktop", lastOrder: { ...LAST_ORDER, pendingApproval: true } }],
  // account (asset 14)
  ["SFToggle on", "SFToggle", { on: true, onChange: noop }],
  ["SFAccountTabs", "SFAccountTabs", { tab: "orders", setTab: noop }],
  ["SFCard with edit", "SFCard", { title: "Account Details", onEdit: noop }, null, "Card body"],
  ["SFInfoRow", "SFInfoRow", { label: "First Name", value: "Jalen" }],
  ["SFProfileBody parent desktop", "SFProfileBody", {}, { mode: "desktop" }],
  ["SFProfileBody fan", "SFProfileBody", {}, { viewer: "fan" }],
  ["SFOrderCard processing", "SFOrderCard", { o: R.ORDERS[0], onOpen: noop, onCancel: noop }],
  ["SFOrderCard delivered", "SFOrderCard", { o: R.ORDERS[2], onOpen: noop, onCancel: noop }],
  ["SFOrdersBody", "SFOrdersBody", { onCancel: noop }],
  ["SFAccount profile", "SFAccount", {}, { route: { screen: "profile", params: {} } }],
  ["SFAccount orders desktop", "SFAccount", {}, { mode: "desktop", route: { screen: "orders", params: {} } }],
  ["SFOrderDetail shipped", "SFOrderDetail", {}, { route: { screen: "orderDetail", params: { id: "5102" } } }],
  ["SFOrderDetail delivered desktop", "SFOrderDetail", {}, { mode: "desktop", route: { screen: "orderDetail", params: { id: "1234" } } }],
  ["SFCancelModal", "SFCancelModal", { order: R.ORDERS[0], onClose: noop }],
  ["SFModalShell", "SFModalShell", { title: "Request Order Cancellation", onClose: noop }, null, "Modal body"],
  // shell (asset 15)
  ["SFScreenShell home mobile", "SFScreenShell", {}],
  ["SFScreenShell invite (no chrome)", "SFScreenShell", {}, { route: { screen: "invite", params: {} } }],
  ["SFScreenShell pdp mobile (no chrome)", "SFScreenShell", {}, { route: { screen: "pdp", params: { id: "fan-tee" } } }],
  ["SFScreenShell home desktop", "SFScreenShell", {}, { mode: "desktop" }],
  ["SFFrameInner home", "SFFrameInner", {}],
];

let fail = 0;
for (const [name, comp, props = {}, over = null, children = null] of CASES) {
  const store = mkStore(over || {});
  let reactHtml, vueHtml;
  try {
    reactHtml = renderReact(store, comp, props, children);
    vueHtml = await renderVue(store, comp, props, children);
  } catch (e) {
    fail++;
    console.log(`FAIL  ${name} — threw: ${e.message}`);
    continue;
  }
  const ok = canon(reactHtml) === canon(vueHtml);
  if (!ok) {
    fail++;
    console.log(`FAIL  ${name}`);
    console.log(`  react: ${reactHtml.slice(0, 800)}`);
    console.log(`  vue:   ${vueHtml.replace(/<!--[\s\S]*?-->/g, "").slice(0, 800)}`);
  } else {
    console.log(`PASS  ${name}`);
  }
}

// ── the real provider + root app (default STORE_CONFIG, invite screen) ──
{
  const reactHtml = ReactDOMServer.renderToStaticMarkup(React.createElement(R.SFApp));
  const vueHtml = await renderToString(createSSRApp({ render: () => h(V.SFApp) }));
  const ok = canon(reactHtml) === canon(vueHtml);
  if (!ok) {
    fail++;
    console.log("FAIL  SFApp root (real provider)");
    console.log(`  react: ${reactHtml.slice(0, 800)}`);
    console.log(`  vue:   ${vueHtml.replace(/<!--[\s\S]*?-->/g, "").slice(0, 800)}`);
  } else {
    console.log("PASS  SFApp root (real provider)");
  }
}

await server.close();
console.log(fail ? `\n${fail} case(s) FAILED` : "\nAll parity cases passed");
process.exit(fail ? 1 : 0);
