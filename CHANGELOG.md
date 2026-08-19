# Changelog

All notable changes to the Team Store MVP are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
