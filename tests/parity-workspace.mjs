// React-vs-Vue parity harness for the phased workspace conversion.
//
// Renders the ORIGINAL React components (extracted straight from
// workspace-app.jsx and Babel-transformed) with react-dom/server, renders the
// Vue conversions with vue/server-renderer via Vite SSR, and compares
// normalized DOM trees (sorted attributes, parsed style declarations,
// collapsed whitespace). id/for values are ignored (React useId vs our
// counter). Run from the project root:  node tests/parity-workspace.mjs
import fs from "node:fs";
import { transformSync } from "@babel/core";
import { parseFragment } from "parse5";
import React from "react";
import ReactDOMServer from "react-dom/server";

// ── load Vue/Vite BEFORE installing shims (vue's env detection must not see
// a fake document), then shim the browser globals that module-scope code and
// SSR-immediate watchers touch ──
const { createServer } = await import("vite");
const { createSSRApp, h } = await import("vue");
const { renderToString } = await import("vue/server-renderer");

const noop = () => {};
global.window = {
  addEventListener: noop, removeEventListener: noop, dispatchEvent: noop,
  location: { search: "", hash: "", href: "" },
  parent: { postMessage: noop },
};
global.document = {
  body: { style: {} },
  addEventListener: noop, removeEventListener: noop,
};

// ── load ORIGINAL React assets 1+2 from workspace-app.jsx ──
const src = fs.readFileSync("workspace-app.jsx", "utf8");
const a1 = src.indexOf("/* ===== ASSET 1 ");
const a16 = src.indexOf("/* ===== ASSET 16 ");
const a17 = src.indexOf("/* ===== ASSET 17 ");
const a19 = src.indexOf("/* ===== ASSET 19 ");
const a23 = src.indexOf("/* ===== ASSET 23 ");
const a24 = src.indexOf("/* ===== ASSET 24 ");
const a20 = src.indexOf("/* ===== ASSET 20 ");
// asset-19 leaf dependencies (roster seeds, bank seeds, IconBankInbox)
const seedStart = src.indexOf("const ROSTER_BRAND_COLORS = [");
const seedEndAnchor = src.indexOf("function bankSeedCounts(seed)");
const seedEnd = src.indexOf("\n", seedEndAnchor);
const ibStart = src.indexOf("function IconBankInbox({ size = 18, style }) {");
const ibEnd = src.indexOf("function BankZonePlaceholder");
// asset-20 cluster (defaultApplicationSizes → ModalConfigSections →
// ConfirmSizesModal → SizeRow → defaultPricing → ProfitInput → Radio → InfoTooltip)
const cfgStart = src.indexOf("function defaultApplicationSizes()");
const cfgEnd = src.indexOf("// ─────────── Products list — DRAFTS / PUBLISHED ───────────");
// asset-20/21 leaves (product photos + DefaultProductThumb, BundleToggle)
const ppStart = src.indexOf("const PRODUCT_PHOTOS = [");
const ppEnd = src.indexOf("const SmileIcon");
const btStart = src.indexOf("function BundleToggle({ on, onChange })");
const btEnd = src.indexOf("// ─────────── BundleEditBody ───────────");
// asset-19 phase-8a slices: dashboard chrome/stats/payouts + AddProducts page,
// and the FloatingActionBar/EmptyTabState cluster
const d19Start = a19;
const d19End = src.indexOf("function ProductsTab({ store, onCustomize");
const fabStart = src.indexOf("function FloatingActionBar({ children, leftChildren })");
const fabEnd = src.indexOf("function formatStoreDate(iso)");
// phase-8b slices: manager strip/RosterTab (between the seed slice and
// IconBankInbox), bank zones → roster tables (between IconBankInbox and the
// FloatingActionBar slice), formatStoreDate → GeneralInfo (after the fab
// slice through the asset-20 marker), the asset-22 STATUS_STYLES leaf, and
// the asset-28 settings leaves (SettingsToggle → TMAccessSection)
const stStart = src.indexOf("const STATUS_STYLES = {");
const stEnd = src.indexOf("// Human-readable definition");
const setStart = src.indexOf("// Small iOS-style toggle used across the new settings sections.");
const setEnd = src.indexOf("// ── 3.1 Emails");
if ([a1, a16, a17, a19, a20, a23, a24, seedStart, seedEndAnchor, ibStart, ibEnd, cfgStart, cfgEnd, ppStart, ppEnd, btStart, btEnd, d19End, fabStart, fabEnd, stStart, stEnd, setStart, setEnd].includes(-1)) throw new Error("asset markers not found");
// assets 1–15 (foundations → wizard) + 16 (small modals) + 23 (customizer
// steps) + the leaf dependency slices from assets 18/19/20/21; the
// unconverted middle assets are skipped
const reactSrc = src.slice(seedStart, seedEnd) + "\n" + src.slice(ibStart, ibEnd) + "\n"
  + src.slice(cfgStart, cfgEnd) + "\n"
  + src.slice(ppStart, ppEnd) + "\n" + src.slice(btStart, btEnd) + "\n"
  + src.slice(a1, a16) + "\n" + src.slice(a16, a17) + "\n" + src.slice(a17, a19) + "\n" + src.slice(a23, a24)
  + "\n" + src.slice(d19Start, d19End) + "\n" + src.slice(fabStart, fabEnd)
  // phase-8b: the full roster system, OW scheduler, GeneralInfo + leaves
  + "\n" + src.slice(seedEnd, ibStart) + "\n" + src.slice(ibEnd, fabStart) + "\n" + src.slice(fabEnd, a20)
  + "\n" + src.slice(stStart, stEnd) + "\n" + src.slice(setStart, setEnd)
  // expose phase-8a internals that the original never window-exported
  + "\nObject.assign(window, { PayoutsTab, SelectApplicationSizeModal, OrdersTab, AddProductsPage, ChooseCustomizerModal, EmptyTabState, StatusDropdown, StoreSwitcher });"
  // expose phase-8b internals
  + "\nObject.assign(window, { MgrSrcBadge, ManagerFieldsGrid, AssignManagersModal, RosterManagerStrip, RosterManagerStripEditable, RosterTab, BankZonePlaceholder, BankConflictModal, BankZone, CanvasHandle, CanvasParentNode, CanvasTeamNode, CanvasAddTeamTile, CanvasPanelField, CanvasSwatches, CanvasCopyCode, CanvasConfirmModal, TeamCanvasView, RosterCrumbs, RosterBanner, RosterHome, RosterGroupCard, LooseRosterRow, RosterGroupDetail, TeamManagerLabel, GroupRosterRow, RosterRowMenu, RosterGroupRowMenu, RosterConfirmDeleteModal, RModalInput, RModalSelect, RModalFooter, RosterGroupModal, NewRosterModal, AddRosterModal, TeamGearDrawer, RosterPlayerTable, PlayerEditRow, RosterInput, RosterCheckbox, RowMenu, PlayerDrawer, MenuItem, ConfirmDeleteModal, RosterDangerConfirmModal, ShareTeamStoreModal, ShareRosterTemplateModal, UploadRosterModal, TeamManagerMapping, OWSegmented, OWDateTimeInput, OWReadCell, OWTzSelect, OWPill, OWBulkModal, OWGroupHeader, OrderWindowScheduler, GeneralInfo, DetailCard, DetailRow, DetailField, SettingsToggle, NumberSelectionCard, RepeatingCloseBlock, TMAccessSection });";
const compiled = transformSync(reactSrc, { presets: [["@babel/preset-react", { runtime: "classic" }]] }).code;
const R = {}; // originals land here via the Object.assign(window, ...) calls
new Function("React", "window", "document", compiled)(React, new Proxy(global.window, {
  set(t, k, v) { R[k] = v; t[k] = v; return true; },
}), global.document);
Object.assign(R, global.window); // Object.assign(window, {...}) path

// ── load the Vue conversions via Vite SSR ──
const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, logLevel: "error" });
const icons = await server.ssrLoadModule("/src/components/workspace/icons.js");
const V = { ...icons };
for (const name of ["Button", "TextField", "SelectField", "PhoneField", "Checkbox", "Modal", "Toast",
  "UtilityBar", "GlobalHeader", "NavTabs", "TeamStoresHeader", "TeamStoresTabs"]) {
  V[name] = (await server.ssrLoadModule(`/src/components/workspace/${name}.vue`)).default;
}
for (const [name, path] of [
  ["ProlookHome", "/src/pages/workspace/ProlookHome.vue"],
  ["EmptyState", "/src/pages/workspace/EmptyState.vue"],
  ["TeamStoresPortal", "/src/pages/workspace/portal/TeamStoresPortal.vue"],
  ["FeatureGate", "/src/pages/workspace/access/FeatureGate.vue"],
  ["AccessApplyForm", "/src/pages/workspace/access/AccessApplyForm.vue"],
  ["AccessPending", "/src/pages/workspace/access/AccessPending.vue"],
  ["StripeVerifying", "/src/pages/workspace/access/StripeVerifying.vue"],
  ["SalesTaxModal", "/src/components/workspace/modals/SalesTaxModal.vue"],
  ["CancelConfirmModal", "/src/components/workspace/modals/CancelConfirmModal.vue"],
  ["LoadingOverlay", "/src/components/workspace/modals/LoadingOverlay.vue"],
  ["CreateLeagueModal", "/src/components/workspace/leagues/CreateLeagueModal.vue"],
  ["CreateGroupModal", "/src/components/workspace/leagues/CreateGroupModal.vue"],
  ["LeaguePills", "/src/components/workspace/leagues/LeaguePills.vue"],
  ["LeagueCard", "/src/components/workspace/leagues/LeagueCard.vue"],
  ["LeagueSettings", "/src/pages/workspace/LeagueSettings.vue"],
  ["StoreList", "/src/pages/workspace/StoreList.vue"],
  ["LeaguesGrid", "/src/pages/workspace/LeaguesGrid.vue"],
  ["ToolbarMenu", "/src/components/workspace/ToolbarMenu.vue"],
  ["ListToolbar", "/src/components/workspace/ListToolbar.vue"],
  ["ListPageHeader", "/src/components/workspace/ListPageHeader.vue"],
  ["OverviewDashboard", "/src/pages/workspace/OverviewDashboard.vue"],
  ["StoreTag", "/src/components/workspace/orders/StoreTag.vue"],
  ["CreateForm", "/src/pages/workspace/CreateForm.vue"],
  ["TemplateWorkspace", "/src/pages/workspace/TemplateWorkspace.vue"],
  ["TemplateRepository", "/src/pages/workspace/TemplateRepository.vue"],
  ["Customizer", "/src/pages/workspace/Customizer.vue"],
  ["Section", "/src/components/workspace/create-store/Section.vue"],
  ["StoreTemplateInterstitial", "/src/components/workspace/modals/StoreTemplateInterstitial.vue"],
  ["CreateTemplateModal", "/src/components/workspace/modals/CreateTemplateModal.vue"],
  ["WizardStepper", "/src/components/workspace/wizard/WizardStepper.vue"],
  ["Step1Basics", "/src/components/workspace/wizard/Step1Basics.vue"],
  ["Step3Products", "/src/components/workspace/wizard/Step3Products.vue"],
  ["Step4Compliance", "/src/components/workspace/wizard/Step4Compliance.vue"],
  ["Step5Design", "/src/components/workspace/wizard/Step5Design.vue"],
  ["Step6Review", "/src/components/workspace/wizard/Step6Review.vue"],
  ["LaunchStoreModal", "/src/components/workspace/launch/LaunchStoreModal.vue"],
  ["LaunchSuccessModal", "/src/components/workspace/launch/LaunchSuccessModal.vue"],
  ["LiveStoreControls", "/src/components/workspace/launch/LiveStoreControls.vue"],
  ["EditStoreDetailsModal", "/src/components/workspace/settings-modals/EditStoreDetailsModal.vue"],
  ["EditShippingTaxModal", "/src/components/workspace/settings-modals/EditShippingTaxModal.vue"],
  ["EditDistributionModelModal", "/src/components/workspace/settings-modals/EditDistributionModelModal.vue"],
  ["TeamEmblem", "/src/components/workspace/store-workspace/TeamEmblem.vue"],
  ["StatusDropdown", "/src/components/workspace/store-workspace/StatusDropdown.vue"],
  ["StoreSwitcher", "/src/components/workspace/store-workspace/StoreSwitcher.vue"],
  ["StoreWorkspaceBar", "/src/components/workspace/store-workspace/StoreWorkspaceBar.vue"],
  ["StoreSideNav", "/src/components/workspace/store-workspace/StoreSideNav.vue"],
  ["PayoutsTab", "/src/components/workspace/dashboard/PayoutsTab.vue"],
  ["SelectApplicationSizeModal", "/src/components/workspace/dashboard/SelectApplicationSizeModal.vue"],
  ["OrdersTab", "/src/components/workspace/dashboard/OrdersTabLegacy.vue"],
  ["EmptyTabState", "/src/components/workspace/dashboard/EmptyTabState.vue"],
  ["ChooseCustomizerModal", "/src/components/workspace/dashboard/ChooseCustomizerModal.vue"],
  ["AddProductsPage", "/src/pages/workspace/AddProductsPage.vue"],
  // ── phase 8b: roster system + OW scheduler + GeneralInfo ──
  ["MgrSrcBadge", "/src/components/workspace/roster/MgrSrcBadge.vue"],
  ["ManagerFieldsGrid", "/src/components/workspace/roster/ManagerFieldsGrid.vue"],
  ["AssignManagersModal", "/src/components/workspace/roster/AssignManagersModal.vue"],
  ["RosterManagerStrip", "/src/components/workspace/roster/RosterManagerStrip.vue"],
  ["RosterManagerStripEditable", "/src/components/workspace/roster/RosterManagerStripEditable.vue"],
  ["RosterTab", "/src/components/workspace/roster/RosterTab.vue"],
  ["BankZonePlaceholder", "/src/components/workspace/roster/BankZonePlaceholder.vue"],
  ["BankConflictModal", "/src/components/workspace/roster/BankConflictModal.vue"],
  ["BankZone", "/src/components/workspace/roster/BankZone.vue"],
  ["CanvasHandle", "/src/components/workspace/roster/CanvasHandle.vue"],
  ["CanvasSwatches", "/src/components/workspace/roster/CanvasSwatches.vue"],
  ["CanvasCopyCode", "/src/components/workspace/roster/CanvasCopyCode.vue"],
  ["CanvasConfirmModal", "/src/components/workspace/roster/CanvasConfirmModal.vue"],
  ["CanvasAddTeamTile", "/src/components/workspace/roster/CanvasAddTeamTile.vue"],
  ["CanvasParentNode", "/src/components/workspace/roster/CanvasParentNode.vue"],
  ["CanvasTeamNode", "/src/components/workspace/roster/CanvasTeamNode.vue"],
  ["TeamCanvasView", "/src/components/workspace/roster/TeamCanvasView.vue"],
  ["RosterCrumbs", "/src/components/workspace/roster/RosterCrumbs.vue"],
  ["RosterHome", "/src/components/workspace/roster/RosterHome.vue"],
  ["RosterGroupCard", "/src/components/workspace/roster/RosterGroupCard.vue"],
  ["LooseRosterRow", "/src/components/workspace/roster/LooseRosterRow.vue"],
  ["RosterGroupDetail", "/src/components/workspace/roster/RosterGroupDetail.vue"],
  ["TeamManagerLabel", "/src/components/workspace/roster/TeamManagerLabel.vue"],
  ["GroupRosterRow", "/src/components/workspace/roster/GroupRosterRow.vue"],
  ["RosterRowMenu", "/src/components/workspace/roster/RosterRowMenu.vue"],
  ["RosterGroupRowMenu", "/src/components/workspace/roster/RosterGroupRowMenu.vue"],
  ["RosterConfirmDeleteModal", "/src/components/workspace/roster/RosterConfirmDeleteModal.vue"],
  ["RModalInput", "/src/components/workspace/roster/RModalInput.vue"],
  ["RModalSelect", "/src/components/workspace/roster/RModalSelect.vue"],
  ["RModalFooter", "/src/components/workspace/roster/RModalFooter.vue"],
  ["RosterGroupModal", "/src/components/workspace/roster/RosterGroupModal.vue"],
  ["NewRosterModal", "/src/components/workspace/roster/NewRosterModal.vue"],
  ["AddRosterModal", "/src/components/workspace/roster/AddRosterModal.vue"],
  ["TeamGearDrawer", "/src/components/workspace/roster/TeamGearDrawer.vue"],
  ["RosterPlayerTable", "/src/components/workspace/roster/RosterPlayerTable.vue"],
  ["PlayerEditRow", "/src/components/workspace/roster/PlayerEditRow.vue"],
  ["RosterInput", "/src/components/workspace/roster/RosterInput.vue"],
  ["RosterCheckbox", "/src/components/workspace/roster/RosterCheckbox.vue"],
  ["RowMenu", "/src/components/workspace/roster/RowMenu.vue"],
  ["PlayerDrawer", "/src/components/workspace/roster/PlayerDrawer.vue"],
  ["ConfirmDeleteModal", "/src/components/workspace/roster/ConfirmDeleteModal.vue"],
  ["RosterDangerConfirmModal", "/src/components/workspace/roster/RosterDangerConfirmModal.vue"],
  ["ShareTeamStoreModal", "/src/components/workspace/roster/ShareTeamStoreModal.vue"],
  ["ShareRosterTemplateModal", "/src/components/workspace/roster/ShareRosterTemplateModal.vue"],
  ["UploadRosterModal", "/src/components/workspace/roster/UploadRosterModal.vue"],
  ["TeamManagerMapping", "/src/components/workspace/roster/TeamManagerMapping.vue"],
  ["OWSegmented", "/src/components/workspace/roster/OWSegmented.vue"],
  ["OWDateTimeInput", "/src/components/workspace/roster/OWDateTimeInput.vue"],
  ["OWReadCell", "/src/components/workspace/roster/OWReadCell.vue"],
  ["OWTzSelect", "/src/components/workspace/roster/OWTzSelect.vue"],
  ["OWPill", "/src/components/workspace/roster/OWPill.vue"],
  ["OWBulkModal", "/src/components/workspace/roster/OWBulkModal.vue"],
  ["OWGroupHeader", "/src/components/workspace/roster/OWGroupHeader.vue"],
  ["OrderWindowScheduler", "/src/components/workspace/roster/OrderWindowScheduler.vue"],
  ["GeneralInfo", "/src/components/workspace/settings/GeneralInfo.vue"],
  ["DetailCard", "/src/components/workspace/settings/DetailCard.vue"],
  ["DetailRow", "/src/components/workspace/settings/DetailRow.vue"],
  ["DetailField", "/src/components/workspace/settings/DetailField.vue"],
  ["SettingsToggle", "/src/components/workspace/settings/SettingsToggle.vue"],
  ["NumberSelectionCard", "/src/components/workspace/settings/NumberSelectionCard.vue"],
  ["RepeatingCloseBlock", "/src/components/workspace/settings/RepeatingCloseBlock.vue"],
  ["TMAccessSection", "/src/components/workspace/settings/TMAccessSection.vue"],
]) {
  V[name] = (await server.ssrLoadModule(path)).default;
}

// ── phase-4 fixtures ──
const FIX_STORES = [
  { id: "s1", storeTitle: "Rams", teamName: "Rams", sport: "Football", shipCity: "Perrisville", shipState: "California", ownership: "mine", revenue: 1200.5, live: true, status: "active", teamColors: ["#ec6c2a"], createdByName: "George Harrison" },
  { id: "s2", storeTitle: "Gators", teamName: "Gators", sport: "Basketball", shipCity: "Austin", shipState: "Texas", ownership: "joined", revenue: 300, live: false, status: "active", teamColors: ["#1f9d55"], storeType: "league" },
  { id: "s3", storeTitle: "Honey Badgers", teamName: "Honey Badgers", sport: "Volleyball", shipCity: "Perrisville", shipState: "California", ownership: "mine", revenue: 980.25, live: true, status: "hold", teamColors: ["#f5b400"] },
];
// Wizard-data fixture — mirrors buildWizardData(presetData) so both React and
// Vue step components receive the identical data object.
function FIX_WIZ(p = {}) {
  const slug = (s) => (s || "").toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return {
    storeType: p.storeType || "league",
    rosterAssignments: p.rosterAssignments || {},
    fundraisingEnabled: p.fundraisingEnabled ?? true,
    storeTitle: p.storeTitle || "",
    teamName: p.teamName || "",
    teamColors: p.teamColors || [],
    teamLogo: p.teamLogo || null,
    sport: p.sport || "",
    contactPref: p.contactPref || "Email & Phone",
    email: p.email || "",
    phone: p.phone || "",
    storeOpenMode: p.storeOpenMode || "set-window",
    storeOpenStart: p.storeOpenStart || "",
    storeOpenEnd: p.storeOpenEnd || "",
    connectedTeam: p.connectedTeam || "",
    sports: p.sports || [],
    contactEmailMode: p.contactEmailMode || "service",
    contactEmailSalesperson: p.contactEmailSalesperson || "",
    contactEmailCustom: p.contactEmailCustom || "",
    contactPhoneMode: p.contactPhoneMode || "service",
    contactPhoneSalesperson: p.contactPhoneSalesperson || "",
    contactPhoneCustom: p.contactPhoneCustom || "",
    shipName: p.shipName || "",
    shipStreet: p.shipStreet || "",
    shipCity: p.shipCity || "",
    shipState: p.shipState || "",
    shipZip: p.shipZip || "",
    shipCountry: p.shipCountry || "United States",
    shipOption: p.shipOption || "",
    collectTax: p.collectTax !== false,
    taxRate: p.taxRate || "",
    distributionFormat: p.distributionFormat || "popup",
    storeSlug: p.storeSlug || slug(p.storeTitle || ""),
    _slugTouched: !!p.storeSlug,
    managerName: p.managerName || p.shipName || "",
    urgencyTimers: p.urgencyTimers != null ? p.urgencyTimers : true,
    distributionModel: p.distributionModel || "coach",
    curatedProducts: p.curatedProducts || [],
    collectPlayerName: p.collectPlayerName != null ? p.collectPlayerName : true,
    collectRosterNumber: p.collectRosterNumber != null ? p.collectRosterNumber : true,
    taxMode: p.taxMode || (p.collectTax === false ? "exempt" : "zip"),
    flatTaxRate: p.flatTaxRate || "",
    taxState: p.taxState || "",
    taxLiabilityAgreed: p.taxLiabilityAgreed != null ? p.taxLiabilityAgreed : false,
    heroTheme: p.heroTheme || "pitch",
    primaryColor: p.primaryColor || p.teamColors && p.teamColors[1] || "#e1251b",
    announcement: p.announcement || "",
    _fromUserTemplate: !!p._fromUserTemplate,
    _templateName: p._templateName || "",
    _templateBlocks: p._templateBlocks || null,
  };
}

const FIX_LEAGUES = [
  {
    id: "lg1", name: "Cougars Athletic", location: "Perrisville, CA", avatarColor: "#7c1d2b",
    storeIds: ["s1", "s3"], logo: null,
    groups: [{ id: "g1", name: "Boys Basketball", storeIds: ["s1"] }],
    members: [
      { id: "m1", name: "Jane Smith", email: "jane@x.com", role: "Owner", color: "#1d3a8a" },
      { id: "m2", name: "John Doe", email: "john@x.com", role: "Manager" },
    ],
  },
];

// ── phase-8b fixtures: shared roster org + bank clusters ──
const FIX_CAP = (id, player, jersey, item, tier, email) => ({
  id, player, nameOnJersey: player.split(" ").slice(-1)[0], jersey, size: "YM", item, tier,
  email, phone: "(385) 555-0114", address: "1180 Fox Hollow Ln, Draper, UT 84020",
  order: "435AFHSPY4D91", date: "Jul 21, 2026",
});
const FIX_ORG = {
  groups: [
    { id: "sf", name: "Lone Peak", sport: "Boys Basketball", color: "#7c1d2b", rosters: [
      { id: "sf-8", name: "8U Boys Basketball", division: "8U", players: 11 },
      { id: "sf-14", name: "14U Boys Basketball", division: "14U", players: 10 }] },
    { id: "af", name: "Corner Canyon", sport: "Boys Basketball", color: "#1e3a6e", rosters: [
      { id: "af-8", name: "8U Boys Basketball", division: "8U", players: 0 }] },
  ],
  loose: [{ id: "loose-coaches", name: "Coaches & Staff", players: 12 }],
  managers: {
    sf: { firstName: "Marcus", lastName: "Whitfield", name: "Marcus Whitfield", email: "marcus.w@jazzbantum.org", phone: "(480) 555-0132", address: "1420 E Highland Dr, Draper, UT 84020" },
    "sf-14": { firstName: "Rico", lastName: "DiBiase", name: "Rico DiBiase", email: "rico.d@jazzbantum.org", phone: "(480) 555-0166", address: "77 W Vine St, Murray, UT 84107" },
  },
  modes: { sf: "teams", af: "league" },
  bank: { "sf-8": [
    { id: "bz1", committed: false, captures: [
      FIX_CAP("c1", "Mason Rivera", "23", "Home Game Jersey", "team-required", "rivera.family@gmail.com"),
      FIX_CAP("c2", "Mason Rivera", "23", "Home Game Shorts", "team-required", "rivera.family@gmail.com")] },
    { id: "bz2", committed: false, captures: [
      FIX_CAP("c3", "Ava Chen", "4", "Home Game Jersey", "team-required", "chenfam@yahoo.com")] },
    { id: "bz3", committed: true, captures: [
      FIX_CAP("c4", "Jon Pruitt", "7", "Team Warm-Up Hoodie", "team-supplied", "jpruitt@velocityhvac.com")] },
  ] },
};
const FIX_LG_STORE = { ...FIX_STORES[1], storeType: "league", distributionModel: "coach", shipName: "Frank Smith" };
const FIX_PLAYERS = [
  { id: 1, first: "Jalen", last: "Hurts", number: "1", nameOnJersey: "Hurtski", email: "name@example.com", phone: "202-111-5555", associatedEmails: ["susanQuinones@gmail.com"], shippingAddress: "2001 Lincoln Ave, Philadelphia, PA 19145" },
  { id: 2, first: "Omar", last: "Calzoni", number: "17", nameOnJersey: "Calzoni", email: "fwright@outlook.com", phone: "679-604-5561", associatedEmails: [] },
];
const FIX_GI_STORE = {
  ...FIX_LG_STORE, id: "s2", storeOpenMode: "set-window", storeOpenStart: "2026-05-01", storeOpenEnd: "2026-06-30",
  shipStreet: "1 Main St", shipCity: "Austin", shipState: "TX", shipZip: "78701", phone: "801-555-0142",
  email: "frank@x.com", contactPref: "Email & Phone", allowDuplicateNumbers: false, status: "active", sport: "Basketball",
};
const OW_TODAY = new Date("2026-06-04");

// ── normalization ──
// autofocus: React SSR emits the attribute; the Vue conversions focus in
// mounted() instead — same behavior, different markup.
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
    if (name === "style") {
      const parsed = parseStyle(value);
      if (parsed) attrs.style = parsed; // empty style attr ≡ no style attr
      continue;
    }
    attrs[name] = value;
  }
  const children = (node.childNodes || []).map(norm).filter(Boolean);
  return { tag: node.tagName, attrs: Object.fromEntries(Object.entries(attrs).sort()), children };
}
function canon(html) {
  const clean = html
    .replace(/<!--[\s\S]*?-->/g, "")
    // React 19 SSR-only artifact: it emits <link rel="preload"> hints for
    // <img> elements; the in-browser prototype (and Vue) never render these.
    .replace(/<link rel="preload"[^>]*\/?>/g, "");
  return JSON.stringify(parseFragment(clean).childNodes.map(norm).filter(Boolean));
}

// ── render helpers ──
const renderReact = (comp, props, children) =>
  ReactDOMServer.renderToStaticMarkup(React.createElement(comp, props, ...(children || [])));
const renderVue = async (comp, props, children) =>
  renderToString(createSSRApp({ render: () => h(comp, props, children ? () => children : undefined) }));

// ── case battery ──
const CASES = [
  ["Icon default", "Icon", { d: "M4 12l5 5L20 6" }],
  ["Icon multi-path custom", "Icon", { d: ["M1 1", "M2 2"], size: 24, stroke: 2, fill: "red", style: { color: "#123456", marginTop: "4px" } }],
  ["IconUser", "IconUser", {}],
  ["IconUserSolid (fill/stroke overrides)", "IconUserSolid", { size: 20 }],
  ["IconChevron sized", "IconChevron", { size: 14, style: { color: "#6b6b72" } }],
  ["IconSettings", "IconSettings", {}],
  ["IconWallet", "IconWallet", {}],
  ["ProlookLogo", "ProlookLogo", {}],
  ["ProlookLogo sized", "ProlookLogo", { size: 40 }],
  ["TeamCrest shield", "TeamCrest", {}],
  ["TeamCrest ball", "TeamCrest", { kind: "ball", color: "#1d3a8a" }],
  ["BrandMark default", "BrandMark", {}],
  ["BrandMark height", "BrandMark", { height: 24 }],
  ["Button primary", "Button", {}, ["Save"]],
  ["Button secondary sm", "Button", { variant: "secondary", size: "sm" }, ["Cancel"]],
  ["Button ghost lg", "Button", { variant: "ghost", size: "lg" }, ["More"]],
  ["Button danger", "Button", { variant: "danger" }, ["Delete"]],
  ["Button disabled", "Button", { disabled: true }, ["Nope"]],
  ["TextField empty", "TextField", { label: "Store Title" }],
  ["TextField filled", "TextField", { label: "Store Title", value: "Carlsbad Padres" }],
  ["TextField error", "TextField", { label: "Email", value: "x", error: "Required" }],
  ["TextField placeholder floats", "TextField", { label: "Slug", placeholder: "my-store" }],
  ["TextField prefix/suffix", "TextField", { label: "Rate", value: "7.75", prefix: "$", suffix: "%" }],
  ["TextField readOnly", "TextField", { label: "ID", value: "TGA-40912", readOnly: true }],
  ["SelectField closed empty", "SelectField", { label: "Sport", options: ["Baseball", "Basketball"] }],
  ["SelectField closed selected", "SelectField", { label: "Sport", value: "Baseball", options: ["Baseball", "Basketball"] }],
  ["SelectField object options", "SelectField", { label: "Layout", value: "sidebar", options: [{ value: "sidebar", label: "Sidebar" }, { value: "stacked", label: "Stacked" }] }],
  ["PhoneField", "PhoneField", { value: "801 123 4567", onChange: noop }],
  ["PhoneField error", "PhoneField", { value: "", onChange: noop, error: "Required" }],
  ["Checkbox unchecked", "Checkbox", { checked: false, onChange: noop, label: "Save to address book" }],
  ["Checkbox checked", "Checkbox", { checked: true, onChange: noop, label: "Collect tax" }],
  ["Checkbox sized no label", "Checkbox", { checked: true, onChange: noop, size: 20 }],
  ["Modal closed", "Modal", { open: false, onClose: noop }, ["Body"]],
  ["Modal open", "Modal", { open: true, onClose: noop }, ["Body"]],
  ["Modal custom width", "Modal", { open: true, onClose: noop, width: 640 }, ["Body"]],
  ["Toast empty", "Toast", { message: null, onDone: noop }],
  ["Toast message", "Toast", { message: "Store archived", onDone: noop }],
  // ── phase 2: navigation shells, portal, empty state ──
  ["UtilityBar", "UtilityBar", {}],
  ["GlobalHeader default", "GlobalHeader", {}],
  ["GlobalHeader team-stores active", "GlobalHeader", { active: "team-stores", onNavigate: noop }],
  ["GlobalHeader discover active", "GlobalHeader", { active: "discover" }],
  ["TeamStoresHeader default", "TeamStoresHeader", { onChange: noop }],
  ["TeamStoresHeader stores active", "TeamStoresHeader", { active: "stores" }],
  ["TeamStoresHeader account active + name", "TeamStoresHeader", { active: "account", accountName: "Hingle McCringleberry" }],
  ["ProlookHome", "ProlookHome", {}],
  ["TeamStoresTabs default", "TeamStoresTabs", {}],
  ["TeamStoresTabs stores active + count", "TeamStoresTabs", { active: "stores", storeCount: 24 }],
  ["EmptyState", "EmptyState", { onCreate: noop }],
  ["Portal default (cinematic)", "TeamStoresPortal", { onEnter: noop }],
  ["Portal split + teamstores + red CTA", "TeamStoresPortal", { onEnter: noop, heroVariant: "split", headlineKey: "teamstores", ctaColor: "red", ctaLabel: "Go to Dashboard" }],
  ["Portal geared headline", "TeamStoresPortal", { onEnter: noop, headlineKey: "geared" }],
  // ── phase 3: access/gate flow + small modals ──
  ["FeatureGate standalone", "FeatureGate", { onApply: noop, onBypass: noop, onBack: noop }],
  ["FeatureGate embedded", "FeatureGate", { onApply: noop, onBypass: noop, onBack: noop, embedded: true }],
  ["AccessApplyForm", "AccessApplyForm", { onSubmit: noop, onCancel: noop }],
  ["AccessPending default", "AccessPending", { onApprove: noop, onBack: noop }],
  ["AccessPending with email", "AccessPending", { onApprove: noop, onBack: noop, email: "rep@gameone.com" }],
  ["StripeVerifying initial", "StripeVerifying", { onDone: noop }],
  ["SalesTaxModal closed", "SalesTaxModal", { open: false, onClose: noop, onConfirm: noop }],
  ["SalesTaxModal open", "SalesTaxModal", { open: true, onClose: noop, onConfirm: noop }],
  ["CancelConfirmModal open", "CancelConfirmModal", { open: true, onClose: noop, onConfirm: noop }],
  ["LoadingOverlay hidden", "LoadingOverlay", { visible: false }],
  ["LoadingOverlay visible", "LoadingOverlay", { visible: true }],
  // ── phase 4: leagues + store grids ──
  ["CreateLeagueModal closed", "CreateLeagueModal", { open: false, stores: FIX_STORES, onClose: noop, onCreate: noop }],
  ["CreateLeagueModal open (step 1)", "CreateLeagueModal", { open: true, stores: FIX_STORES, onClose: noop, onCreate: noop }],
  ["CreateGroupModal open", "CreateGroupModal", { open: true, league: FIX_LEAGUES[0], stores: FIX_STORES, onClose: noop, onCreate: noop }],
  ["LeaguePills empty", "LeaguePills", { leagues: [], onSelect: noop }],
  ["LeaguePills active league", "LeaguePills", { leagues: FIX_LEAGUES, activeLeagueId: "lg1", onSelect: noop }],
  ["LeagueCard", "LeagueCard", { league: FIX_LEAGUES[0], storeCount: 2, onOpen: noop }],
  ["LeagueSettings", "LeagueSettings", { league: FIX_LEAGUES[0], onBack: noop, onSave: noop, onDelete: noop, onToast: noop }],
  ["ToolbarMenu with sub-options", "ToolbarMenu", { options: ["All", { label: "Status", sub: ["Active", "On Hold"] }], value: "All", onSelect: noop, onClose: noop }],
  ["ListToolbar legacy", "ListToolbar", {}],
  ["ListToolbar with sort+filter", "ListToolbar", { searchValue: "ra", onSearch: noop, filter: { value: "Active", options: ["All", "Active"], onChange: noop }, sort: { value: "Name (A-Z)", options: ["Name (A-Z)"], onChange: noop } }],
  ["ListPageHeader count+revenue", "ListPageHeader", { title: "Leagues", storeCount: 2, revenue: 2480.75 }],
  ["ListPageHeader subtitle", "ListPageHeader", { title: "Stores", subtitle: "1 Team Stores • 2 League Stores" }],
  ["StoreList top-level", "StoreList", { stores: FIX_STORES, leagues: FIX_LEAGUES, onAdd: noop, onManage: noop, onArchive: noop }],
  ["StoreList league drill-down", "StoreList", { stores: FIX_STORES, leagues: FIX_LEAGUES, activeLeagueId: "lg1", onAdd: noop, onManage: noop, onArchive: noop, onBackToLeagues: noop, onOpenSettings: noop, onOpenGroup: noop, onAddGroup: noop }],
  ["StoreList group drill-down", "StoreList", { stores: FIX_STORES, leagues: FIX_LEAGUES, activeLeagueId: "lg1", activeGroupId: "g1", onAdd: noop, onManage: noop, onArchive: noop, onBackToLeagues: noop, onCloseGroup: noop, onOpenGroup: noop, onAddGroup: noop }],
  ["StoreList zero state", "StoreList", { stores: [], leagues: [], zeroState: true, onAdd: noop, onManage: noop }],
  ["LeaguesGrid empty", "LeaguesGrid", { leagues: [], stores: [], onAddLeague: noop }],
  ["LeaguesGrid with leagues", "LeaguesGrid", { leagues: FIX_LEAGUES, stores: FIX_STORES, onOpenLeague: noop, onAddLeague: noop }],
  // ── phase 5: overview dashboard ──
  ["OverviewDashboard live", "OverviewDashboard", {
    stores: [
      ...FIX_STORES.map((s) => ({ ...s, seeded: true })),
      { id: "s4", storeTitle: "Wasatch Elite Lacrosse", teamName: "Wasatch Elite Lacrosse", sport: "Lacrosse", ownership: "mine", revenue: 18240.5, live: true, seeded: true, storeType: "league", rosterProfile: "teams-only", teamColors: ["#1e3a6e"] },
      { id: "s5", storeTitle: "Bayshore Summer Classic", teamName: "Bayshore Summer Classic", sport: "Volleyball", ownership: "mine", revenue: 46870.25, live: true, seeded: true, storeType: "league", rosterProfile: "unstructured", teamColors: ["#0f766e"] },
    ],
    leagues: FIX_LEAGUES, onManageStore: noop, onGoStores: noop, onViewOrders: noop, onAdd: noop,
  }],
  ["OverviewDashboard no stores", "OverviewDashboard", { stores: [], leagues: [], onManageStore: noop, onGoStores: noop, onAdd: noop }],
  ["OverviewDashboard empty (ghost)", "OverviewDashboard", { stores: [], leagues: [], isEmpty: true, onAdd: noop, onGoStores: noop }],
  ["StoreTag sm", "StoreTag", { store: FIX_STORES[0] }],
  ["StoreTag lg", "StoreTag", { store: FIX_STORES[2], size: "lg" }],
  // ── phase 6: create-store wizard + template system + customizer ──
  ["CreateForm step 1", "CreateForm", { onCancel: noop, onSubmit: noop }],
  ["CreateForm templateMode + template banner", "CreateForm", { onCancel: noop, onSubmit: noop, templateMode: true, presetData: { _fromUserTemplate: true, _templateName: "Hoops Template", storeType: "single", distributionModel: "home", curatedProducts: [{ id: "b1", title: "SFN Lite Tee", subtitle: "Spirit Wear" }] } }],
  ["Step1Basics filled preset", "Step1Basics", { data: FIX_WIZ({ storeTitle: "Carlsbad Padres", storeSlug: "carlsbad-padres", connectedTeam: "carlsbad-padres", teamName: "Carlsbad Padres", collectTax: true, taxState: "California", taxRate: "7.25", sports: ["Baseball"], distributionFormat: "popup" }), set: noop, errors: {}, accent: "#e1251b" }],
  ["Step1Basics locker + errors", "Step1Basics", { data: FIX_WIZ({ distributionFormat: "locker", collectTax: false }), set: noop, errors: { storeTitle: "Store name is required", storeSlug: "Web address is required" }, accent: "#e1251b" }],
  ["Step3Products designs tab", "Step3Products", { data: FIX_WIZ({ curatedProducts: [{ id: "wd-sd1", srcId: "sd1", title: "HOYAS WHITE", teamSetting: "team-required", adult: "65.41" }] }), set: noop, accent: "#e1251b" }],
  ["Step4Compliance zip", "Step4Compliance", { data: FIX_WIZ({ taxMode: "zip" }), set: noop, errors: {}, accent: "#e1251b" }],
  ["Step4Compliance flat", "Step4Compliance", { data: FIX_WIZ({ taxMode: "flat", flatTaxRate: "7.75" }), set: noop, errors: {}, accent: "#e1251b" }],
  ["Step4Compliance exempt", "Step4Compliance", { data: FIX_WIZ({ taxMode: "exempt" }), set: noop, errors: {}, accent: "#e1251b" }],
  ["Step5Design", "Step5Design", { data: FIX_WIZ({ heroTheme: "gridiron", primaryColor: "#1d3a8a", announcement: "Welcome to the store" }), set: noop, accent: "#e1251b" }],
  ["Step6Review", "Step6Review", { data: FIX_WIZ({ storeSlug: "padres", connectedTeam: "carlsbad-padres", sports: ["Baseball"], distributionFormat: "popup", collectTax: true, taxState: "California", taxRate: "7.25", curatedProducts: [{ id: "p1", title: "Home Jersey", teamSetting: "team-required", teamProfit: 17.5, adult: "65.41", sport: "Baseball", style: "Jersey" }] }), accent: "#e1251b" }],
  ["WizardStepper mid-flow", "WizardStepper", { current: 1, maxReached: 2, onJump: noop }],
  ["Section with intro", "Section", { title: "Store Basics", intro: "The essentials." }],
  ["TemplateWorkspace sidebar", "TemplateWorkspace", { onCancel: noop, onContinue: noop }],
  ["TemplateWorkspace stacked", "TemplateWorkspace", { layout: "stacked", onCancel: noop, onContinue: noop, presetData: { teamName: "East Lake Lions", teamColors: ["#1d3a8a", "#f5b400", "#ffffff"] } }],
  ["TemplateRepository curated", "TemplateRepository", { onCancel: noop }],
  ["StoreTemplateInterstitial open", "StoreTemplateInterstitial", { open: true, onClose: noop, onTemplate: noop, onScratch: noop }],
  ["CreateTemplateModal open", "CreateTemplateModal", { open: true, store: { teamName: "Rams", storeTitle: "Rams", sport: "Football", storeType: "league", distributionModel: "coach", products: [{ title: "Custom Football Jersey — Home" }, { title: "Performance Hoodie" }, { title: "Squad Bag" }] }, onClose: noop, onSave: noop }],
  ["Customizer men default", "Customizer", { storeSport: "Basketball", onPick: noop, onClose: noop }],
  ["Customizer women (softball)", "Customizer", { storeSport: "Softball", onPick: noop, onClose: noop }],
  // ── phase 7: launch flow + settings edit modals ──
  ["LaunchStoreModal open", "LaunchStoreModal", { open: true, onClose: noop, onConfirm: noop }],
  ["LaunchSuccessModal open", "LaunchSuccessModal", { open: true, store: { storeSlug: "carlsbad-padres" }, onClose: noop, onViewStore: noop, onStayInEditor: noop }],
  ["LiveStoreControls active", "LiveStoreControls", { store: FIX_STORES[0], liveStores: FIX_STORES, onViewStore: noop, onSwitchStore: noop, onSetStatus: noop }],
  ["LiveStoreControls on hold", "LiveStoreControls", { store: FIX_STORES[2], liveStores: FIX_STORES, onViewStore: noop, onSwitchStore: noop, onSetStatus: noop }],
  ["EditStoreDetailsModal open", "EditStoreDetailsModal", { open: true, store: FIX_STORES[0], onClose: noop, onSave: noop }],
  ["EditShippingTaxModal open (team)", "EditShippingTaxModal", { open: true, store: { ...FIX_STORES[0], shipName: "Frank Smith" }, onClose: noop, onSave: noop }],
  ["EditShippingTaxModal open (league)", "EditShippingTaxModal", { open: true, store: { ...FIX_STORES[1] }, onClose: noop, onSave: noop }],
  ["EditDistributionModelModal open", "EditDistributionModelModal", { open: true, store: { distributionModel: "home" }, onClose: noop, onSave: noop }],
  // ── phase 8a: workspace chrome + dashboard reports/add-products ──
  ["TeamEmblem mono", "TeamEmblem", { store: FIX_STORES[0] }],
  ["TeamEmblem white bg", "TeamEmblem", { store: { teamColors: ["#ffffff"], teamName: "White Caps" }, size: 24 }],
  ["StatusDropdown active", "StatusDropdown", {}],
  ["StatusDropdown hold", "StatusDropdown", { status: "hold" }],
  ["StoreSwitcher closed", "StoreSwitcher", { store: FIX_STORES[0], stores: FIX_STORES, onSwitchStore: noop }],
  ["StoreWorkspaceBar", "StoreWorkspaceBar", { store: FIX_STORES[0], onBack: noop }],
  ["StoreWorkspaceBar readOnly", "StoreWorkspaceBar", { store: FIX_STORES[0], onBack: noop, readOnly: true }],
  ["StoreSideNav roster league", "StoreSideNav", { tab: "roster", onChange: noop, store: FIX_STORES[1], badges: { orders: true } }],
  ["StoreSideNav general single", "StoreSideNav", { tab: "general", onChange: noop, store: FIX_STORES[0] }],
  ["PayoutsTab", "PayoutsTab", { store: FIX_STORES[0], onViewAllOrders: noop, onViewPendingOrders: noop }],
  ["PayoutsTab fundraising off", "PayoutsTab", { store: { ...FIX_STORES[0], fundraisingEnabled: false }, onViewAllOrders: noop, onViewPendingOrders: noop }],
  ["OrdersTab legacy", "OrdersTab", {}],
  ["EmptyTabState doc", "EmptyTabState", { iconKind: "doc", title: "Nothing here", body: "Body copy." }],
  ["SelectApplicationSizeModal open", "SelectApplicationSizeModal", { open: true, onClose: noop, onSpecify: noop, onAsShown: noop }],
  ["ChooseCustomizerModal open", "ChooseCustomizerModal", { open: true, onClose: noop, onSelect: noop }],
  ["AddProductsPage designs", "AddProductsPage", { store: { ...FIX_STORES[0], products: [{ id: "p1" }] }, onCancel: noop, onCommit: noop, customizer: { id: "prolook", name: "PROLOOK", logoBlack: "assets/prolook-mark-black.png" }, onChangeCustomizer: noop }],
  // ── phase 8b: manager strip cluster ──
  ["MgrSrcBadge team", "MgrSrcBadge", { src: "team" }],
  ["MgrSrcBadge unassigned", "MgrSrcBadge", { src: "unassigned" }],
  ["ManagerFieldsGrid empty", "ManagerFieldsGrid", { value: {}, onChange: noop, errors: {} }],
  ["ManagerFieldsGrid filled + error", "ManagerFieldsGrid", { value: { firstName: "Rico", lastName: "DiBiase", email: "bad", phone: "(480) 555-0166", address: "77 W Vine St" }, onChange: noop, errors: { email: "Enter a valid email address." } }],
  ["RosterManagerStrip assigned", "RosterManagerStrip", { main: "Orders shipping to group manager", accent: "Marcus Whitfield", accentColor: "#1f7a44", note: "Applies to all 2 teams in this group.", onManage: noop }],
  ["RosterManagerStrip unassigned default-main", "RosterManagerStrip", { accent: "0 of 3 assigned", accentColor: "#c2410c", note: "Every roster needs its own team manager." }],
  ["RosterManagerStripEditable closed", "RosterManagerStripEditable", { org: FIX_ORG, setOrg: noop, rosterId: "sf-14", eff: { src: "team", name: "Rico DiBiase" }, onToast: noop }],
  ["AssignManagersModal group gate", "AssignManagersModal", { gate: { kind: "group", group: { id: "af", name: "Corner Canyon" } }, org: { managers: {} }, store: FIX_LG_STORE, onClose: noop, onComplete: noop }],
  // ── phase 8b: bank zone ──
  ["BankZonePlaceholder", "BankZonePlaceholder", { teamName: "8U Boys Basketball" }],
  ["BankConflictModal", "BankConflictModal", { cluster: FIX_ORG.bank["sf-8"][1], conflictLabel: "by a player already on the roster", isTaken: () => true, onClose: noop, onCommit: noop }],
  ["BankZone with clusters + conflict", "BankZone", { teamId: "sf-8", teamName: "8U Boys Basketball", org: FIX_ORG, setOrg: noop, rosterNumbers: ["4"], onCommit: noop }],
  ["BankZone commit disabled", "BankZone", { teamId: "__store", teamName: "this store — store-wide, no team on file", org: FIX_ORG, setOrg: noop, rosterNumbers: [], commitDisabledReason: "Add a team on the canvas first — captures commit onto a team roster" }],
  // ── phase 8b: My Teams canvas ──
  ["CanvasHandle bottom", "CanvasHandle", { side: "bottom", active: false, title: "Drag to a team to connect it", onPointerDown: noop }],
  ["CanvasHandle left active", "CanvasHandle", { side: "left", active: true, title: "Drag to a division to connect", onPointerDown: noop }],
  ["CanvasParentNode", "CanvasParentNode", { g: FIX_ORG.groups[0], sel: null, drag: null, nodeRefs: { current: {} }, onSelect: noop, onAddTeam: noop, onHandleDown: noop }],
  ["CanvasTeamNode railed + bank badge", "CanvasTeamNode", { t: FIX_ORG.groups[0].rosters[0], parent: FIX_ORG.groups[0], rail: true, sel: null, drag: null, nodeRefs: { current: {} }, bankCount: 2, onSelect: noop, onHandleDown: noop }],
  ["CanvasAddTeamTile", "CanvasAddTeamTile", { onAdd: noop, rail: true }],
  ["CanvasSwatches", "CanvasSwatches", { value: "#7c1d2b", onPick: noop }],
  ["CanvasSwatches inherit", "CanvasSwatches", { value: null, onPick: noop, allowInherit: true, inheritOn: true, onInherit: noop }],
  ["CanvasCopyCode", "CanvasCopyCode", { code: "RT47A" }],
  ["CanvasConfirmModal reparent", "CanvasConfirmModal", { confirm: { type: "reparent", teamName: "8U Boys Basketball", fromName: "Lone Peak", toName: "Corner Canyon" }, onClose: noop, onConfirm: noop }],
  ["CanvasConfirmModal blocked parent", "CanvasConfirmModal", { confirm: { type: "blocked-parent", name: "Lone Peak", count: 2 }, onClose: noop, onConfirm: noop }],
  ["TeamCanvasView", "TeamCanvasView", { groups: FIX_ORG.groups, loose: FIX_ORG.loose, org: FIX_ORG, setOrg: noop, store: FIX_LG_STORE, managerGated: true, onManageManagers: noop, stats: { totalGroups: 2, totalRosters: 4, totalPlayers: 33 }, onOpenRoster: noop, setToast: noop }],
  // ── phase 8b: roster home / detail / rows / modals ──
  ["RosterCrumbs", "RosterCrumbs", { items: [{ label: "My Teams", onClick: noop }, { label: "Lone Peak", onClick: noop }, { label: "8U Boys Basketball" }] }],
  ["TeamManagerLabel assigned", "TeamManagerLabel", { mgr: { src: "team", name: "Rico DiBiase" }, onAssign: noop }],
  ["TeamManagerLabel assign link", "TeamManagerLabel", { mgr: { src: "league", name: "Frank Smith" }, onAssign: noop }],
  ["RosterGroupCard", "RosterGroupCard", { group: FIX_ORG.groups[0], onOpen: noop, onEdit: noop, onDelete: noop }],
  ["LooseRosterRow with mgr", "LooseRosterRow", { roster: FIX_ORG.loose[0], first: true, mgr: { src: "league", name: "Frank Smith" }, onAssign: noop, onOpen: noop, onEdit: noop, onDelete: noop }],
  ["GroupRosterRow", "GroupRosterRow", { roster: FIX_ORG.groups[0].rosters[1], group: FIX_ORG.groups[0], first: false, onOpen: noop, onDelete: noop, mgr: { src: "team", name: "Rico DiBiase" }, onAssign: noop }],
  ["RosterHome", "RosterHome", { groups: FIX_ORG.groups, loose: FIX_ORG.loose, stats: { totalGroups: 2, totalRosters: 4, totalPlayers: 33 }, singleMode: false, org: FIX_ORG, store: FIX_LG_STORE, managerGated: true, onManageManagers: noop, onOpenGroup: noop, onOpenRoster: noop, onNewGroup: noop, onNewRoster: noop, onEditRoster: noop, onDeleteRoster: noop, onEditGroup: noop, onDeleteGroup: noop }],
  ["RosterHome empty", "RosterHome", { groups: [], loose: [], stats: { totalGroups: 0, totalRosters: 0, totalPlayers: 0 }, singleMode: false, org: FIX_ORG, store: FIX_LG_STORE, managerGated: false, onOpenGroup: noop, onOpenRoster: noop, onNewGroup: noop, onNewRoster: noop, onEditRoster: noop, onDeleteRoster: noop }],
  ["RosterGroupDetail teams mode", "RosterGroupDetail", { group: FIX_ORG.groups[0], onHome: noop, onOpenRoster: noop, onAddRoster: noop, onEdit: noop, onDeleteRoster: noop, org: FIX_ORG, store: FIX_LG_STORE, managerGated: true, onManageManagers: noop }],
  ["RosterGroupDetail ungated", "RosterGroupDetail", { group: FIX_ORG.groups[1], onHome: noop, onOpenRoster: noop, onAddRoster: noop, onEdit: noop, org: FIX_ORG, store: FIX_LG_STORE, managerGated: false }],
  ["RosterRowMenu", "RosterRowMenu", { onEdit: noop, onDelete: noop, onClose: noop }],
  ["RosterGroupRowMenu full", "RosterGroupRowMenu", { onEdit: noop, onDelete: noop, onClose: noop }],
  ["RosterGroupRowMenu delete-only", "RosterGroupRowMenu", { onDelete: noop, onClose: noop, deleteLabel: "Delete Roster" }],
  ["RosterConfirmDeleteModal group", "RosterConfirmDeleteModal", { confirm: { kind: "group", name: "Lone Peak", rosterCount: 2 }, onClose: noop, onConfirm: noop }],
  ["RModalInput", "RModalInput", { value: "Spanish Fork", onChange: noop, placeholder: "e.g. Spanish Fork" }],
  ["RModalSelect", "RModalSelect", { value: "", onChange: noop, placeholder: "No group — standalone roster", options: FIX_ORG.groups.map((g) => ({ value: g.id, label: g.name })) }],
  ["RModalFooter disabled", "RModalFooter", { onCancel: noop, onConfirm: noop, confirmLabel: "Create Group", disabled: true }],
  ["RosterGroupModal create", "RosterGroupModal", { open: true, mode: "create", initial: null, org: FIX_ORG, store: FIX_LG_STORE, managerGated: true, onClose: noop, onSave: noop }],
  ["RosterGroupModal edit", "RosterGroupModal", { open: true, mode: "edit", initial: FIX_ORG.groups[0], org: FIX_ORG, store: FIX_LG_STORE, managerGated: true, onClose: noop, onSave: noop, onDelete: noop }],
  ["NewRosterModal with groups", "NewRosterModal", { open: true, mode: "create", initial: null, groups: FIX_ORG.groups, onClose: noop, onSave: noop }],
  ["AddRosterModal", "AddRosterModal", { open: true, group: FIX_ORG.groups[0], onClose: noop, onAdd: noop }],
  // ── phase 8b: player table + drawers ──
  ["RosterInput invalid", "RosterInput", { value: "x", onChange: noop, placeholder: "Email", type: "email", invalid: true }],
  ["RosterCheckbox indeterminate", "RosterCheckbox", { checked: true, indeterminate: true, onChange: noop }],
  ["RowMenu", "RowMenu", { onEdit: noop, onShare: noop, onDelete: noop, onClose: noop }],
  ["PlayerEditRow coach", "PlayerEditRow", { existing: FIX_PLAYERS, onCancel: noop, onSave: noop }],
  ["PlayerEditRow home-delivery", "PlayerEditRow", { existing: FIX_PLAYERS, cols: "44px 1.3fr .66fr 1fr 1.25fr 1fr 1.5fr 1.1fr 56px", homeDelivery: true, onCancel: noop, onSave: noop }],
  ["PlayerDrawer closed", "PlayerDrawer", { player: null, existing: [], homeDelivery: false, onClose: noop, onSave: noop, onShare: noop }],
  ["PlayerDrawer open", "PlayerDrawer", { player: FIX_PLAYERS[0], existing: FIX_PLAYERS, homeDelivery: true, onClose: noop, onSave: noop, onShare: noop }],
  ["TeamGearDrawer", "TeamGearDrawer", { player: { first: "Jalen", last: "Hurts", number: "1" }, store: {}, onClose: noop, onSendReminder: noop }],
  ["ConfirmDeleteModal multi", "ConfirmDeleteModal", { open: true, count: 3, onClose: noop, onConfirm: noop }],
  ["RosterDangerConfirmModal", "RosterDangerConfirmModal", { open: true, title: "Clear this roster?", body: "All 9 players will be removed.", confirmLabel: "Clear Roster", onClose: noop, onConfirm: noop }],
  ["ShareTeamStoreModal open", "ShareTeamStoreModal", { open: true, count: 2, emails: ["a@x.com"], onClose: noop, onSend: noop }],
  ["ShareRosterTemplateModal open", "ShareRosterTemplateModal", { open: true, store: FIX_LG_STORE, onClose: noop, onSend: noop }],
  ["UploadRosterModal idle", "UploadRosterModal", { open: true, onClose: noop, onImport: noop, store: FIX_LG_STORE }],
  ["RosterPlayerTable seeded coach", "RosterPlayerTable", { store: FIX_LG_STORE, onNumbers: noop, rosterName: "8U Boys Basketball" }],
  ["RosterPlayerTable home + delete", "RosterPlayerTable", { store: { ...FIX_STORES[0], distributionModel: "home" }, onNumbers: noop, rosterName: "Valley Hoyas", onDeleteRoster: noop }],
  ["RosterPlayerTable empty", "RosterPlayerTable", { startEmpty: true, store: FIX_LG_STORE, onNumbers: noop, rosterName: "8U Boys Basketball" }],
  ["RosterTab league (canvas home)", "RosterTab", { store: FIX_LG_STORE, org: FIX_ORG, setOrg: noop, managerGated: true, onManageManagers: noop }],
  ["RosterTab single-team", "RosterTab", { store: { ...FIX_STORES[0], storeType: "single" }, org: { groups: [], loose: [{ id: "single-roster", name: "Valley Hoyas", players: 9 }], managers: {}, modes: {}, bank: { "single-roster": [FIX_ORG.bank["sf-8"][0]] } }, setOrg: noop, managerGated: false }],
  // ── phase 8b: manager mapping + OW scheduler + GeneralInfo ──
  ["TeamManagerMapping", "TeamManagerMapping", { store: FIX_LG_STORE, org: FIX_ORG, setOrg: noop, focus: null }],
  ["OWSegmented", "OWSegmented", { value: "store", options: [{ value: "store", label: "Store-wide Window", desc: "One range." }, { value: "team", label: "Per Team Code Windows", desc: "Independent." }], onChange: noop }],
  ["OWSegmented dense", "OWSegmented", { value: "team", options: [{ value: "store", label: "Store" }, { value: "team", label: "Team" }], onChange: noop, dense: true }],
  ["OWDateTimeInput invalid", "OWDateTimeInput", { value: "2026-06-01T09:00", onChange: noop, invalid: true }],
  ["OWReadCell set", "OWReadCell", { value: "2026-06-01T09:00", placeholder: "Not set" }],
  ["OWReadCell unset", "OWReadCell", { value: "", placeholder: "Not set" }],
  ["OWTzSelect", "OWTzSelect", { value: "America/Denver", onChange: noop }],
  ["OWTzSelect compact", "OWTzSelect", { value: "America/Chicago", onChange: noop, compact: true }],
  ["OWPill unset", "OWPill", { st: { key: "unset", label: "Not set", bg: "#fff", color: "#b81d14", ring: "#f3c9c5", dashed: true, sort: 0 } }],
  ["OWGroupHeader", "OWGroupHeader", { label: "Active windows", count: 3, tone: "#1f9d55" }],
  ["OWBulkModal open", "OWBulkModal", { open: true, count: 3, onClose: noop, onApply: noop, storeStart: "2026-05-01", storeEnd: "2026-06-30" }],
  ["OrderWindowScheduler store-wide", "OrderWindowScheduler", { store: { ...FIX_GI_STORE }, org: FIX_ORG, today: OW_TODAY, storeClosed: false, hasWindow: true, onToast: noop }],
  ["OrderWindowScheduler per-team", "OrderWindowScheduler", { store: { ...FIX_GI_STORE, orderWindowMode: "team" }, org: FIX_ORG, today: OW_TODAY, storeClosed: false, hasWindow: true, onToast: noop }],
  ["OrderWindowScheduler no window", "OrderWindowScheduler", { store: FIX_GI_STORE, org: FIX_ORG, today: OW_TODAY, storeClosed: false, hasWindow: false, onToast: noop }],
  ["SettingsToggle on", "SettingsToggle", { value: true, onChange: noop }],
  ["SettingsToggle disabled", "SettingsToggle", { value: false, onChange: noop, disabled: true }],
  ["DetailCard with desc", "DetailCard", { title: "Store status", desc: "Open or close the storefront.", onEdit: noop }, ["Body"]],
  ["DetailRow", "DetailRow", { label: "Store Name", value: "Gators" }],
  ["DetailField empty", "DetailField", { label: "Email" }],
  ["NumberSelectionCard manager", "NumberSelectionCard", { store: FIX_GI_STORE, onUpdateStore: noop, onToast: noop }],
  ["NumberSelectionCard player", "NumberSelectionCard", { store: { ...FIX_GI_STORE, numberSelection: "player" }, onUpdateStore: noop, onToast: noop }],
  ["RepeatingCloseBlock off", "RepeatingCloseBlock", { store: FIX_GI_STORE, onUpdateStore: noop, onToast: noop }],
  ["RepeatingCloseBlock on monthly", "RepeatingCloseBlock", { store: { ...FIX_GI_STORE, repeatClose: true, repeatCadence: "monthly" }, onUpdateStore: noop, onToast: noop }],
  ["TMAccessSection", "TMAccessSection", { store: FIX_GI_STORE }],
  ["GeneralInfo store section", "GeneralInfo", { store: FIX_GI_STORE, onUpdateStore: noop, org: FIX_ORG, setOrg: noop, managerFocus: null, section: "store", onCreateTemplate: noop }],
  ["GeneralInfo schedule section", "GeneralInfo", { store: FIX_GI_STORE, onUpdateStore: noop, org: FIX_ORG, setOrg: noop, managerFocus: null, section: "schedule", onCreateTemplate: noop }],
  ["GeneralInfo team section", "GeneralInfo", { store: FIX_GI_STORE, onUpdateStore: noop, org: FIX_ORG, setOrg: noop, managerFocus: null, section: "team", onCreateTemplate: noop }],
  ["GeneralInfo distribution section", "GeneralInfo", { store: FIX_GI_STORE, onUpdateStore: noop, org: FIX_ORG, setOrg: noop, managerFocus: null, section: "distribution", onCreateTemplate: noop }],
  ["GeneralInfo all", "GeneralInfo", { store: FIX_GI_STORE, onUpdateStore: noop, org: FIX_ORG, setOrg: noop, managerFocus: null, onCreateTemplate: noop }],
];

let fail = 0;
for (const [name, comp, props, children] of CASES) {
  const reactHtml = renderReact(R[comp], props, children);
  const vueHtml = await renderVue(V[comp], { ...props }, children);
  const ok = canon(reactHtml) === canon(vueHtml);
  if (!ok) {
    fail++;
    console.log(`FAIL  ${name}`);
    console.log(`  react: ${reactHtml}`);
    console.log(`  vue:   ${vueHtml.replace(/<!--[\s\S]*?-->/g, "")}`);
  } else {
    console.log(`PASS  ${name}`);
  }
}
console.log(fail ? `\n${fail} case(s) FAILED` : "\nAll parity cases passed");
process.exit(fail ? 1 : 0);
