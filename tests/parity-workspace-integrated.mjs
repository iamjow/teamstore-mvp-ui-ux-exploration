// React-vs-Vue parity harness for the THIRD-PARTY INTEGRATION fork —
// extracts from workspace-app-integrated.jsx and renders the Vue conversions
// with the integration flag ON (set before any component module loads, so
// module-scope seeds like window.__vaultItems run in integrated mode).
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
const src = fs.readFileSync("_reference/workspace-app-integrated.jsx", "utf8");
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
// phase 9 replaced the piecemeal asset-20/21 leaf slices (cfg cluster,
// PRODUCT_PHOTOS, BundleToggle) with the full asset 20+21 range below.
const a22 = src.indexOf("/* ===== ASSET 22 ");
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
// phase-10 widened the phase-8b/9 slices: full asset 22 replaces the
// STATUS_STYLES + SubNavChips leaf slices; the PTE slice now runs through
// CatalogPolicySection (up to the `window.App = App` tail, which references
// the not-yet-converted App); the settings slice starts at the SETTINGS
// EXPANSION marker so SectionSideNav/StoreSettingsNav are included; the
// asset-19 tail slice now covers AddProductChoices/AddProductModal.
// phase-11: assets 24 (My Carts) + 25 (Saved Designs)
const a27 = src.indexOf("/* ===== ASSET 27 ");
// phase-12: asset 27 (checklist) + 28a (profile/SSO region up to App, and the
// settings-expansion tail through WorkspaceSettings/TeamManagerPortal)
const a28 = src.indexOf("/* ===== ASSET 28 ");
const appStart = src.indexOf("function App() {");
const setStart = src.indexOf("/* ===== SETTINGS EXPANSION");
const setEnd = src.length;
const pteStart = src.indexOf("// Zinc-ramp literals match the PROLOOK DS tokens");
const pteEnd = src.indexOf("window.App = App;");
if ([a1, a16, a17, a19, a20, a22, a23, a24, a27, a28, appStart, seedStart, seedEndAnchor, ibStart, ibEnd, d19End, fabStart, fabEnd, setStart, pteStart, pteEnd].includes(-1)) throw new Error("asset markers not found");
// assets 1–15 (foundations → wizard) + 16 (small modals) + 23 (customizer
// steps) + the leaf dependency slices from assets 18/19/20/21; the
// unconverted middle assets are skipped
const reactSrc = src.slice(seedStart, seedEnd) + "\n" + src.slice(ibStart, ibEnd) + "\n"
  + src.slice(a1, a16) + "\n" + src.slice(a16, a17) + "\n" + src.slice(a17, a19) + "\n" + src.slice(a23, a24)
  + "\n" + src.slice(d19Start, d19End) + "\n" + src.slice(fabStart, fabEnd)
  // phase-8b: the full roster system, OW scheduler, GeneralInfo + leaves
  + "\n" + src.slice(seedEnd, ibStart) + "\n" + src.slice(ibEnd, fabStart) + "\n" + src.slice(fabEnd, a20)
  + "\n" + src.slice(setStart, setEnd)
  // phase-9/10: full assets 20+21+22, the asset-19 tail (ProductsTab +
  // AddProductChoices/AddProductModal), and the PTE region
  + "\n" + src.slice(a20, a22) + "\n" + src.slice(a22, a23) + "\n" + src.slice(d19End, seedStart)
  + "\n" + src.slice(pteStart, pteEnd)
  // phase-11: assets 24 + 25
  + "\n" + src.slice(a24, a27)
  // phase-12: asset 27 + the 28a profile/SSO region (stops before App)
  + "\n" + src.slice(a27, a28) + "\n" + src.slice(a28, appStart)
  // phase-13: the App root state machine + prefill/seed-store/league makers
  + "\n" + src.slice(appStart, pteStart)
  // expose phase-13 internals (the `window.App = App` line sits past the slice)
  + "\nObject.assign(window, { App, WORKSPACE_CONFIG, makePrefill, makeSeedStores, makeSeededStores, makeArchivedStores, makeSampleLeagues, loadUserTemplates, saveUserTemplates });"
  // expose integrated-fork internals
  + "\nObject.assign(window, { AddChannelsView, MarucciCatalogView, PlatformVaultBody, PlatformVaultPage, PlatformVaultOverlay, VaultRowMenu, VaultModalShell, WizardStepper });"
  // expose phase-8a internals that the original never window-exported
  + "\nObject.assign(window, { PayoutsTab, SelectApplicationSizeModal, OrdersTab, AddProductsPage, ChooseCustomizerModal, EmptyTabState, StatusDropdown, StoreSwitcher });"
  // expose phase-9 internals (the PTE window-export line sits past the slice)
  + "\nObject.assign(window, { ProductsTab, ProductStatusBadge, TeamsCell, ProductCard, KebabMenu, EditProductDrawer, DraftDocIcon, GlobeIcon, SubNavChips, CountBadge, BundleStackIcon, ProductMiniThumb, SettingPill, PickerCard, SelectedChip, BundlePriceSettings, BundleOptions, BundlePricingInsights, BundleLockChip, BulkInfoDot, BulkProfitField, ProductsListV2, BatchDecorateView, ProductImagesView, ProductImageEditor, PteThumb, ProductDeleteModal, SelectProductsModal, CreateBundleSection, BundleEditBody, BulkPricingModal, UnpublishWarningModal, SuccessBanner, ConfigureProduct, ProductsList });"
  // expose phase-10 internals (asset 22 + 13b leaves + Dashboard deps)
  + "\nObject.assign(window, { StatusBadge, DueDateCell, JerseyMini, ShortsMini, BackpackMini, OrderThumb, ProductThumbPair, ProductCell, SegmentedControl, OrderSubTabs, OrdersSearchBar, ControlDropdown, DateRangeControl, ColumnOrganizer, AllOrdersToolbar, AllOrdersRichTable, AllOrdersBulkBar, AllOrdersPager, AllOrdersExperience, OrdersTable, OrdersRow, makeAllOrdersColumns, ReorderBadge, OrderTypeBadge, BlueLink, AllOrdersList, MinQuantityRing, PendingOrdersList, SummaryLine, DrawerHeader, DrawerCrumbs, OrderSummaryCell, DrawerOrderView, OrderViewItemStatus, OrderViewItemRow, DrawerBody, BigJersey, MetaRow, ProgressStepper, DeliveryBlock, RepBlock, PricingBlock, DrawerActions, OrdersEmpty, OrdersOverviewToolbar, CrossStorePending, buildCrossStoreOrders, AddProductChoices, AddProductModal, SectionSideNav, StoreSettingsNav });"
  // expose phase-11 internals
  + "\nObject.assign(window, { AddCartToStoreModal, TeamStoreSelect, TeamBadge, CartRow, JerseyFront, JerseyBack, ShortsFront, ShortsBack, AddDesignToStoreModal, InlineDropdown, DesignRow, DesignField, DesignActionButton });"
  // expose phase-12 internals
  + "\nObject.assign(window, { StepCircle, StepRow, ChecklistLauncher, ChecklistCard, resolveAccent, ProfileReadField, AccountProfile, WelcomeSSOModal, EmailsSection, CategoriesSection });"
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
const integration = await server.ssrLoadModule("/src/components/workspace/integration.js");
integration.setIntegratedMode(true);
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
  // ── phase 9: products flow + bundles + PTE views ──
  ["SubNavChips", "/src/components/workspace/SubNavChips.vue"],
  ["CountBadge", "/src/components/workspace/CountBadge.vue"],
  ["ProductStatusBadge", "/src/components/workspace/products/ProductStatusBadge.vue"],
  ["ConfigureProduct", "/src/components/workspace/products/ConfigureProduct.vue"],
  ["ProductsList", "/src/components/workspace/products/ProductsList.vue"],
  ["TeamsCell", "/src/components/workspace/products/TeamsCell.vue"],
  ["ProductCard", "/src/components/workspace/products/ProductCard.vue"],
  ["KebabMenu", "/src/components/workspace/products/KebabMenu.vue"],
  ["EditProductDrawer", "/src/components/workspace/products/EditProductDrawer.vue"],
  ["DraftDocIcon", "/src/components/workspace/products/DraftDocIcon.vue"],
  ["GlobeIcon", "/src/components/workspace/products/GlobeIcon.vue"],
  ["SuccessBanner", "/src/components/workspace/products/SuccessBanner.vue"],
  ["UnpublishWarningModal", "/src/components/workspace/products/UnpublishWarningModal.vue"],
  ["BundleStackIcon", "/src/components/workspace/products/BundleStackIcon.vue"],
  ["ProductMiniThumb", "/src/components/workspace/products/ProductMiniThumb.vue"],
  ["SettingPill", "/src/components/workspace/products/SettingPill.vue"],
  ["PickerCard", "/src/components/workspace/products/PickerCard.vue"],
  ["SelectedChip", "/src/components/workspace/products/SelectedChip.vue"],
  ["BundleLockChip", "/src/components/workspace/products/BundleLockChip.vue"],
  ["BundlePriceSettings", "/src/components/workspace/products/BundlePriceSettings.vue"],
  ["BundleOptions", "/src/components/workspace/products/BundleOptions.vue"],
  ["BundlePricingInsights", "/src/components/workspace/products/BundlePricingInsights.vue"],
  ["CreateBundleSection", "/src/components/workspace/products/CreateBundleSection.vue"],
  ["SelectProductsModal", "/src/components/workspace/products/SelectProductsModal.vue"],
  ["BundleThumbCollage", "/src/components/workspace/products/BundleThumbCollage.vue"],
  ["BundleEditBody", "/src/components/workspace/products/BundleEditBody.vue"],
  ["BulkInfoDot", "/src/components/workspace/products/BulkInfoDot.vue"],
  ["BulkProfitField", "/src/components/workspace/products/BulkProfitField.vue"],
  ["BulkPricingModal", "/src/components/workspace/products/BulkPricingModal.vue"],
  ["PteThumb", "/src/components/workspace/products/PteThumb.vue"],
  ["ProductDeleteModal", "/src/components/workspace/products/ProductDeleteModal.vue"],
  ["ProductsListV2", "/src/components/workspace/products/ProductsListV2.vue"],
  ["BatchDecorateView", "/src/components/workspace/products/BatchDecorateView.vue"],
  ["ProductImagesView", "/src/components/workspace/products/ProductImagesView.vue"],
  ["ProductImageEditor", "/src/components/workspace/products/ProductImageEditor.vue"],
  ["ProductsTab", "/src/components/workspace/products/ProductsTab.vue"],
  // ── phase 10: orders tab + cross-store + dashboard shell ──
  ["StatusBadge", "/src/components/workspace/orders/StatusBadge.vue"],
  ["DueDateCell", "/src/components/workspace/orders/DueDateCell.vue"],
  ["JerseyMini", "/src/components/workspace/orders/JerseyMini.vue"],
  ["ShortsMini", "/src/components/workspace/orders/ShortsMini.vue"],
  ["BackpackMini", "/src/components/workspace/orders/BackpackMini.vue"],
  ["OrderThumb", "/src/components/workspace/orders/OrderThumb.vue"],
  ["ProductThumbPair", "/src/components/workspace/orders/ProductThumbPair.vue"],
  ["ProductCell", "/src/components/workspace/orders/ProductCell.vue"],
  ["SegmentedControl", "/src/components/workspace/orders/SegmentedControl.vue"],
  ["OrderSubTabs", "/src/components/workspace/orders/OrderSubTabs.vue"],
  ["OrdersSearchBar", "/src/components/workspace/orders/OrdersSearchBar.vue"],
  ["ControlDropdown", "/src/components/workspace/orders/ControlDropdown.vue"],
  ["DateRangeControl", "/src/components/workspace/orders/DateRangeControl.vue"],
  ["ColumnOrganizer", "/src/components/workspace/orders/ColumnOrganizer.vue"],
  ["AllOrdersToolbar", "/src/components/workspace/orders/AllOrdersToolbar.vue"],
  ["AllOrdersRichTable", "/src/components/workspace/orders/AllOrdersRichTable.vue"],
  ["AllOrdersBulkBar", "/src/components/workspace/orders/AllOrdersBulkBar.vue"],
  ["AllOrdersPager", "/src/components/workspace/orders/AllOrdersPager.vue"],
  ["AllOrdersExperience", "/src/components/workspace/orders/AllOrdersExperience.vue"],
  ["OrdersTable", "/src/components/workspace/orders/OrdersTable.vue"],
  ["OrdersRow", "/src/components/workspace/orders/OrdersRow.vue"],
  ["ReorderBadge", "/src/components/workspace/orders/ReorderBadge.vue"],
  ["OrderTypeBadge", "/src/components/workspace/orders/OrderTypeBadge.vue"],
  ["BlueLink", "/src/components/workspace/orders/BlueLink.vue"],
  ["AllOrdersList", "/src/components/workspace/orders/AllOrdersList.vue"],
  ["MinQuantityRing", "/src/components/workspace/orders/MinQuantityRing.vue"],
  ["PendingOrdersList", "/src/components/workspace/orders/PendingOrdersList.vue"],
  ["SummaryLine", "/src/components/workspace/orders/SummaryLine.vue"],
  ["SubmitOrderModal", "/src/components/workspace/orders/SubmitOrderModal.vue"],
  ["DrawerHeader", "/src/components/workspace/orders/DrawerHeader.vue"],
  ["DrawerCrumbs", "/src/components/workspace/orders/DrawerCrumbs.vue"],
  ["OrderSummaryCell", "/src/components/workspace/orders/OrderSummaryCell.vue"],
  ["DrawerOrderView", "/src/components/workspace/orders/DrawerOrderView.vue"],
  ["OrderViewItemStatus", "/src/components/workspace/orders/OrderViewItemStatus.vue"],
  ["OrderViewItemRow", "/src/components/workspace/orders/OrderViewItemRow.vue"],
  ["DrawerBody", "/src/components/workspace/orders/DrawerBody.vue"],
  ["BigJersey", "/src/components/workspace/orders/BigJersey.vue"],
  ["MetaRow", "/src/components/workspace/orders/MetaRow.vue"],
  ["ProgressStepper", "/src/components/workspace/orders/ProgressStepper.vue"],
  ["DeliveryBlock", "/src/components/workspace/orders/DeliveryBlock.vue"],
  ["RepBlock", "/src/components/workspace/orders/RepBlock.vue"],
  ["PricingBlock", "/src/components/workspace/orders/PricingBlock.vue"],
  ["DrawerActions", "/src/components/workspace/orders/DrawerActions.vue"],
  ["OrdersEmpty", "/src/components/workspace/orders/OrdersEmpty.vue"],
  ["OrderDetailDrawer", "/src/components/workspace/orders/OrderDetailDrawer.vue"],
  ["OrdersTabV2", "/src/components/workspace/orders/OrdersTabV2.vue"],
  ["OrdersOverviewToolbar", "/src/components/workspace/orders/OrdersOverviewToolbar.vue"],
  ["CrossStorePending", "/src/components/workspace/orders/CrossStorePending.vue"],
  ["OrdersOverview", "/src/pages/workspace/OrdersOverview.vue"],
  ["AddProductChoices", "/src/components/workspace/products/AddProductChoices.vue"],
  ["AddProductModal", "/src/components/workspace/products/AddProductModal.vue"],
  ["SectionSideNav", "/src/components/workspace/settings/SectionSideNav.vue"],
  ["StoreSettingsNav", "/src/components/workspace/settings/StoreSettingsNav.vue"],
  ["CatalogPolicySection", "/src/components/workspace/settings/CatalogPolicySection.vue"],
  ["Dashboard", "/src/pages/workspace/Dashboard.vue"],
  ["ManageStoreWorkspace", "/src/pages/workspace/ManageStoreWorkspace.vue"],
  // ── phase 11: My Carts + Saved Designs ──
  ["TeamBadge", "/src/components/workspace/carts/TeamBadge.vue"],
  ["TeamStoreSelect", "/src/components/workspace/carts/TeamStoreSelect.vue"],
  ["AddCartToStoreModal", "/src/components/workspace/carts/AddCartToStoreModal.vue"],
  ["CartRow", "/src/components/workspace/carts/CartRow.vue"],
  ["MyCarts", "/src/pages/workspace/MyCarts.vue"],
  ["JerseyFront", "/src/components/workspace/designs/JerseyFront.vue"],
  ["JerseyBack", "/src/components/workspace/designs/JerseyBack.vue"],
  ["ShortsFront", "/src/components/workspace/designs/ShortsFront.vue"],
  ["ShortsBack", "/src/components/workspace/designs/ShortsBack.vue"],
  ["InlineDropdown", "/src/components/workspace/designs/InlineDropdown.vue"],
  ["DesignField", "/src/components/workspace/designs/DesignField.vue"],
  ["DesignActionButton", "/src/components/workspace/designs/DesignActionButton.vue"],
  ["AddDesignToStoreModal", "/src/components/workspace/designs/AddDesignToStoreModal.vue"],
  ["DesignRow", "/src/components/workspace/designs/DesignRow.vue"],
  ["SavedDesigns", "/src/pages/workspace/SavedDesigns.vue"],
  // ── phase 12: onboarding checklist + account/SSO + workspace settings + TM portal ──
  ["StepCircle", "/src/components/workspace/checklist/StepCircle.vue"],
  ["StepRow", "/src/components/workspace/checklist/StepRow.vue"],
  ["ChecklistLauncher", "/src/components/workspace/checklist/ChecklistLauncher.vue"],
  ["ChecklistCard", "/src/components/workspace/checklist/ChecklistCard.vue"],
  ["OnboardingChecklist", "/src/components/workspace/checklist/OnboardingChecklist.vue"],
  ["ProfileReadField", "/src/components/workspace/settings/ProfileReadField.vue"],
  ["AccountProfile", "/src/pages/workspace/AccountProfile.vue"],
  ["WelcomeSSOModal", "/src/components/workspace/modals/WelcomeSSOModal.vue"],
  ["EmailsSection", "/src/components/workspace/settings/EmailsSection.vue"],
  ["CategoriesSection", "/src/components/workspace/settings/CategoriesSection.vue"],
  ["WorkspaceSettings", "/src/pages/workspace/WorkspaceSettings.vue"],
  ["TeamManagerPortal", "/src/pages/workspace/TeamManagerPortal.vue"],
  ["App", "/src/pages/workspace/WorkspaceAppIntegrated.vue"],
  ["AddChannelsView", "/src/components/workspace/products/AddChannelsView.vue"],
  ["MarucciCatalogView", "/src/components/workspace/products/MarucciCatalogView.vue"],
  ["PlatformVaultBody", "/src/components/workspace/vault/PlatformVaultBody.vue"],
  ["PlatformVaultPage", "/src/components/workspace/vault/PlatformVaultPage.vue"],
  ["PlatformVaultOverlay", "/src/components/workspace/vault/PlatformVaultOverlay.vue"],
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

// ── phase-9 fixtures: products + bundles ──
const FIX_TIER = { base: "48.00", dealerUnit: "$", dealer: "10.00", teamUnit: "$", team: "7.41", fundUnit: "$", fund: "0.00", retail: "65.41" };
const FIX_PRICING = { youth: { ...FIX_TIER }, adult: { ...FIX_TIER } };
const FIX_PRODUCTS = [
  { id: "p1", title: "Home Game Jersey — Navy", subtitle: "DSN-4412", teamSetting: "team-required", status: "draft", pricing: FIX_PRICING, rosters: ["sf-8"], decoratable: true, deco: "draft", photo: "jersey-grizzlies" },
  { id: "p2", title: "Performance Hoodie", subtitle: "DSN-2210", teamSetting: "team-supplied", status: "draft", pricing: FIX_PRICING },
  { id: "p3", title: "Fan Tee", teamSetting: "fan-gear", status: "published", pricing: FIX_PRICING, hidden: true },
  { id: "b1", title: "Uniform Bundle", isBundle: true, bundleType: "all", teamSetting: "team-required", status: "draft", bundleItemIds: ["p1", "p2"], pricing: { youth: { retail: "130.82" }, adult: { retail: "130.82" } } },
];
const FIX_PSTORE = { ...FIX_LG_STORE, sport: "Basketball", products: FIX_PRODUCTS };
const FIX_CFG = { teamSetting: "team-required", optRequired: true, optSupplied: false, pricing: FIX_PRICING, applicationSizes: [], storeCategory: "", storeSubcategory: "", rosters: [], sizesConfirmed: false, showSizesModal: false };
const FIX_BPROFIT = { dealerUnit: "$", dealer: "10.00", teamUnit: "$", team: "5.00", fundUnit: "$", fund: "0.00" };

// ── phase-10 fixtures: orders ──
const FIX_OPRICING = {
  lines: [{ label: "Adult", detail: "$77.78 x 18 items", amount: 933.36 }, { label: "Youth", detail: "$77.78 x 18 items", amount: 933.36 }],
  charges: [{ label: "Minimum Order Fee", detail: "", amount: 30.00 }],
  subtotal: 1949.14,
};
const FIX_ORDER = {
  id: "mo-1", product: { title: "Waist Cut, FB V-Neck Jersey BEARS", kind: "jersey", colorway: "Navy Jerseys" },
  organization: "Gators", factoryOrderNum: "267891235122", webOrderNum: "08a9fc6312f3", cartName: "PG Junior Gators BB",
  rep: "Jared Winter", sport: "Basketball", quantity: 12, shippingGroup: "PMP",
  dueDate: "10/14/2025", status: "artwork-production",
  poNumber: "4500805069", tempShipDate: "10/18/2025", submitDate: "10/10/2025", partId: "45678-76543",
  delivery: { name: "James Orlando", street: "32 South, Carterville Road", cityLine: "Pleasant Grove, Utah 89205", email: "jenegrin@email.com", phone: "+1 (801) 456-1234" },
  repInfo: { name: "Jared Winter", email: "jwinter@email.com", dealership: "BSN Sports", phone: "(801) 456-1234" },
  pricing: FIX_OPRICING,
};
const FIX_ORDER2 = { ...FIX_ORDER, id: "mo-2", status: "shipped", tracking: "ZXY356TJGSAMAK23A", shippingGroup: "BLB", quantity: 3 };
const FIX_PEND_ROW = { id: "pd-1", product: FIX_ORDER.product, itemName: "Home Game Jersey", orderDate: "10/01/2025", customer: "Susan Quinones", customerEmail: "susanquinones@gmail.com", teamInfo: "Lone Peak", teamRoster: "8U Boys Basketball", player: "Jalen Hurts", type: "Team Required", size: "YL", factory: "PMP", quantity: 1, status: "submitted" };
const FIX_PEND_GROUPS = [{ shippingGroup: "SF", title: "Lone Peak • UK86T", subtitle: "8U Boys Basketball", pct: 54, fee: 30.00, rows: [FIX_PEND_ROW, { ...FIX_PEND_ROW, id: "pd-2", itemName: null, player: "Omar Calzoni", size: "AM" }] }];
const FIX_SEEDED_STORE = { ...FIX_LG_STORE, id: "s2", seeded: true };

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
  // ── phase 9: products flow (asset 20) ──
  ["ProductStatusBadge ready", "ProductStatusBadge", { ready: true }],
  ["ProductStatusBadge draft sm", "ProductStatusBadge", { ready: false, size: "sm" }],
  ["ConfigureProduct league", "ConfigureProduct", { product: { title: "Home Game Jersey", __pendingId: "pp1" }, store: FIX_PSTORE, config: FIX_CFG, onConfigChange: noop, onDelete: noop, index: 0, total: 2 }],
  ["ConfigureProduct fan-gear no-fund", "ConfigureProduct", { product: { title: "" }, store: { ...FIX_STORES[0], fundraisingEnabled: false }, config: { ...FIX_CFG, optRequired: false, catError: true }, onConfigChange: noop, onDelete: noop, index: 0, total: 1 }],
  ["TeamsCell league-wide", "TeamsCell", { names: [], leagueWide: true }],
  ["TeamsCell empty", "TeamsCell", { names: [], leagueWide: false }],
  ["TeamsCell multi", "TeamsCell", { names: ["8U Boys Basketball", "10U Boys Basketball", "12U Boys Basketball"], leagueWide: false }],
  ["ProductCard draft", "ProductCard", { product: FIX_PRODUCTS[0], checked: false, onCheck: noop, onEdit: noop, onRemove: noop, store: FIX_PSTORE }],
  ["ProductCard supplied checked", "ProductCard", { product: FIX_PRODUCTS[1], checked: true, onCheck: noop, onEdit: noop, onRemove: noop, store: FIX_PSTORE }],
  ["ProductCard bundle", "ProductCard", { product: FIX_PRODUCTS[3], checked: false, onCheck: noop, onEdit: noop, onRemove: noop, store: FIX_PSTORE }],
  ["KebabMenu draft", "KebabMenu", { status: "draft", onEdit: noop }],
  ["KebabMenu published closed", "KebabMenu", { status: "published", onEdit: noop, onUnpublish: noop, onSendForApproval: noop }],
  ["EditProductDrawer closed", "EditProductDrawer", { open: false, product: null, store: FIX_PSTORE, onClose: noop, onSave: noop, onDelete: noop }],
  ["EditProductDrawer product", "EditProductDrawer", { open: true, product: FIX_PRODUCTS[0], store: FIX_PSTORE, onClose: noop, onSave: noop, onDelete: noop }],
  ["EditProductDrawer bundle", "EditProductDrawer", { open: true, product: FIX_PRODUCTS[3], store: FIX_PSTORE, onClose: noop, onSave: noop, onDelete: noop }],
  ["DraftDocIcon", "DraftDocIcon", { size: 16, color: "#0e0e10", bg: "#fafafa" }],
  ["GlobeIcon", "GlobeIcon", {}],
  ["SuccessBanner message", "SuccessBanner", { message: "Published!", body: "Parents can now order.", onDone: noop }],
  ["SuccessBanner empty", "SuccessBanner", { message: null, onDone: noop }],
  ["UnpublishWarningModal confirm", "UnpublishWarningModal", { open: true, onClose: noop, onConfirm: noop }],
  ["UnpublishWarningModal locked", "UnpublishWarningModal", { open: true, variant: "locked", onClose: noop, onGoToPending: noop }],
  ["ProductsList drafts", "ProductsList", { products: FIX_PRODUCTS, store: FIX_PSTORE, onPublish: noop, onRemove: noop, onAddProducts: noop, onCreateBundle: noop }],
  ["ProductsList empty", "ProductsList", { products: [], store: FIX_PSTORE, onPublish: noop, onRemove: noop, onAddProducts: noop, onCreateBundle: noop }],
  ["SubNavChips counts", "SubNavChips", { tabs: [{ id: "a", label: "Drafts", count: 3 }, { id: "b", label: "Published", count: 0 }], value: "a", onChange: noop }],
  ["CountBadge active", "CountBadge", { n: 4, active: true }],
  // ── phase 9: bundles (asset 21) ──
  ["BundleStackIcon", "BundleStackIcon", { size: 22 }],
  ["ProductMiniThumb", "ProductMiniThumb", { product: FIX_PRODUCTS[1], store: FIX_PSTORE }],
  ["SettingPill supplied small", "SettingPill", { teamSetting: "team-supplied", small: true }],
  ["PickerCard", "PickerCard", { product: FIX_PRODUCTS[0], store: FIX_PSTORE, selected: false, disabled: false, onAdd: noop }],
  ["PickerCard selected disabled", "PickerCard", { product: FIX_PRODUCTS[1], store: FIX_PSTORE, selected: true, disabled: true, onAdd: noop }],
  ["PickerCard locked", "PickerCard", { product: FIX_PRODUCTS[0], store: FIX_PSTORE, selected: false, disabled: true, lockNote: "This item has orders", onAdd: noop }],
  ["SelectedChip", "SelectedChip", { product: FIX_PRODUCTS[0], store: FIX_PSTORE, onRemove: noop }],
  ["BundleThumbCollage 2 items", "BundleThumbCollage", { items: [FIX_PRODUCTS[0], FIX_PRODUCTS[1]], store: FIX_PSTORE }],
  ["BundlePriceSettings", "BundlePriceSettings", { items: [FIX_PRODUCTS[0], FIX_PRODUCTS[1]], pricings: null, profit: FIX_BPROFIT, onChange: noop, bundleType: "all", supplied: false, fundOn: true, locked: false }],
  ["BundlePriceSettings choice supplied", "BundlePriceSettings", { items: [FIX_PRODUCTS[0]], pricings: null, profit: FIX_BPROFIT, onChange: noop, bundleType: "choice", supplied: true, fundOn: false, locked: true }],
  ["BundleOptions", "BundleOptions", { hidden: false, onHidden: noop, hideRetail: true, onHideRetail: noop, freeShipping: false, onFreeShipping: noop, locked: false }],
  ["BundleOptions locked hidden", "BundleOptions", { hidden: true, onHidden: noop, hideRetail: false, onHideRetail: noop, freeShipping: true, onFreeShipping: noop, locked: true }],
  ["BundlePricingInsights", "BundlePricingInsights", { items: [FIX_PRODUCTS[0], FIX_PRODUCTS[1]], pricings: null, profit: FIX_BPROFIT, bundleType: "choice", supplied: false, freeShipping: true, fundOn: true }],
  ["BundlePricingInsights empty", "BundlePricingInsights", { items: [], pricings: null, profit: FIX_BPROFIT, bundleType: "all", supplied: false, freeShipping: false, fundOn: true }],
  ["CreateBundleSection", "CreateBundleSection", { store: FIX_PSTORE, draftProducts: FIX_PRODUCTS.filter((p) => !p.isBundle), onCancel: noop, onCreate: noop }],
  ["SelectProductsModal open", "SelectProductsModal", { open: true, store: FIX_PSTORE, products: FIX_PRODUCTS.filter((p) => !p.isBundle), initialSelectedIds: ["p1"], onClose: noop, onConfirm: noop }],
  ["BulkInfoDot", "BulkInfoDot", { text: "Info" }],
  ["BulkProfitField formatted", "BulkProfitField", { placeholder: "Dealer Profit", value: "10005", onChange: noop }],
  ["BulkPricingModal open", "BulkPricingModal", { open: true, store: FIX_PSTORE, draftProducts: FIX_PRODUCTS.filter((p) => p.status === "draft"), onClose: noop, onApply: noop }],
  // ── phase 9: PTE views (asset 28, pulled forward) + ProductsTab ──
  ["PteThumb photo", "PteThumb", { product: FIX_PRODUCTS[0], store: FIX_PSTORE }],
  ["PteThumb letter", "PteThumb", { product: FIX_PRODUCTS[1], store: FIX_PSTORE, size: 40, radius: 8 }],
  ["ProductDeleteModal confirm", "ProductDeleteModal", { product: FIX_PRODUCTS[1], store: FIX_PSTORE, onClose: noop, onConfirm: noop, onGoToOrders: noop }],
  ["ProductDeleteModal locked", "ProductDeleteModal", { product: { ...FIX_PRODUCTS[0], hasOrders: true }, store: FIX_PSTORE, onClose: noop, onConfirm: noop, onGoToOrders: noop }],
  ["ProductsListV2", "ProductsListV2", { products: FIX_PRODUCTS, store: FIX_PSTORE, multiSource: false, onRemove: noop, onAddProducts: noop, onCreateBundle: noop, onUpdateProduct: noop, onOpenImages: noop, onDecorateBatch: noop, onPatchStore: noop }],
  ["ProductsListV2 empty", "ProductsListV2", { products: [], store: { ...FIX_PSTORE, products: [] }, multiSource: false, onRemove: noop, onAddProducts: noop, onCreateBundle: noop, onUpdateProduct: noop, onOpenImages: noop, onDecorateBatch: noop, onPatchStore: noop }],
  ["BatchDecorateView", "BatchDecorateView", { store: FIX_PSTORE, items: [{ id: "p1", title: "Home Game Jersey — Navy", photo: "jersey-grizzlies", category: "Uniforms", ok: true }, { id: "x1", title: "Team Towel", category: "Hard goods", ok: false }], onCancel: noop, onSave: noop }],
  ["ProductImagesView draft", "ProductImagesView", { product: FIX_PRODUCTS[0], store: FIX_PSTORE, onBack: noop, onOpenEditor: noop, onUpdateProduct: noop, onToast: noop }],
  ["ProductImagesView rejected", "ProductImagesView", { product: { ...FIX_PRODUCTS[0], deco: "rejected" }, store: { ...FIX_PSTORE, artPolicy: "gate-orders" }, onBack: noop, onOpenEditor: noop, onUpdateProduct: noop, onToast: noop }],
  ["ProductImageEditor seeded", "ProductImageEditor", { product: FIX_PRODUCTS[0], store: FIX_PSTORE, onBack: noop, onSave: noop }],
  ["ProductImageEditor undecorated", "ProductImageEditor", { product: { id: "p9", title: "Quarter-Zip — Charcoal", deco: "none" }, store: FIX_PSTORE, onBack: noop, onSave: noop }],
  ["ProductsTab list view", "ProductsTab", { store: FIX_PSTORE, onProductsChange: noop }],
  ["ProductsTab empty catalog", "ProductsTab", { store: { ...FIX_PSTORE, products: [] }, onProductsChange: noop }],
  ["ProductsTab pending configure", "ProductsTab", { store: { ...FIX_PSTORE, pendingProducts: [{ __pendingId: "pp1", title: "New Jersey", category: "Fan Gear" }] }, onProductsChange: noop }],
  // ── phase 10: orders primitives (asset 22) ──
  ["StatusBadge shipped + tracking", "StatusBadge", { status: "shipped", tracking: "ZXY356TJGSAMAK23A" }],
  ["StatusBadge on-hold", "StatusBadge", { status: "on-hold" }],
  ["DueDateCell overdue", "DueDateCell", { date: "10/14/2025", status: "artwork-production" }],
  ["DueDateCell delivered", "DueDateCell", { date: "10/09/2025", status: "delivered" }],
  ["JerseyMini front", "JerseyMini", { colors: ["#1d3a8a", "#0e0e10", "#ffffff"], label: "23" }],
  ["JerseyMini back white", "JerseyMini", { colors: ["#ffffff", "#0e0e10", "#f5b400"], label: "BEARS", variant: "back" }],
  ["ShortsMini", "ShortsMini", { colors: ["#1f5c3a", "#0e0e10"] }],
  ["BackpackMini", "BackpackMini", { colors: ["#dadcd9", "#1d3a8a"] }],
  ["OrderThumb row", "OrderThumb", { product: FIX_ORDER.product }],
  ["OrderThumb big", "OrderThumb", { product: { title: "Integrated Pant BEARS", kind: "shorts" }, size: "big" }],
  ["ProductThumbPair kind fallback", "ProductThumbPair", { product: { title: "SFN Lite Short HOYAS" }, kind: "shorts" }],
  ["ProductCell", "ProductCell", { product: FIX_ORDER.product, store: FIX_LG_STORE }],
  ["SegmentedControl", "SegmentedControl", { tabs: [{ id: "all", label: "All Orders" }, { id: "pending", label: "Pending Orders", count: 7 }], value: "all", onChange: noop }],
  ["OrderSubTabs", "OrderSubTabs", { value: "pending", onChange: noop, pendingCount: 12 }],
  ["OrdersSearchBar", "OrdersSearchBar", { value: "jal", onChange: noop }],
  ["ControlDropdown filled", "ControlDropdown", { label: "Sort By", value: "none", options: [{ id: "none", label: "None" }, { id: "product", label: "Product" }], onChange: noop, filled: true }],
  ["ControlDropdown active value", "ControlDropdown", { label: "Filter By", value: "shipped", options: [{ id: "none", label: "None" }, { id: "shipped", label: "Shipped" }], onChange: noop }],
  ["DateRangeControl empty", "DateRangeControl", { range: { start: "", end: "", due: "" }, onChange: noop }],
  ["DateRangeControl labeled", "DateRangeControl", { range: { start: "2026-05-01", end: "2026-06-30", due: "" }, onChange: noop }],
  ["ColumnOrganizer closed", "ColumnOrganizer", { columns: [{ key: "product", label: "Product", alwaysOn: true }, { key: "rep", label: "Rep" }], hidden: { rep: true }, onToggle: noop, onRestore: noop }],
  ["AllOrdersToolbar full", "AllOrdersToolbar", { sort: "none", onSort: noop, filter: "none", onFilter: noop, range: { start: "", end: "", due: "" }, onRange: noop, search: "", onSearch: noop, onExport: noop }],
  ["AllOrdersToolbar minimal", "AllOrdersToolbar", { sort: "product", onSort: noop, search: "abc", onSearch: noop, showFilter: false, showDate: false, showExport: false }],
  ["AllOrdersBulkBar hidden", "AllOrdersBulkBar", { count: 0, onExport: noop, onClear: noop }],
  ["AllOrdersBulkBar", "AllOrdersBulkBar", { count: 3, onExport: noop, onClear: noop }],
  ["AllOrdersPager ellipsis", "AllOrdersPager", { total: 500, page: 5, pageSize: 25, onPage: noop, onPageSize: noop }],
  ["OrdersTable plain columns", "OrdersTable", { columns: [{ key: "a", label: "A", w: "1fr" }, { key: "status", label: "Status", w: "1fr" }] }],
  ["AllOrdersList", "AllOrdersList", { orders: [FIX_ORDER, { ...FIX_ORDER2, highlight: true }], store: FIX_LG_STORE, onOpen: noop }],
  ["MinQuantityRing", "MinQuantityRing", { pct: 54 }],
  ["PendingOrdersList", "PendingOrdersList", { groups: FIX_PEND_GROUPS, store: FIX_LG_STORE, org: FIX_ORG, onOpen: noop, onSubmit: noop }],
  ["SummaryLine accent", "SummaryLine", { label: "Minimum Quantity Fee", value: "$30.00", accent: true }],
  ["SubmitOrderModal open", "SubmitOrderModal", { open: true, groups: [{ shippingGroup: "SF", title: "Lone Peak • UK86T", fee: 30, pct: 54, rows: [{ id: "pd-1", product: FIX_ORDER.product, size: "YL", qty: 1, customer: "Susan Quinones" }] }], store: FIX_LG_STORE, onClose: noop, onConfirm: noop }],
  // ── phase 10: drawer + empty states ──
  ["DrawerHeader", "DrawerHeader", { order: FIX_ORDER, onClose: noop }],
  ["DrawerCrumbs item", "DrawerCrumbs", { view: "item", onView: noop }],
  ["DrawerCrumbs order", "DrawerCrumbs", { view: "order", onView: noop }],
  ["OrderSummaryCell info", "OrderSummaryCell", { label: "Order Subtotal", value: "$1949.14", info: true }],
  ["DeliveryBlock", "DeliveryBlock", { delivery: FIX_ORDER.delivery }],
  ["DeliveryBlock empty", "DeliveryBlock", {}],
  ["RepBlock", "RepBlock", { rep: FIX_ORDER.repInfo }],
  ["PricingBlock", "PricingBlock", { pricing: FIX_OPRICING }],
  ["MetaRow", "MetaRow", { label: "Quantity", value: 12 }],
  ["ProgressStepper shipped", "ProgressStepper", { order: { ...FIX_ORDER, status: "shipped", shipDate: "10/12/2025" } }],
  ["OrderViewItemStatus artwork", "OrderViewItemStatus", { item: { ...FIX_ORDER, tracking: "TRACK123" } }],
  ["OrderViewItemRow", "OrderViewItemRow", { item: { ...FIX_ORDER, isReorder: true }, store: FIX_LG_STORE, onOpen: noop }],
  ["DrawerBody", "DrawerBody", { order: FIX_ORDER, store: FIX_LG_STORE }],
  ["DrawerOrderView", "DrawerOrderView", { order: FIX_ORDER, items: [FIX_ORDER, FIX_ORDER2], store: FIX_LG_STORE, onOpenItem: noop }],
  ["BigJersey", "BigJersey", { colors: ["#1d3a8a", "#0e0e10", "#f5b400"], label: "23" }],
  ["DrawerActions", "DrawerActions", { order: FIX_ORDER }],
  ["OrdersEmpty pending", "OrdersEmpty", { sub: "pending" }],
  ["OrdersEmpty searching", "OrdersEmpty", { sub: "all", search: "abc" }],
  ["OrderDetailDrawer item view", "OrderDetailDrawer", { order: { ...FIX_ORDER, __initialView: "item", __siblings: [FIX_ORDER, FIX_ORDER2] }, store: FIX_LG_STORE, onClose: noop }],
  ["OrderDetailDrawer order view", "OrderDetailDrawer", { order: { ...FIX_ORDER, __initialView: "order", __siblings: [FIX_ORDER, FIX_ORDER2] }, store: FIX_LG_STORE, onClose: noop }],
  // ── phase 10: top-level orders + cross-store + dashboard ──
  ["OrdersTabV2 seeded", "OrdersTabV2", { store: FIX_SEEDED_STORE, org: FIX_ORG, setOrg: noop }],
  ["OrdersTabV2 empty store", "OrdersTabV2", { store: FIX_LG_STORE, org: FIX_ORG, setOrg: noop }],
  ["OrdersOverviewToolbar", "OrdersOverviewToolbar", { search: "", onSearch: noop }],
  ["CrossStorePending", "CrossStorePending", { groups: [{ ...FIX_PEND_GROUPS[0], __store: FIX_SEEDED_STORE, rows: FIX_PEND_GROUPS[0].rows.map((r) => ({ ...r, orderNum: "39d1fb6827e4" })) }], onOpen: noop, onSubmit: noop }],
  ["OrdersOverview", "OrdersOverview", { stores: [FIX_SEEDED_STORE, { ...FIX_STORES[0], seeded: true }], onBack: noop }],
  ["AddProductChoices", "AddProductChoices", { onChoice: noop }],
  ["AddProductModal open", "AddProductModal", { open: true, onClose: noop, onChoice: noop }],
  ["SectionSideNav", "SectionSideNav", { items: [{ id: "all", label: "All Orders", desc: "Every rep and fan order" }, { id: "pending", label: "Pending Orders", desc: "Awaiting MOQ", count: 7 }], value: "all", onChange: noop }],
  ["StoreSettingsNav", "StoreSettingsNav", { store: FIX_LG_STORE, value: "schedule", onChange: noop }],
  ["CatalogPolicySection single-source (null)", "CatalogPolicySection", { store: FIX_LG_STORE, onUpdate: noop }],
  ["Dashboard embedded general", "Dashboard", { store: FIX_SEEDED_STORE, embedded: true, onUpdateStore: noop, onProductsChange: noop }],
  ["Dashboard legacy header", "Dashboard", { store: { ...FIX_SEEDED_STORE, live: true, products: FIX_PRODUCTS }, liveStores: FIX_STORES, onUpdateStore: noop, onProductsChange: noop, onViewStore: noop, onSwitchStore: noop, onSetStatus: noop }],
  ["ManageStoreWorkspace readOnly", "ManageStoreWorkspace", { store: FIX_SEEDED_STORE, liveStores: FIX_STORES, onBack: noop, onUpdateStore: noop, onProductsChange: noop, readOnly: true }],
  // ── phase 11: My Carts (asset 24) ──
  ["TeamBadge initial", "TeamBadge", { option: { label: "Gators", color: "#1f9d55" } }],
  ["TeamBadge white border", "TeamBadge", { option: { label: "White Caps", color: "#ffffff" } }],
  ["TeamStoreSelect empty", "TeamStoreSelect", { value: null, options: [], onChange: noop }],
  ["TeamStoreSelect selected", "TeamStoreSelect", { value: "s1", options: [{ value: "s1", label: "Rams", color: "#ec6c2a" }, { value: "s2", label: "Gators", color: "#1f9d55" }], onChange: noop }],
  ["AddCartToStoreModal open", "AddCartToStoreModal", { open: true, cart: { id: "c1", name: "SKU Item Test" }, carts: [{ id: "c1", name: "SKU Item Test" }, { id: "c2", name: "Test" }], stores: FIX_STORES, defaultStoreId: "s1", onClose: noop, onConfirm: noop }],
  ["CartRow statuses + favorite", "CartRow", { cart: { id: "c1", date: "March 2, 2026", time: "10:05 MST", name: "SKU Item Test", qty: 3, total: 156.00, statuses: ["rework", "active"], favorite: true }, onFavorite: noop, onLoad: noop, onAddToStore: noop, onDelete: noop }],
  ["CartRow empty qty", "CartRow", { cart: { id: "c2", date: "May 21, 2026", time: "14:52 MST", name: "Test", qty: 0, total: 0, statuses: [], favorite: false }, onFavorite: noop, onLoad: noop, onAddToStore: noop, onDelete: noop }],
  ["MyCarts", "MyCarts", { onClose: noop, onLoadCart: noop, onAddToStore: noop, stores: FIX_STORES, activeStoreId: "s1" }],
  // ── phase 11: Saved Designs (asset 25) ──
  ["JerseyFront", "JerseyFront", { primary: "#1d3a8a", secondary: "#142659", textColor: "#cfd6e6", number: "25" }],
  ["JerseyBack", "JerseyBack", { primary: "#0e0e10", secondary: "#e1251b", number: "22" }],
  ["ShortsFront", "ShortsFront", { primary: "#1d3a8a", secondary: "#142659", accent: "#f5b400" }],
  ["ShortsBack", "ShortsBack", { primary: "#e6e7e2", secondary: "#1d3a8a" }],
  ["InlineDropdown", "InlineDropdown", { label: "Sort by", value: "None", options: ["None", "Newest"], onChange: noop }],
  ["DesignField plain", "DesignField", { label: "USER", value: "Cody Scott" }],
  ["DesignField empty", "DesignField", { label: "SALES REP" }],
  ["AddDesignToStoreModal open", "AddDesignToStoreModal", { open: true, design: { id: "d1", title: "HOYAS WHITE" }, stores: FIX_STORES, defaultStoreId: "s2", onClose: noop, onConfirm: noop }],
  ["DesignRow", "DesignRow", { design: { id: "d1", title: "HOYAS WHITE", user: "Cody Scott", date: "March 18, 2026", time: "00:07 MST", salesRep: "—", sport: "Basketball", category: "Uniform Jersey", thumbs: ["assets/products/jersey-grizzlies.png", "assets/products/shorts-navy.png"] }, fav: true, onFav: noop, onAddToStore: noop }],
  ["SavedDesigns", "SavedDesigns", { onClose: noop, onAddToStore: noop, stores: FIX_STORES, activeStoreId: "s1" }],
  // ── phase 12: onboarding checklist (asset 27) ──
  ["StepCircle done", "StepCircle", { done: true, accent: { base: "#e1251b", deep: "#b81d14", soft: "#fbe7e5" } }],
  ["StepCircle pending", "StepCircle", { done: false, accent: { base: "#1d3a8a", deep: "#152c6b", soft: "#e4e9f6" } }],
  ["StepRow clickable", "StepRow", { step: { id: "launch", title: "Launch your store", desc: "Take your store live.", cta: "Launch your store" }, done: false, accent: { base: "#e1251b", deep: "#b81d14", soft: "#fbe7e5" }, last: true, onClick: noop }],
  ["StepRow done", "StepRow", { step: { id: "roster", title: "Add your teams (optional)", desc: "Rosters are optional.", cta: "Open My Teams" }, done: true, accent: { base: "#e1251b", deep: "#b81d14", soft: "#fbe7e5" }, last: false, onClick: noop }],
  ["ChecklistLauncher half", "ChecklistLauncher", { pct: 50, total: 4, completed: 2, accent: { base: "#e1251b", deep: "#b81d14", soft: "#fbe7e5" }, position: "right", onExpand: noop, allDone: false }],
  ["ChecklistLauncher done left", "ChecklistLauncher", { pct: 100, total: 4, completed: 4, accent: { base: "#1f9d55", deep: "#177a41", soft: "#e7f5ed" }, position: "left", onExpand: noop, allDone: true, bottom: 96 }],
  ["ChecklistCard partial", "ChecklistCard", { store: FIX_LG_STORE, done: { "product-added": true }, accent: { base: "#e1251b", deep: "#b81d14", soft: "#fbe7e5" }, position: "right", onStep: noop, onCollapse: noop, onDismiss: noop }],
  ["ChecklistCard all done", "ChecklistCard", { store: FIX_LG_STORE, done: { "product-added": true, "product-published": true, roster: true, launch: true }, accent: { base: "#e1251b", deep: "#b81d14", soft: "#fbe7e5" }, position: "right", onStep: noop, onCollapse: noop, onDismiss: noop, bottom: 96 }],
  ["OnboardingChecklist idle (styles only)", "OnboardingChecklist", { run: false, store: FIX_LG_STORE, onStepAction: noop }],
  // ── phase 12: account / SSO / workspace settings / TM portal (asset 28a) ──
  ["ProfileReadField value", "ProfileReadField", { label: "First Name", value: "Hingle", required: true }],
  ["ProfileReadField dropdown mono", "ProfileReadField", { label: "Zip Code", value: "84117", mono: true, dropdown: true }],
  ["AccountProfile default", "AccountProfile", { onEditProfile: noop, onToast: noop }],
  ["AccountProfile archived stores", "AccountProfile", { onEditProfile: noop, onToast: noop, archivedStores: [{ ...FIX_STORES[0], status: "archived", archived: true }], onManageStore: noop, onUnarchive: noop, onCreateTemplate: noop }],
  ["WelcomeSSOModal single brand", "WelcomeSSOModal", { open: true, multiBrand: false, onConfirm: noop }],
  ["WelcomeSSOModal accessible list", "WelcomeSSOModal", { open: true, multiBrand: true, onConfirm: noop }],
  ["EmailsSection", "EmailsSection", {}],
  ["CategoriesSection", "CategoriesSection", { stores: [FIX_PSTORE] }],
  ["WorkspaceSettings", "WorkspaceSettings", { stores: [] }],
  ["TeamManagerPortal", "TeamManagerPortal", { invite: { email: "d.hargrove@lincolnathletics.org" }, store: FIX_LG_STORE, onExit: noop }],
  // ── phase 13: App root (asset 28b) — initial overview screen with the full
  // seeded-store dataset; Math.random is re-seeded identically per side so the
  // makeSeedStores revenue fallbacks match ──
  ["App root (overview)", "App", {}],
  // ── phase 13: integrated-fork internals (Product Vault, intake channels) ──
  ["AddChannelsView", "AddChannelsView", { onBack: noop, onChannel: noop }],
  ["MarucciCatalogView", "MarucciCatalogView", { store: FIX_LG_STORE, onBack: noop, onAddDrafts: noop, onDecorate: noop }],
  ["PlatformVaultBody (no target)", "PlatformVaultBody", {}],
  ["PlatformVaultPage", "PlatformVaultPage", { onStartStore: noop }],
  ["PlatformVaultOverlay closed", "PlatformVaultOverlay", {}],
  ["WizardStepper preDone", "WizardStepper", { current: 0, maxReached: 1, onJump: noop, preDone: ["products"], steps: [{ key: "basics", label: "Basics" }, { key: "products", label: "Add Products" }, { key: "review", label: "Review & Deploy" }] }],
];

// Deterministic Math.random, re-seeded identically before each side's render
// so components that fall back to random demo values (seed-store revenue)
// produce the same sequence on both sides.
const seededRandom = (seed) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

let fail = 0;
for (const [name, comp, props, children] of CASES) {
  Math.random = seededRandom(42);
  const reactHtml = renderReact(R[comp], props, children);
  Math.random = seededRandom(42);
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
