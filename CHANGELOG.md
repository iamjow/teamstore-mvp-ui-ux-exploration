# Changelog

All notable changes to the Team Store MVP are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.23.3] — 2026-08-24

Demo deployment to Netlify: https://team-store-mvp-demo.netlify.app
Deployment-only changes (no UI/logic touched): vite.config.js gained
`build.rollupOptions.input` for the five entry pages (Vite otherwise builds
only index.html); the npm `build` script copies the runtime-referenced
folders (assets/, storefront-assets/, styles/, _ds/) into dist/ since their
URLs are constructed at runtime and invisible to the bundler; netlify.toml
added (build command `npm run build`, publish `dist`). No router → no SPA
redirect needed; the five pages are real files, so deep URLs and refreshes
work natively. Verified live: all five pages 200 with their correct hashed
bundles, runtime images, fonts, and copied stylesheets all resolving.

## [1.23.2] — 2026-08-24

Housekeeping: the verification kit's loose root files moved into
`_reference/` (workspace-app.jsx, workspace-app-integrated.jsx,
storefront-app.jsx, landing-app.html, documentation-app.html, support.js)
with a README explaining the folder. The five parity harnesses were
repointed; the two .html references' head links adjusted (`../styles`,
`../_ds`) so they still render when opened directly — the compared regions
stay byte-verbatim. All suites re-verified green (895/895) and every page
smoke-tested. The project root now holds only the live app.

## [1.23.1] — 2026-08-20

Shared-component review across Workspace and Storefront. Same-purpose pairs
(Button/SFButton, TextField/SFInput, SelectField/SFSelect,
SettingsToggle/SFToggle, Modal/SFModalShell, Toast/SFToast, the status
pills, steppers, badges) stay separate by design — the originals forked them
deliberately (admin tool vs retail personality) with differing APIs, states,
and styling, so consolidation would change one surface's behavior.

The one true duplication was consolidated: the icon layer.

### Changed

- `src/components/shared/icons.js` — the Icon factory, 53 glyphs,
  ProlookLogo, and TeamCrest, which were verbatim-identical in both original
  apps (workspace asset 1 / storefront asset 0; the sole difference anywhere
  was a trailing comma). `workspace/icons.js` and `storefront/sf-icons.js`
  re-export the shared set and keep only their app-specific extras
  (workspace: IconColumns/IconCalendar/IconBarGraphBox/IconBankInbox +
  CUSTOMIZER_BRANDS/brand utils; storefront: SFIcon + its 9 nav icons), so
  every existing import path is unchanged. ~380 duplicate lines removed.
  All five parity suites re-verified green (895/895) — rendered markup is
  byte-equal to before.

## [1.23.0] — 2026-08-20

Standard page names. The legacy prototype-host filenames are gone — this is
a deliberate, user-requested URL change (the one intentional behavior change
since the conversion; everything else remains verbatim):

| old | new |
|---|---|
| Team Stores Landing.dc.html | index.html (merged — same app) |
| Team Stores Workspace.dc.html | workspace.html |
| Team Stores Workspace - Third Party Integration.dc.html | workspace-integrated.html |
| Team Store Storefront.dc.html | storefront.html |
| Documentation.dc.html | documentation.html |

### Changed

- All hardcoded cross-page links updated in both workspace apps (goLanding →
  index.html), StoreWorkspaceBar (Preview Store → storefront.html), and the
  landing (Enter Team Stores → workspace.html; footer storefront link).
- vite.config.js dep-scanner entries updated to the new names.
- tests/parity-landing.mjs maps the original footer href to the new URL
  (documented as the deliberate divergence); all five suites re-verified
  green (895/895) and every page smoke-tested against its correct entry.

## [1.22.2] — 2026-08-20

Housekeeping: removed the duplicate clean-named entry pages
(`workspace.html`, `workspace-integrated.html`, `storefront.html`) — cutover
scaffolding that served the identical Vue apps as the `.dc.html` pages, which
are the canonical URLs every cross-page link targets. Each app now has
exactly one entry page (the landing keeps `index.html` as the dev-server
root). vite.config.js's dep-scanner entries updated to the `.dc.html` names.
All six pages smoke-tested 200 after removal.

## [1.22.1] — 2026-08-20

Housekeeping: removed files verified unused by any page, import, stylesheet,
asset URL, or test (the removal audit's Tier A, ~146 MB): `uploads/` (design
screenshots + old static snapshot exports), `dist/` (stale pre-conversion
landing build), `screenshots/` + the root screenshot, `assets/fig-icons/`
(orphaned Figma icon helper — the last JSX outside the parity references),
and the `_ds` tooling metadata (`_ds_bundle.js`, `_ds_manifest.json`,
`_adherence.oxlintrc.json`, `readme.md` — the DS fonts/CSS the pages link
are untouched). All five parity suites (895 cases) and a full page/asset
smoke test re-verified green after deletion. Everything removed except
`dist/` remains recoverable from git history.

## [1.22.0] — 2026-08-20

Storefront converted to Vue — the last React app in the project.
`Team Store Storefront.dc.html` (storefront-app.jsx, ~3,100 lines, assets
0–15: the consumer-facing Grizzlies team store) now mounts a Vue app.
110/110 parity cases pass. **Every page in the project now runs on Vue**;
the React .jsx files remain only as parity-harness reference sources.

### Added

- `src/components/storefront/` (67 files) — sf-icons.js (61 icons +
  ProlookLogo/TeamCrest), sf-shared.js (SF tokens), sf-data.js (catalog,
  roster + number write-back helpers, addresses, cards, order history,
  viewer-role pricing — verbatim), SFStoreProvider.vue (the React context
  store as provide/inject: the provider's reactive instance is "sfStore",
  same value shape and call signatures), the atoms
  (SFGlobalStyle/Badge/Status/Price/ProductImg/SectionTitle/Crest/Button),
  chrome (mobile/desktop headers, bottom nav, menu drawer, search, size
  grid, qty, toast), cards + filter drawer, onboarding
  (invite/create/signin/success), home + collection, PDP + multi-player
  bundle configurator (roster collision checks + write-back carried), cart,
  checkout (risk-tiered Team Access gate, Epic D) + confirmation + guest
  account offer, account/orders/order-detail/cancellation, and the screen
  shell (non-keyed screen switching preserves React's keep-mounted
  semantics across same-screen param changes).
- `src/pages/storefront/SFApp.vue` — root app; useViewportMode becomes
  data + a resize listener.
- Entries: `storefront.html` + `src/storefront-main.js`;
  `Team Store Storefront.dc.html` cut over (helmet + `ts-storefront` class +
  bundler thumbnail preserved).
- `tests/parity-storefront.mjs` — 110 cases: both sides render against the
  SAME fixture store (React SFStoreContext.Provider vs Vue provide) across
  every screen, viewer role (parent/player/fan), mode (mobile/desktop),
  window state, checkout step, and order state, plus the real-provider
  SFApp root case.

### Notes

- SFGlobalStyle's CSS renders via a render-function `innerHTML` — template
  interpolation would HTML-escape the quoted font names (invalid CSS in a
  real `<style>` tag).
- SFRail's React.Children.map wrapper becomes a render-function component
  that flattens v-for fragments before wrapping each child.
- SFCheckout's `leftCol` element var becomes SFCheckoutLeftCol with ALL
  state owned by SFCheckout (so viewport switches don't reset it, matching
  React).
- SFConfirm's render-time `resetTo("home")` guard becomes created() + v-if;
  SFCancelModal's dead `reasonOpen` useState is carried as inert data.

## [1.21.0] — 2026-08-20

Landing page verified and cut over to Vue. `Team Stores Landing.dc.html`
now mounts the same Vue app as `index.html` (TeamStoresLanding.vue, converted
at 1.4.0). 12/12 parity cases pass against the original DC-runtime page.

### Added

- `tests/parity-landing.mjs` — ports the DCLogic controller's renderVals()
  verbatim and expands the original markup (sc-if / sc-for / bindings,
  event props and style-hover/style-focus consumed) exactly as the runtime
  rendered it, across 12 states: signed-in/out, preview off, welcome modal
  (single + multi brand), and every auth-modal step (intro / choose /
  no-entitlements / creds hidden+shown / success).
- `landing-app.html` — the original page preserved verbatim as the parity
  reference.

### Fixed

- TeamStoresLanding.vue wrapped the page and the two modal overlays in a
  root `<div>` the original never rendered (found by the new harness) —
  now a multi-root template matching the original's top-level siblings
  exactly. No visual or behavioral effect (the wrapper was unstyled), but
  markup parity is now exact.

## [1.20.0] — 2026-08-20

Documentation page converted to Vue. `Documentation.dc.html` (the standalone
Team Stores docs/spec site — never linked from the apps, opened directly by
URL) now mounts a Vue page instead of the DC-runtime inline controller.
9/9 parity cases pass. No in-app trigger was added — the page stays
standalone, exactly as before.

### Added

- `src/pages/Documentation.vue` — the nine spec sections carried verbatim
  from the original markup (extracted programmatically, not retyped); the
  `page` state and `nav()` active-style helper port the inline `DCLogic`
  controller 1:1 (`sc-if` blocks → `v-if` on each section's root div; the
  numeric `borderRadius: 8` becomes `"8px"` per the px convention).
- `src/documentation-main.js` entry; `Documentation.dc.html` cut over to it,
  keeping the `ts-docs` html class and the original helmet stylesheets
  (_ds fonts/colors/typography tokens + styles/main.css).
- `documentation-app.html` — the original page preserved verbatim as the
  parity reference, mirroring how workspace-app.jsx is kept.
- `tests/parity-documentation.mjs` — emulates the DC runtime's output
  (sc-if conditional inclusion, React-serialized nav styles, no event
  attributes) and compares normalized DOM against the Vue SSR render for
  every one of the nine page states.

## [1.19.0] — 2026-08-20

Workspace React → Vue conversion, phase 13 of 13 — THE CUTOVER. The App root
state machine (asset 28b), the seed-store data layer, and the full
third-party-integration fork are converted; both workspace pages now mount
the Vue apps. 379/379 standard parity cases and 385/385 integrated parity
cases pass. The 13-phase conversion is complete — workspace-app.jsx and
workspace-app-integrated.jsx are no longer referenced by any page.

### Added

- `src/pages/workspace/WorkspaceApp.vue` — the App root: screen state
  machine, guarded nav, store/league state, onboarding-tour wiring, SSO
  welcome, and the `__openMyCarts`/`__openSavedDesigns`/`__openTmPortal`
  window bridges (the no-deps React effect maps to mounted() + updated()).
- `src/pages/workspace/workspace-seeds.js` — WORKSPACE_CONFIG, makePrefill,
  makeSeedStores/makeSeededStores/makeArchivedStores, makeSampleLeagues, and
  the user-template localStorage persistence, verbatim.
- Vue entries: `workspace.html` + `src/workspace-main.js` (imports
  workspace-globals.js first so `window.__prodCats` seeds at startup).
- **Third-party integration fork**: `src/components/workspace/integration.js`
  (module flag; the integrated entry flips it before anything mounts),
  `vault/` folder (vault-shared.js with the `window.__vaultItems` seed +
  vaultSearch, PlatformVaultBody/Page/Overlay, VaultRowMenu, VaultModalShell),
  `products/marucci-catalog.js`, AddChannelsView + MarucciCatalogView
  (window-exported but unreferenced in the original — converted for
  completeness), `WorkspaceAppIntegrated.vue` + `workspace-seeds-integrated.js`
  (Lincoln High Marucci seller-of-record store, seller/entitledBrands on every
  store, Marucci/Victus product mixes), and entries
  `workspace-integrated.html` + `src/workspace-integrated-main.js`
  (integration-enable.js is the first import so module-scope seeds run in
  integrated mode).
- `tests/parity-workspace-integrated.mjs` — second parity harness extracting
  from workspace-app-integrated.jsx with the flag ON: the full 379-case
  battery re-verified against the fork plus 6 vault/intake cases (385 total).

### Changed

- **Cutover**: `Team Stores Workspace.dc.html` and
  `Team Stores Workspace - Third Party Integration.dc.html` now mount the Vue
  apps (`/src/workspace-main.js` / `/src/workspace-integrated-main.js`)
  instead of the DC-runtime React mount — implemented identically in both
  files per the project rule. Helmet (fonts + styles/main.css), the
  `ts-workspace` html class, and the bundler thumbnail are preserved.
- ~26 shared components gained integration-flag branches carrying the fork's
  real divergences: TeamStoresHeader (PRODUCT VAULT tab), ProductsListV2
  (multi-source columns/facets, Save to Vault, compact facet pills),
  pte-shared (isMultiSourceStore/pteSourceBadge/pteRestricted), ProductsTab
  (`window.__vaultDeployTarget` per-render registration, Marucci batch-brand
  default), Step3Products + AddProductsPage (Marucci Catalog + Product Vault
  intake tabs, vault-launch banner), CreateForm/WizardStepper/form-shared
  (`_fromVault` pre-completed Step 2), ConfigureProduct/ModalConfigSections
  (made-to-order notice gated on pteRestricted), ProductImagesView (Save to
  Product Vault), CatalogPolicySection copy, PendingOrdersList type chips,
  orders toolbar/table/drawer + Panel/RepPanel/StoreList/OverviewDashboard/
  Dashboard/FundraisingReport/TeamManagerMapping class-and-style variants,
  ControlDropdown/DateRangeControl icon-led buttons.
- The parity harness re-seeds `Math.random` identically before each side's
  render so seed-store revenue fallbacks match.
- vite.config.js optimizeDeps entries now include both workspace entries.

### Notes

- The integrated fork is one Vue codebase behind a runtime flag, not a second
  copy: fork-only markup differences (including real CSS-class divergences
  like wx-panel-3/6 and the wider order drawer) branch on `INTEGRATION.on`,
  which each entry sets before mount.
- Accepted no-op divergences (documented in NOTES-vue-conversion.md):
  StoreWorkspaceBar keeps the standard build's dead menu listener in both
  modes; buildWizardData always emits `_fromVault: false` on the standard
  build; WizardStepper's `preDone` badge logic is present but inert with the
  default `[]`.

## [1.18.0] — 2026-08-20

Workspace React → Vue conversion, phase 12 of 13: the Kickoff Checklist
(asset 27) and the asset-28a account/settings surfaces — My Account profile,
the Welcome SSO modal, Workspace Settings (Emails + Product Categories), and
the Team Manager Portal. 378/378 parity cases pass (19 new). Only the App
root (28b) remains. The running workspace app remains unchanged.

### Added

- `src/components/workspace/checklist/` — checklist-shared.js
  (CHECKLIST_STEPS, accents, deriveDone, localStorage persistence),
  StepCircle, StepRow, ChecklistLauncher, ChecklistCard, OnboardingChecklist
  (controller listening to the same tour:* CustomEvents the old tour used).
- `src/pages/workspace/AccountProfile.vue` (+ ACCOUNT_PROFILE/ACCOUNT_BRANDS
  named exports) with `settings/ProfileReadField.vue`;
  `modals/WelcomeSSOModal.vue` (brandGlyph expanded per call site).
- `src/components/workspace/settings/` — EmailsSection (+SYSTEM_EMAILS,
  window.__sysEmailState bridge), CategoriesSection (window.__prodCats
  bridge), and workspace-globals.js (module-scope __prodCats seeding, matching
  the React asset-28 module; the phase-13 app entry imports it).
- `src/pages/workspace/WorkspaceSettings.vue` + `TeamManagerPortal.vue`.

### Notes

- New finding (mustache-hazard family): a string literal containing `}}`
  (e.g. "{{placeholders}}") cannot sit inside a template interpolation — it
  lives in a data property instead.
- ProfileReadField's bare `dropdown`/`mono`/`required` attrs needed
  `type: Boolean` (the recurring bare-attribute rule).
- ChecklistCard's header carries the original's hardcoded rgb() gradient that
  overrides the accent-gradient entry in its style spread — the winning value
  is carried; StepRow's duplicate `gap` key likewise carries the later value.

## [1.17.0] — 2026-08-20

Workspace React → Vue conversion, phase 11 of 13: My Carts (asset 24) and
Saved Designs (asset 25) — the "Add From Cart" / "Add Saved Design" pickers.
359/359 parity cases pass (18 new). The running workspace app remains
unchanged.

### Added

- `src/components/workspace/carts/` — TeamBadge, TeamStoreSelect
  (floating-label store picker), AddCartToStoreModal, CartRow.
- `src/components/workspace/designs/` — JerseyFront/JerseyBack/
  ShortsFront/ShortsBack (unused SVG placeholders, converted for
  completeness), InlineDropdown, DesignField (element values via default
  slot), DesignActionButton (icon slot), AddDesignToStoreModal, DesignRow.
- `src/pages/workspace/MyCarts.vue` + `SavedDesigns.vue` (SAVED_DESIGNS is a
  named export for the phase-13 wiring).

### Notes

- Preserved as-is: MyCarts' unused `tab` state; SavedDesigns' `sort`/`filter`
  dropdowns that are never applied to the list, and its unused
  `storeTeamName` prop. DesignActionButton's unused `base` style const is
  not carried.

## [1.16.0] — 2026-08-20

Workspace React → Vue conversion, phase 10 of 13: the full Orders tab (asset
22 — tables, toolbars, detail drawer, pending containers, submit flow, demo
dataset), the deferred cross-store orders half of asset 13, and the Dashboard
shell + ManageStoreWorkspace + AddProductChoices/AddProductModal that were
waiting on OrdersTabV2. 341/341 parity cases pass (64 new). The running
workspace app remains unchanged.

### Added

- `src/components/workspace/orders/` (joins StoreTag + status-styles.js) —
  order-photos.js, orders-shared.js (sort/filter option lists + helpers),
  orders-columns.js (column defs as h()-vnode renderers + the RenderCell
  functional bridge), orders-dataset.js (makeOrdersDataset), cross-store.js
  (buildCrossStoreOrders), and SFCs: StatusBadge (+STATUS_DEFINITIONS),
  DueDateCell, JerseyMini, ShortsMini, BackpackMini, OrderThumb,
  ProductThumbPair, ProductCell, SegmentedControl, OrderSubTabs,
  OrdersSearchBar, ControlDropdown, DateRangeControl, ColumnOrganizer,
  AllOrdersToolbar, AllOrdersRichTable, AllOrdersBulkBar, AllOrdersPager,
  AllOrdersExperience (CSV export incl.), OrdersTable, OrdersRow, ReorderBadge,
  OrderTypeBadge, BlueLink, AllOrdersList, MinQuantityRing, PendingOrdersList,
  SummaryLine, SubmitOrderModal (+SUBMIT_UNIT_PRICE), the drawer cluster
  (OrderDetailDrawer, DrawerHeader/Crumbs/OrderView/Body/Actions,
  OrderSummaryCell, OrderViewItemStatus/Row, BigJersey, MetaRow,
  ProgressStepper, DeliveryBlock, RepBlock, PricingBlock), OrdersEmpty,
  OrdersTabV2, OrdersOverviewToolbar, CrossStorePending.
- `src/pages/workspace/OrdersOverview.vue` — cross-store Orders drill-down,
  `src/pages/workspace/Dashboard.vue` — the per-store dashboard shell (lifted
  org state, tab badges, launch modals, embedded + legacy layouts), and
  `src/pages/workspace/ManageStoreWorkspace.vue` (v-bind="$props" mirrors the
  React {...props} spread).
- `src/components/workspace/products/AddProductChoices.vue` +
  `AddProductModal.vue` (asset 19 leftovers).
- `src/components/workspace/settings/` — SectionSideNav, StoreSettingsNav,
  CatalogPolicySection (asset-28 leaves pulled forward; phase 12's
  WorkspaceSettings imports SectionSideNav).

### Notes

- React column-def `render(o, store)` element functions become h()-vnode
  functions consumed through a tiny functional `RenderCell` component — the
  column arrays stay plain data.
- Dead code documented, not carried: OrdersOverview's unused
  `matches`/`filteredAll`/`noData` locals; OrdersOverviewToolbar's `btn` and
  SubmitOrderModal's `subLabel` style consts; CatalogPolicySection's `card`
  const. Declared-unused props kept: ProductThumbPair's `store`/`variant`,
  BigJersey's `variant`.
- With this phase every asset except 24, 25, 27, 28a and the App root (28b)
  is converted.

## [1.15.0] — 2026-08-19

Workspace React → Vue conversion, phase 9 of 13: the products flow (asset
20), the bundle system (asset 21), asset 19's ProductsTab view router, and
the asset-28 PTE table/views pulled forward (ProductsListV2,
BatchDecorateView, ProductImagesView, ProductImageEditor, PteThumb,
ProductDeleteModal, isMultiSourceStore + the pte-* helper set). 277/277
parity cases pass (58 new). The running workspace app remains unchanged.

### Added

- `src/components/workspace/products/` — products-shared.js (PRODUCTS_GRID),
  pte-shared.js (PTE_C tokens, pteMeta/pteLockState/ptePriceText/…,
  isMultiSourceStore), bundle-shared.js (bundle pricing math), ie-shared.js
  (Image Editor fonts/views/colorway/zone helpers), and SFCs:
  ProductStatusBadge, ConfigureProduct, ProductsList, TeamsCell, ProductCard,
  KebabMenu, EditProductDrawer, DraftDocIcon, GlobeIcon, SuccessBanner,
  UnpublishWarningModal, BundleStackIcon, ProductMiniThumb, SettingPill,
  PickerCard, SelectedChip, BundleLockChip, BundlePriceSettings,
  BundleOptions, BundlePricingInsights, CreateBundleSection,
  SelectProductsModal, BundleThumbCollage, BundleEditBody, BulkInfoDot,
  BulkProfitField (+formatMoneyDisplay), BulkPricingModal, CircleDollarIcon,
  PteThumb, ProductDeleteModal, ProductsListV2, BatchDecorateView,
  ProductImagesView, ProductImageEditor, ProductsTab.
- `src/components/workspace/SubNavChips.vue` + `CountBadge.vue` — asset-22
  chrome leaves pulled forward (the Products/Orders/Settings tab pills);
  phase 10 imports them.

### Changed

- `settings/TMAccessSection.vue` — `seedTmInvites` is now a named export
  (pteHasActiveTM reads the same invite store).
- Harness: the piecemeal asset-20/21 leaf slices were replaced by the full
  asset 20+21 range, plus new slices for ProductsTab, SubNavChips, and the
  PTE region.

### Notes

- New conversion findings: React-element `product.thumbnail` values become
  plain `{photo, alt}` descriptors rendered via CatalogPhoto at consumer
  sites; CSS keyframes for mounted-only `<style>` injection must live in a
  data property (a template literal inside `{{ }}` dies on the CSS's own
  `}}`); vendor-prefixed style keys need the literal `"-webkit-…"` form
  (camelCase drops the leading dash in Vue SSR).
- Dead code documented, not carried: ProductsTab's unreachable final
  empty-state block and unused `showAdd`/`handleChoice`/`pteStagePending`;
  ProductCard's `settingColor`; ProductsListV2's `pillStyle`/`cntStyle`;
  ProductImageEditor's `imgStyle`/`sectionLabel`.
- Still deferred to phase 10: Dashboard shell, ManageStoreWorkspace,
  AddProductChoices/AddProductModal (need OrdersTabV2 from asset 22).
  CatalogPolicySection (asset 28) stays with phase 12.

## [1.14.0] — 2026-08-19

Workspace React → Vue conversion, phase 8b of 13: the rest of asset 19 — the
full roster system (manager strips, RosterTab, bank zones, the My Teams
canvas, roster home/detail views, the player table with its drawers and
share/upload modals, TeamManagerMapping), the per-team-code
OrderWindowScheduler, and the Settings tab's GeneralInfo cluster. 219/219
parity cases pass (91 new). The running workspace app remains unchanged.

### Added

- `src/components/workspace/roster/` — roster-org.js (org/bank/manager
  helpers + rHexToRgb/rTint), roster-csv.js (parse/validate CSV import),
  team-gear.js (table columns, sort options, Team Gear demo catalog),
  ow-shared.js (order-window tz/date helpers, seeds, status), manager-fields.js
  with MgrSrcBadge/ManagerFieldsGrid/AssignManagersModal/IconVan/
  RosterManagerStrip(+Editable) (written earlier in the phase), and SFCs:
  BankZonePlaceholder, BankConflictModal, BankZone, CanvasHandle,
  CanvasParentNode, CanvasTeamNode, CanvasAddTeamTile, CanvasPanelField,
  CanvasSwatches, CanvasCopyCode, CanvasConfirmModal, TeamCanvasView,
  RosterCrumbs, RosterBanner, RosterHome, RosterGroupCard, LooseRosterRow,
  RosterGroupDetail, TeamManagerLabel, GroupRosterRow, MenuItem,
  RosterRowMenu, RosterGroupRowMenu, RosterConfirmDeleteModal, RModalInput,
  RModalSelect, RModalFooter, RosterGroupModal, NewRosterModal,
  AddRosterModal, ShareLinkIcon, RosterInput, RosterCheckbox, RowMenu,
  PlayerEditRow, PlayerDrawer, TeamGearDrawer, ConfirmDeleteModal,
  RosterDangerConfirmModal, ShareTeamStoreModal, ShareRosterTemplateModal,
  UploadRosterModal, RosterPlayerTable, RosterTab, TeamManagerMapping,
  OWSegmented, OWDateTimeInput, OWReadCell, OWTzSelect, OWPill, OWBulkModal,
  OWGroupHeader, OrderWindowScheduler.
- `src/components/workspace/settings/` — GeneralInfo plus its leaves:
  DetailCard, DetailRow, DetailField, SettingsToggle, NumberSelectionCard,
  RepeatingCloseBlock, TMAccessSection (the last four are asset-28 leaves
  pulled forward; phase 12 imports them instead of reconverting).
- `src/components/workspace/orders/status-styles.js` — STATUS_STYLES pulled
  forward from asset 22 for the Team Gear drawer; phase 10 imports it.

### Changed

- `Checkbox.vue` — the `label` prop now also accepts a named slot (for the
  original's element labels, per the element-prop → slot convention).
- `AssignManagersModal.vue` — drafts now seed post-mount (mounted +
  non-immediate watch), matching React's render-then-effect order.

### Notes

- New conversion findings: React renders numeric `0` style values without a
  unit (so `0`, not `0px`); controlled native `<select>` renders `selected`
  on the matching option (no `value` attribute); bare boolean attributes need
  `type: Boolean` props; `//` comments break inline template handlers.
- Dead code documented, not carried: TeamCanvasView's unused
  `inputStyle`/`dangerBtn` consts, TeamGearDrawer's `lbl` const,
  TeamManagerMapping's unused `groupAssigned` locals, `_Unused_TabPlaceholder`.
- Preserved-original-behavior notes: RosterBanner's `onDelete` and
  LooseRosterRow's `onAssign` props are declared but unused, as in React.

## [1.13.0] — 2026-08-19

Workspace React → Vue conversion, phase 8a of 13: the Manage-Store workspace
chrome (asset 6 — absent from the original phase ledger, now covered) and the
dashboard's Reports tab + Add-Products flow from asset 19. 128/128 parity
cases pass (React-side internals are exposed to the harness via an appended
window-export, since asset 19 only exported Dashboard). The running workspace
app remains unchanged.

### Added

- `src/components/workspace/store-workspace/` — TeamEmblem, StatusDropdown,
  StoreSwitcher, StoreWorkspaceBar (unused menu state from the original not
  carried), StoreSideNav + WORKSPACE_NAV.
- `src/components/workspace/dashboard/` — rep-shared.js (REP/FR constants,
  formatters, buildProfit, rangePart, formatStoreDate), badges.js (localStorage
  tab-badge persistence), TabDot (rAF/timeout fade choreography), RepStatCard,
  RepPanel, TeamProfitChart, FundraisingReport (+ settings modal, preset date
  ranges), PayoutsTab, SelectApplicationSizeModal, EmptyTabState (Chart/Doc
  icons inlined), OrdersTabLegacy, FloatingActionBar, ChooseCustomizerModal
  (+ ACCESSIBLE_CUSTOMIZERS).
- `src/pages/workspace/AddProductsPage.vue` — the centralized Add-Products
  repository page (saved designs/carts/custom staging, per-item
  ConfirmSizesModal with roster assignment, the 4-step customize modal, and
  the sticky commit ribbon).

### Notes

- Dependency-honest re-scoping recorded in the ledger: asset 19's ProductsTab
  needs asset 20/21/28 pieces (→ phase 9); the Dashboard shell and
  ManageStoreWorkspace need OrdersTabV2 from asset 22 (→ phase 10); the
  roster system + order windows + GeneralInfo are phase 8b.

## [1.12.0] — 2026-08-19

Workspace React → Vue conversion, phase 7 of 13: the launch-store flow and
the Settings edit modals (assets 17–18). 112/112 parity cases pass. The
running workspace app remains unchanged.

### Added

- `src/components/workspace/launch/` — LaunchStoreModal, LaunchSuccessModal,
  ShareLinkRow (clipboard copy with the original's uncleaned 1600ms reset
  timer), StoreLogoChip, LiveStoreControls (store switcher + status pill),
  StatusOption.
- `src/components/workspace/settings-modals/` — EditModalShell, FieldLabelEG,
  DateInput, EditStoreDetailsModal (full branding/tax/contact form incl. the
  team-database import), EditStoreScheduleModal, EditDistributionModelModal,
  EditShippingTaxModal (shipName split/join preserved), eg-constants.js.
  Form state seeds post-mount and on reopen, matching the original
  render-then-effect order (SSR-verified).

### Notes

- Preserved original bug: LiveStoreControls' switcher click calls an
  undefined `setStatusOpen(false)` after toggling — the original threw the
  same way; kept verbatim with a comment (behavior preservation over cleanup).

## [1.11.0] — 2026-08-19

Workspace React → Vue conversion, phase 6 of 13 — the largest phase: the
entire create-store wizard, the quick-turn template system, and the
Customizer picker steps (assets 14 + 15 + 23, plus leaf dependency clusters
pulled forward from assets 18/19/20/21). 104/104 parity cases pass, including
full CreateForm renders and both TemplateWorkspace layouts. The running
workspace app remains unchanged.

### Added

- `src/components/workspace/wizard/` — wizard primitives (StepHeader,
  WizardPanel, ChoiceCard, CheckOptionCard, ToggleSwitch, WizardDate,
  WizardStepper, RadioDot, MultiSelectChips), contact channels, the team
  database modal, StoreTypeSelect, the roster-assign trio (RosterTreePanel,
  TeamAssignPrompt, RosterAssignField — dropdown + chips variants), saved-
  asset cards, EditProductModal, and step bodies Step1Basics (template-break
  guard, team import, tax), Step3Products (config/customize/edit/remove
  flows), Step4Compliance, Step5Design (+HeroThemeTile, StorePreview),
  Step6Review (+SummaryRowWiz, ReviewProducts); `wizard-shared.js` carries the
  constants (incl. STATE_TAX_RATES and asset-18's EG_STATES).
- `src/components/workspace/create-store/` — color/logo system
  (SelectTeamColorModal with the 50-color PROLOOK palette, ColorPickerPopup,
  ColorSwatches, LogoArt, HeartIcon, MyLogosModal, LogoDropZone with
  multi-root fragment template), Section, template system (template-shared.js
  with agnostify/blocks helpers, AgnosticBlockList, TplFlagPill,
  TplProductCard, TemplateSummaryCard), and form-shared.js
  (buildWizardData, PROLOOK_COLORS, readableInk).
- `src/components/workspace/product-config/` — the shared per-item config
  cluster pulled forward from assets 20/21: ConfirmSizesModal,
  ModalConfigSections, SizeRow, ProfitInput, InfoTooltip, BundleToggle,
  DefaultProductThumb, product-photos.js, application-sizes.js.
- `src/components/workspace/customizer/` + `src/pages/workspace/Customizer.vue`
  — asset 23 pulled forward from phase 11 (Step3Products renders its 4-step
  Customize-New-Product workflow): catalogs, GenderTabs, SportCard, and the
  sport-picker/product-picker/builder/review steps.
- `src/pages/workspace/{CreateForm,TemplateWorkspace,TemplateRepository}.vue`
  — the three flow screens; TemplateWorkspace expands the original's inline
  sub-renders across both sidebar and stacked layouts.
- `src/components/workspace/modals/{StoreTemplateInterstitial,CreateTemplateModal}.vue`
  and `roster-seeds.js` (asset-19 roster seeds; TeamAssignPrompt mutates
  STANDALONE_ROSTER_SEED exactly like the original). TextField gained
  prefix/suffix named slots (element-prop convention) with prop parity kept.

### Notes

- Dead code documented and not carried: TplBrandOverlay (never rendered).
- JSX-text escape quirk preserved: CustReviewStep renders a literal `·`
  because the original JSX text never processed it.

## [1.10.0] — 2026-08-19

Workspace React → Vue conversion, phase 5 of 13: the Overview dashboard.
89/89 parity cases pass, including the full live dashboard (KPIs, profit
chart, leaderboard, ordering windows, roster bank, frequently-visited shelf)
and the pre-first-store ghost variant. The running workspace app remains
unchanged.

### Added

- `src/components/workspace/overview/` — `StatCard.vue` (icon prop → slot,
  clickable-only hover), `RevenueScaleToggle.vue`, `RevenueChart.vue`
  (deterministic revenue series, $200-step axis, hover tooltips),
  `OrderingWindowRow.vue`, `TopSortHead.vue` (sortable leaderboard headers),
  `RosterBankRow.vue`, `Panel.vue` (right React-element prop → slot),
  `StoreScopeSelector.vue` (Set-based multi-select; outside-click listener
  registered only while open), `FrequentlyVisitedShelf.vue` (localStorage
  visit ranking, re-read on window focus), plus `ov.js` (constants +
  formatters + series builder) and `visits.js` (visit tracking incl.
  `recordStoreVisit`, which the App root calls at cutover).
- `src/pages/workspace/OverviewDashboard.vue` — both branches (live + ghost),
  with all KPI/window/bank/leaderboard derivations as computeds.
- `src/components/workspace/orders/StoreTag.vue` — leaf store-identity pill
  from asset 13's cross-store orders section.
- `src/components/workspace/roster-bank-seeds.js` + `IconBankInbox` in
  icons.js — asset-19 leaf dependencies (deterministic bulk-capture
  generator, Wasatch/Bayshore seeds) converted early because the Overview's
  Roster Bank consumes them.

### Notes

- The cross-store orders half of asset 13 (`OrdersOverview`,
  `CrossStorePending`, `OrdersOverviewToolbar`, `buildCrossStoreOrders`)
  depends on asset-22's order-table system and is deferred to phase 10 —
  recorded in the NOTES ledger.

## [1.9.0] — 2026-08-18

Workspace React → Vue conversion, phase 4 of 13 — the largest so far: the
league feature, store grids, and shared list toolbars (assets 9–12, 28
components, ~1,479 lines). 84/84 parity cases pass, including full StoreList
renders in top-level, league drill-down, group drill-down, and zero-state
modes. The running workspace app remains unchanged.

### Added

- `src/components/workspace/leagues/` — the league feature: 3-step
  `CreateLeagueModal.vue` (+ `LeagueStepper`, `StepBasic`, `StepStores`,
  `StepAccess`, `StoreSelectRow`, `GreenButton`, `SummaryRow`, `FieldLabel`,
  `HelpText`, `SectionHead`), `CreateGroupModal.vue` (+
  `GroupStoreSelectRow`), `LeaguePills.vue`, `LeagueCard.vue`, and the
  LeagueSettings pieces (`FloatingField`, `LeagueAvatar`, `RoleBadge`,
  `MemberMenu`, `AddManagerModal`, `SettingsCard`).
- `src/components/workspace/stores/` — `StoreCard.vue` (full + condensed
  variants; contextIcon React-element prop → named slot) and `GroupCard.vue`.
- `src/components/workspace/modals/{ArchiveStoreModal,RestoreStoreModal}.vue`.
- `src/components/workspace/{ToolbarMenu,ListToolbar,ListPageHeader}.vue` —
  the shared list-page toolbar system (functional dropdowns + legacy static
  variant) that later phases (Roster, Products, Orders) also consume.
- `src/pages/workspace/{StoreList,LeaguesGrid,LeagueSettings}.vue` — the three
  screens, with all derived filtering/sorting/scoping logic carried over as
  computeds and the drag-drop logo upload, member-role menus, and
  danger-zone confirm flows intact.

### Notes

- New conventions recorded: React setter props called with updater functions
  get dual-form setters; `autofocus` is normalizer-ignored (Vue focuses in
  mounted); browser globals like `URL` can't be used in Vue template
  expressions and live in methods.

## [1.8.0] — 2026-08-18

Workspace React → Vue conversion, phase 3 of 13: the no-access gate flow and
the small app-level modals. 63/63 parity cases pass (the harness now splices
React assets 1–8 + 16 around the unconverted middle). The running workspace
app remains unchanged.

### Added

- `src/pages/workspace/access/` — the asset-8 standalone screens:
  `FeatureGate.vue` (cinematic splash, embedded + standalone variants),
  `Crosshairs.vue` (the original's unused `tick` helper documented and not
  carried), `AccessApplyForm.vue` (the `field()` render helper expanded into
  explicit inputs sharing style/focus/blur methods; required-field validation
  intact), `AccessPending.vue`, and `StripeVerifying.vue` (1500ms check
  animation → 2400ms `onDone()` hand-off, timers cleaned on unmount).
- `src/components/workspace/modals/` — the asset-16 modals, first consumers of
  the phase-1 primitives: `SalesTaxModal.vue` (agreement checkbox resets on
  close), `CancelConfirmModal.vue`, `LoadingOverlay.vue` (bounce keyframes
  injected only while visible).

## [1.7.0] — 2026-08-18

Workspace React → Vue conversion, phase 2 of 13: navigation shells, the
Team Stores Portal, ProlookHome, and the empty state. 52/52 parity cases pass
(the harness now extracts React assets 1–7). The running workspace app remains
unchanged.

### Added

- `src/components/workspace/{UtilityBar,GlobalHeader,NavTabs,TeamStoresHeader,TeamStoresTabs}.vue`
  — asset-3/4 navigation chrome. Hover handlers that mutate
  `currentTarget.style` are carried over verbatim; unused-but-declared props
  (`cartCount`, `hideAccountCart`, `leagueCount`) stay declared.
- `src/pages/workspace/{ProlookHome,EmptyState}.vue` — asset-4/7 screens.
- `src/pages/workspace/portal/` — the asset-5 portal subtree:
  `TeamStoresPortal.vue` (composition + scroll-to-gateway via template ref
  replacing the original `gwRef` prop), `TspHero.vue` (both hero variants,
  headline presets, inline Display/exploreBtn helpers expanded in place),
  `TspGateway.vue`, `TspFeatures.vue`, `TspFeatureCard.vue` (icon
  React-element prop → named slot), `TspEyebrow.vue`, `tsp.js` (constants),
  and `useTspReveal.js` (the reveal hook as a composable — timer-based
  staggered reveal with the reduced-motion short-circuit preserved).

## [1.6.0] — 2026-08-18

Workspace React → Vue conversion, phase 1 of 13: the foundation unit (icon
set + shared UI primitives) now exists as Vue components with verified render
parity against the React originals. The running workspace app is unchanged —
`workspace-app.jsx` stays live and authoritative until the final cutover
phase. Plan and ledger: `NOTES-vue-conversion.md`.

### Added

- `src/components/workspace/icons.js` — Vue functional-component conversion of
  workspace asset 1 (Icon + 50 named icons, ProlookLogo, TeamCrest, BrandMark,
  CUSTOMIZER_BRANDS, getActiveBrand). ES module exports replace the original
  `Object.assign(window, …)` globals.
- `src/components/workspace/{Button,TextField,SelectField,PhoneField,Checkbox,Modal,Toast}.vue`
  — conversions of the asset-2 shared primitives. Callback props keep the
  original call contracts (`onChange(value)`, `onClose()`); numeric inline
  styles carry explicit px units (React auto-appended them, Vue does not);
  Modal/Toast keep their mounted-only `<style>` keyframe injection (the
  reduced-motion override and `toastIn`, which `.wx-toast-1` depends on).
- `tests/parity-workspace.mjs` — parity harness: renders the original React
  components (extracted from `workspace-app.jsx`, Babel-transformed) and the
  Vue conversions side by side and compares normalized DOM. 38/38 cases pass.
- Harness dependencies (react, react-dom, @babel/core, @babel/preset-react,
  parse5) and sass pinned as devDependencies.
- `NOTES-vue-conversion.md` — asset map, 13-phase ledger, and the conversion
  conventions later phases must follow.

## [1.5.0] — 2026-08-18

Removed the prototype presentation shell from the Team Stores Workspace,
applied identically to both `workspace-app.jsx` and
`workspace-app-integrated.jsx` (923 lines each). Application screens, logic,
styling, and data flow are unchanged — the same treatment the storefront got
in 1.3.0.

### Removed

- Tweaks panel system (former asset 0: `useTweaks`, `TweaksPanel`, `Tweak*`
  controls, the inline `twk-*` CSS, the `__edit_mode_*` host postMessage
  protocol, and the `window` exports), plus App's three `<TweaksPanel>` render
  blocks and the `/*EDITMODE*/` `TWEAK_DEFAULTS` block.
- "Frame overview" gallery (former asset 26: `OVERVIEW_FRAMES`, `OverviewGrid`,
  `FrameCard`) and its `#frame=` hash routing (`getFrameRoute`,
  `frameRoute`/`isFrameRoute`, and the frame-route state-hydration effect).
  `index.html#frame=<id>` deep links existed only to feed the gallery iframes
  and no longer do anything.
- Demo helpers reachable only from the removed tweak controls:
  `setStoreAccess`, `toggleSeed`, `clearAllData`, `seedDummyData`, `clearAll`,
  `startOnboardingDemo`, and the `window.__startOnboardingDemo` global.
- `.wx-overview-grid-*` / `.wx-frame-card-*` blocks in
  `styles/pages/_workspace-app.scss`; `main.css` recompiled.

### Changed

- Former tweak values are pinned as `WORKSPACE_CONFIG` with the previous
  defaults (`hasStoreAccess: true`, `bypassGate: false`, `zeroState: false`,
  `overviewEmpty: false`, checklist red/right, portal
  fulfillment/cinematic/manager/black, wizard red/30, `templateLayout:
  sidebar`, `ssoWelcome: true`, `ssoMultiBrand: false`, `ssoOriginBrand:
  "prolook"`), preserving app behavior. The unused `overviewMode` and
  `seedData` keys were dropped. `?brand=` / `?access=none` URL hand-offs from
  the landing page are untouched.
- Guards that referenced the removed frame/overview modes collapsed to their
  top-level values: the onboarding checklist runs on `tourRun`, the SSO
  welcome modal opens on `showWelcome`, and the no-access gate branch keys on
  screen alone.

## [1.4.0] — 2026-08-18

Converted the Team Stores Landing page (`Team Stores Landing.dc.html`) to
Vue 3. The original file is untouched; the Vue implementation lives in a new
`src/` tree with a Vite entry at `index.html`. Functionality, logic, UI, and
styling are unchanged — the DCLogic class component's state, `renderVals()`
derivations, auth-flow state machine, and navigation behavior are carried
over verbatim.

### Added

- `src/pages/TeamStoresLanding.vue` — the landing page as a Vue 3 Options-API
  SFC. `sc-if`/`sc-for` became `v-if`/`v-for`; `onClick`/`onInput` became
  `@click`/`@input`; `renderVals()` became the `vals` computed the template
  reads; `setState` is a shim over reactive data with React's object/updater
  semantics; `componentDidUpdate`'s welcome-modal re-arm became a
  `showWelcomeModal` watch; `autoFocus` became a local `v-autofocus`
  focus-on-mount directive. The editor tweak props (`signedIn`, `hasAccess`,
  `brandCustomizer`, `showDashboardPreview`, `showWelcomeModal`,
  `welcomeMultiBrand`) are Vue props with the original `data-props` defaults.
- Hover/focus styles from the DC runtime's `style-hover`/`style-focus`
  attributes reproduced 1:1 as `:hover`/`:focus` rules in the SFC's unscoped
  `<style>` block (they exist nowhere in `styles/`; the runtime injected them).
  The dark feature card, which had no hover in the original, is excluded via
  `:not(.tsl-feature--dark)`.
- `src/App.vue`, `src/main.js`, `index.html` (carries the original helmet
  stylesheet links and the `ts-landing` html class), `vite.config.js`
  (template asset URLs left untransformed so `assets/*.png` resolve at
  runtime exactly as before; dep scanner scoped to `index.html` so Vite
  ignores the `.dc.html` prototypes), `package.json` (Vue 3 + Vite),
  and `.gitignore` (`node_modules/`, `dist/`).

### Notes

- The `__bundler_thumbnail` template and `data-props` editor metadata are
  prototype-host artifacts with no runtime behavior and were not carried over.
- Verified: `vite build` passes and an SSR smoke test (17 assertions across
  signed-in/out, preview on/off, and welcome single/multi scenarios) passes.

## [1.3.0] — 2026-08-18

Removed the prototype presentation shell from the Team Store Storefront
(`Team Store Storefront.dc.html` / `storefront-app.jsx`). The storefront app
now mounts full-viewport with no device mockup, prototype toolbar, or tweaks
panel. Application screens, logic, styling, and data flow are unchanged.

### Removed

- Tweaks panel system (`useTweaks`, `TweaksPanel`, `Tweak*` controls, the
  `__edit_mode_*` host postMessage protocol, and the `/*EDITMODE*/` block) —
  former asset 1 of `storefront-app.jsx`.
- Mock desktop browser chrome (`ChromeWindow`, `ChromeTabBar`, `ChromeToolbar`,
  `ChromeTab`, `ChromeTrafficLights`) — former asset 2.
- Mock phone frame (`SFPhone`, `SFStatusIcons`), fit-to-viewport scaling stage
  (`SFStage`, `useFit`), prototype toolbar (`SFToolbar` — Workspace back link,
  Mobile/Desktop switcher, Restart), `SFStatusBridge`, and the `TOP_DARK`
  status-bar set.
- `styles/pages/_storefront-prototype.scss` (deleted) and its import in
  `styles/main.scss`; `main.css` recompiled.

### Changed

- `SFApp` is now a thin root: it renders `SFStoreProvider` + `SFFrameInner`
  directly. Layout mode is viewport-derived (`useViewportMode`: width ≥ 1024px
  → `desktop`, else `mobile`, live on resize) instead of the removed toolbar
  switcher.
- Former tweak values are pinned as `STORE_CONFIG` with the previous defaults
  (`viewer: parent`, `windowState: open`, `emphasis: spotlight`,
  `approvalRequired: false`, `bypassPassword: false`), preserving app behavior.
- `.sfx-frame-inner-1` (the app root mount) moved from the deleted prototype
  partial into `styles/pages/_storefront-app.scss`, now `position: fixed;
  inset: 0` so the app fills the viewport.

## [1.2.0] — 2026-08-10

SCSS scope refactor: dropped the `html` element from all `html.ts-*` selectors
and made the `.ts-*` page class the parent SCSS scope. Selector structure only —
no declarations, class names, HTML, or JavaScript changed.

### Changed

- All `html.ts-workspace .wx-* { … }` / `html.ts-storefront .sfx-* { … }` rules
  are now nested under a single `.ts-workspace { … }` / `.ts-storefront { … }`
  parent scope in `styles/pages/_workspace-app.scss`,
  `styles/pages/_storefront-app.scss`, and
  `styles/pages/_storefront-prototype.scss`. The `.ts-*` classes still sit on
  `<html>`, so every rule matches the same elements as before.
- Base rules in `styles/pages/_workspace.scss` (design tokens + page base),
  `styles/pages/_storefront.scss`, and `styles/_global.scss`
  (`html.ts-landing`) converted the same way.
- `styles/pages/_documentation.scss` nested under a single `.ts-docs { … }`
  parent scope as well. Its selectors never carried the `html.` prefix, so the
  compiled output is unchanged apart from blank-line formatting.
- **Specificity audit** (each selector drops from 0,2,1 to 0,2,0): verified no
  behavior change. The apps' runtime-injected utility rules are either
  single-class (0,1,0 — still outranked), keyframes, or the `twk-*` tweaks
  panel (never targeted by the SCSS). The stateful utilities that do reach
  (0,2,0) — `.sf-tap:active`, `.sf-press:active`, `.sf-card-hover:hover`,
  `.sf-link:hover`, `.sf-input:focus` — share no CSS property with any
  `sfx-*` rule on any element that carries both classes, so the new ties
  cannot flip a winner.
- Compiled `styles/main.css` verified: all 3,622 declaration-bearing rules are
  identical apart from the `html.` prefix removal. The only additions are
  empty comment-stub blocks (e.g. `.ts-workspace { /* BrandMark */ }`) that
  dart-sass emits for section comments now living inside the scope — they
  apply no styles.

## [1.1.0] — 2026-08-10

Production-ready SCSS cleanup. No visual changes — the compiled stylesheet was
verified rule-for-rule identical to v1.0.0 (same 3,622 rules, selectors, and
declarations; only source organization changed).

### Changed

- **Isolated prototype-specific styling** into a dedicated partial,
  `styles/pages/_storefront-prototype.scss`: mock desktop-browser chrome
  (`sfx-chrome-*`, `sfx-curve-*`), the mock phone frame (`sfx-phone-*`), the
  fit-to-viewport scaling stage (`sfx-stage-*`), the prototype toolbar and
  viewport mode toggle (`sfx-toolbar-*`, `sfx-seg-*`), the fixed stage
  background (`sfx-app-*`), and the frame mount (`sfx-frame-inner-*`).
  These selectors are still rendered by `storefront-app.jsx`, so their styles
  are preserved — but they now live behind a single documented `@use` in
  `styles/main.scss` that can be dropped when embedding the storefront in a
  real production page. `styles/pages/_storefront-app.scss` now contains only
  product-UI styles.
- Audited every class selector in the compiled CSS against all markup/scripts
  (`*.dc.html`, `storefront-app.jsx`, `workspace-app.jsx`,
  `workspace-app-integrated.jsx`, `support.js`): all 3,592 classes are
  referenced, so no selectors were removed. Workspace `toolbar`/`preview`/
  `phone` selectors (`wx-*`) were confirmed to be real product components
  (PhoneField, ListToolbar, StorePreview), not prototype chrome.

### Removed

- Stale, unreferenced build artifacts in `css/` (`app.css`, `main.css`,
  `team-stores-landing.css` and their source maps) — every page links
  `styles/main.css`, which remains the only compiled output.

## [1.0.0] — 2026-08-10

First versioned release of the Team Store MVP.

### Pages

- **Team Stores Landing** (`Team Stores Landing.dc.html`) — hero, dashboard mockup, features, FAQ, CTA band, plus auth/welcome modals.
- **Team Stores Workspace** (`Team Stores Workspace.dc.html` → `workspace-app.jsx`) — the standard workspace app.
- **Team Stores Workspace — Third Party Integration** (`Team Stores Workspace - Third Party Integration.dc.html` → `workspace-app-integrated.jsx`) — workspace variant with third-party integration; kept feature-identical with the standard workspace per project rules.
- **Team Store Storefront** (`Team Store Storefront.dc.html` → `storefront-app.jsx`) — customer-facing storefront.
- **Documentation** (`Documentation.dc.html`) — project documentation page.

### Styling architecture

- Refactored the original monolithic `team-stores-landing.scss` into a structured SCSS architecture (see `NOTES-scss-refactor.md` for full details):
  - `styles/components/` — buttons, modal shell, auth modal, welcome modal
  - `styles/layouts/` — page wrapper, header, footer
  - `styles/pages/` — landing, workspace, workspace-app, storefront, storefront-app, documentation
  - `styles/responsive/` — placeholder for future breakpoint overrides
  - `styles/_variables.scss`, `styles/_mixins.scss`, `styles/_global.scss` — shared tokens, mixins, and global styles
- Merged landing and workspace bundles into a single entry point: `styles/main.scss`, compiled to `styles/main.css` and linked by the landing page and both workspace pages. Page-specific base styles are scoped via a class on `<html>` (`ts-landing` / `ts-workspace`).
- Refactor verified rule-for-rule identical to the original compiled CSS (1:1 visual match, no selector renames).

### Build

```sh
npx sass styles/main.scss styles/main.css --no-source-map
```

Never edit compiled `.css` files by hand.
