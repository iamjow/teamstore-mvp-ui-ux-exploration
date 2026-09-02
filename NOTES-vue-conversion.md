# Workspace React → Vue conversion — plan & ledger

Phased conversion of `workspace-app.jsx` (~22.5k lines after the 1.5.0
prototype-shell removal) into the existing Vue 3 + Vite project (`src/`).
One unit per session; every converted unit must pass the parity harness
before the next unit starts. The original React files stay untouched and
authoritative until the final cutover phase.

Scope note: conversion works from `workspace-app.jsx`. The third-party
variant (`workspace-app-integrated.jsx`) shares ~95% of its code; its deltas
were folded in at phase 13 behind the `integration.js` runtime flag — one Vue
codebase, two entries (`src/workspace-main.js` /
`src/workspace-integrated-main.js`). **CONVERSION COMPLETE (1.19.0)** — both
`.dc.html` workspace pages mount the Vue apps; the React .jsx files are
retained only as the parity-harness reference sources.

## Verification

```
node tests/parity-workspace.mjs             # standard build vs workspace-app.jsx
node tests/parity-workspace-integrated.mjs  # integrated fork vs workspace-app-integrated.jsx
```

Renders the ORIGINAL React components (extracted from workspace-app.jsx by
asset marker, Babel-transformed, react-dom/server) against the Vue conversions
(Vite SSR) and compares normalized DOM. Extend `CASES` (and the asset-marker
extraction range) as each unit converts. Interactive behavior (hover handlers,
timers, listeners) is preserved by line-level translation and code review —
SSR only proves markup parity.

## Conversion conventions (learned in unit 1 — follow these)

- **px units**: React auto-appends `px` to numeric inline-style values; Vue
  does not. Every numeric style value must become an explicit `"NNpx"` string
  (unitless CSS props like fontWeight/opacity/zIndex/flex stay numeric).
- **Function-prop contracts**: callbacks stay props (`onChange: Function`),
  keeping the original call signatures (`onChange(value)`, `onClose()`), NOT
  Vue emits — call sites convert mechanically in later phases.
- **`{...rest}` / trailing style merge** → Vue attr fallthrough on the root
  element (parent style/class/listeners land after the component's own).
- **Runtime `<style>` injection** (Modal keyframes + reduced-motion override,
  Toast keyframes) → `<component :is="'style'">` inside the template so the
  CSS exists only while mounted, exactly like React. Do NOT move these to SFC
  style blocks.
- **`Object.assign(window, {...})` cross-asset globals** → ES module exports.
- **React `useId`** → module-level counter (`wx-tf-N`); ids are excluded from
  parity comparison.
- **`autoFocus`** → focus in `mounted()`.
- **Effect-with-cleanup** → `watch` + `beforeUnmount`, keeping timer/listener
  cleanup identical (see Modal.vue, Toast.vue, SelectField.vue).
- **React-element props** (e.g. TspFeatureCard's `icon`) → named slots;
  dynamic icon components in data/computed render via `<component :is>`.
- **React refs passed as props** (TspGateway's `gwRef`) → parent template ref
  reading `$refs.x.$el`.
- **Unused-but-declared props** (GlobalHeader cartCount/hideAccountCart,
  TeamStoresTabs leagueCount, ProlookHome onShopTeamStores) stay declared.
- **Custom hooks** → composables (portal/useTspReveal.js), consumed via
  `setup()` alongside Options API.
- **React setter props called with updater functions** (StepStores'
  `setGroups(arr => …)`) → the parent's setter prop accepts both forms:
  `(v) => (x = typeof v === "function" ? v(x) : v)`.
- **`autofocus`**: React SSR renders the attribute, Vue conversions focus in
  `mounted()` — the parity normalizer ignores the attribute.
- **Browser globals in templates**: Vue template expressions can't reach
  non-whitelisted globals (e.g. `URL.createObjectURL`) — such handlers must be
  methods.
- **React fragment roots** → Vue multi-root templates (LogoDropZone) — never
  add a wrapper element, it changes flow layout.
- **JSX text does not process `\uXXXX` escapes** — such text renders the
  literal backslash sequence and must be carried verbatim (CustReviewStep).
- **Inline render helpers** (`brandingPanel(dense)`, `productGrid(ids)`,
  `Row`, `Toggle`, `UnitToggle`…) → expanded in place per call site, even when
  that duplicates template blocks (TemplateWorkspace's two layouts).
- **Asset-20/21/18/19 leaf clusters** already converted for phase 6 (see
  `product-config/`, `roster-seeds.js`, EG_STATES in wizard-shared) — phases
  8–10 must import these instead of reconverting, and their remaining line
  counts shrink accordingly.
- **Numeric `0` style values**: React renders them WITHOUT a unit (`margin-top:0`,
  `border:0`) — write `"0"`, not `"0px"`; nonzero numbers still get `px`.
- **Controlled native `<select>`**: React SSR emits `selected` on the matching
  `<option>` and no `value` attribute — bind `:selected` per option instead of
  `:value` on the select (RModalSelect, OWTzSelect).
- **Bare boolean attributes** (`danger`, `rail`, `auto-focus`) pass `""` unless
  the prop is declared `type: Boolean` — declare it.
- **Inline template handlers** cannot contain `//` comments or unescaped `"` —
  move multi-statement handlers to methods (RosterTab.deleteCurrentRoster).
- **Post-mount state seeding** (mounted + non-immediate watch) also applies to
  gate-driven modals (AssignManagersModal) — never `immediate: true`.
- **React-element `product.thumbnail`** → plain `{photo, alt}` descriptor set
  by the producer (ProductsTab/commitStaged) and rendered via `<CatalogPhoto>`
  at every consumer site (ConfigureProduct, ProductCard, EditProductDrawer,
  ProductMiniThumb, BundleThumbCollage, PteThumb) — never store vnodes in data.
- **Keyframes for mounted-only `<style>` injection** must live in a data
  property (`{{ kebabCss }}`) — a template literal inside `{{ }}` dies on the
  CSS's own `}}` (mustache terminates early).
- **Vendor-prefixed style keys** need the literal `"-webkit-appearance"` form
  in :style objects — camelCase `WebkitAppearance` loses the leading dash in
  Vue SSR while React keeps it.
- **Column-def render functions** (`render: (o, store) => <el>`): keep the
  column arrays as plain data with h()-vnode render fns and render them via
  the `RenderCell` functional component (orders-columns.js) — never store
  component instances or pre-built vnodes.
- **React `{...props}` spread onto a child component** (ManageStoreWorkspace →
  Dashboard) → `v-bind="$props"`.
- **The two-file React fork** → one Vue codebase + the `integration.js` module
  flag (`INTEGRATION.on`), set by each entry BEFORE mount via
  `integration-enable.js` as the FIRST import (so module-scope seeds like
  vault-shared's `window.__vaultItems` evaluate in the right mode). Components
  read the flag in `data()` as `INT` and branch markup/classes on it.
- **No-deps React effects** (re-run every render: `__openMyCarts`,
  `__vaultDeployTarget`) → register in `mounted()` AND `updated()`, delete in
  `beforeUnmount()`.
- **Accepted no-op divergences** (markup/behavior identical, code not
  duplicated): StoreWorkspaceBar keeps the standard build's dead menu state +
  outside-click listener in both modes; `buildWizardData` always emits
  `_fromVault: false` on the standard build; WizardStepper carries the
  integrated `preDone` logic, inert with its default `[]`.
- **Dead-code not carried** (post-cutover symbol audit, 2026-08-20 — defined
  in the React sources but referenced nowhere in either file): `Radio`
  (workspace-app.jsx:14368), `SmileIcon` (15312), and the integrated file's
  `vaultBtnGhost`/`vaultBtnDanger` style consts (the vault modal buttons use
  the extracted `wx-platform-vault-body-vault-btn-*` classes instead; only
  `vaultBtnInk` is live and is carried). Every other top-level symbol
  (673 standard / 685 integrated) has a Vue counterpart, and the parity
  extraction slices cover 100% of both files (only leading blank lines and
  the `window.App = App` mount line sit outside them).
- **Parity determinism**: both harnesses re-seed `Math.random` with the same
  LCG before each side's render (seed-store revenue fallbacks); the App-root
  case renders the initial overview screen only (deeper screens are covered by
  their own page-level cases).

## Asset map & phase ledger

| Phase | Assets | Lines | Contents | Status |
|---|---|---|---|---|
| 1 | 1, 2 | 335 | Icon set + brand utils; Button, TextField, SelectField, PhoneField, Checkbox, Modal, Toast | **DONE** — `src/components/workspace/` (icons.js + 7 SFCs), 38/38 parity |
| 2 | 3, 4, 5, 7 | 456 | UtilityBar/GlobalHeader/NavTabs/TeamStoresHeader; ProlookHome; TeamStoresPortal; EmptyState | **DONE** — nav shells in `src/components/workspace/`, screens in `src/pages/workspace/` (portal subtree in `portal/`), 52/52 parity |
| 3 | 8, 16 | 450 | FeatureGate/AccessApplyForm/AccessPending/StripeVerifying; SalesTax/Cancel/Loading modals | **DONE** — access flow in `src/pages/workspace/access/`, modals in `src/components/workspace/modals/`, 63/63 parity |
| 4 | 9, 10, 11, 12 | 1479 | Leagues (create modal, settings), StoreList/StoreCard, LeaguesGrid, toolbars | **DONE** — `leagues/` + `stores/` component folders, StoreList/LeaguesGrid/LeagueSettings pages, shared ToolbarMenu/ListToolbar/ListPageHeader, 84/84 parity |
| 5 | 13a | ~780 | OverviewDashboard (charts, KPI cards, ordering windows, roster bank, visited shelf) | **DONE** — `overview/` components + OverviewDashboard page + StoreTag + roster-bank-seeds.js/IconBankInbox (asset-19 leaf deps converted early), 89/89 parity |
| 6 | 14, 15, 23 (+leaf deps from 18/19/20/21) | ~4450 | Create-store wizard (CreateForm, Step1/3/4/5/6, wizard primitives, roster-assign trio), template system (TemplateWorkspace/Repository, CreateTemplateModal, interstitial), color/logo pickers, customizer steps (asset 23 pulled forward — Step3Products renders them), product-config cluster (ConfirmSizesModal/ModalConfigSections + leaves) | **DONE** — `wizard/`, `create-store/`, `customizer/`, `product-config/` component folders + 4 pages, 104/104 parity |
| 7 | 17, 18 | 562 | Launch flow modals; Settings edit modals | **DONE** — `launch/` + `settings-modals/` component folders, 112/112 parity. Edit modals seed form state post-mount (mounted + watch) matching React's render-then-effect order. LiveStoreControls preserves the original's setStatusOpen ReferenceError bug verbatim. |
| 8a | 6 + 19 (part) | ~1600 | Workspace chrome (asset 6 — was missing from the original ledger; ManageStoreWorkspace itself deferred with Dashboard), dashboard Reports tab (RepStatCard/RepPanel/TeamProfitChart/FundraisingReport+modal/PayoutsTab), TabDot+badges, legacy OrdersTab, EmptyTabState, FloatingActionBar, SelectApplicationSizeModal, AddProductsPage + ChooseCustomizerModal | **DONE** — `store-workspace/` + `dashboard/` folders, 128/128 parity |
| 8b | 19 (rest) | ~3600 | Roster system (RosterTab, bank zones, TeamCanvasView, roster home/groups/tables, PlayerDrawer, share/upload modals, TeamManagerMapping), OrderWindowScheduler + OW components, GeneralInfo + DetailCard/Row/Field, makeRosterOrg | **DONE** — `roster/` + `settings/` folders, 219/219 parity. Pulled forward: asset-22 STATUS_STYLES (`orders/status-styles.js` — phase 10 imports it) and asset-28 SettingsToggle/NumberSelectionCard/RepeatingCloseBlock/TMAccessSection (`settings/` — phase 12 imports them). |
| 8c | 19 (deferred) | ~900 | ProductsTab (**DONE with phase 9**), Dashboard shell + ManageStoreWorkspace + AddProductChoices/AddProductModal (**DONE with phase 10**) | **DONE** |
| 9 | 20, 21 (+ asset-28 PTE views, asset-22 SubNavChips/CountBadge) | 2808+~1100 | Products flow + bundles + ProductsTab + PTE table/views | **DONE** — `products/` folder (35 SFCs + 4 helper modules) + shared SubNavChips/CountBadge, 277/277 parity. Pulled forward: pte-shared.js incl. isMultiSourceStore (phase 10/12 import it); CatalogPolicySection stays with phase 12. |
| 10 | 22 + 13b (+ Dashboard/ManageStoreWorkspace/AddProduct* from 19/6, SectionSideNav/StoreSettingsNav/CatalogPolicySection from 28) | ~2230+~1000 | Orders tab (tables, drawer, pending containers, submit flow) + cross-store orders + Dashboard shell + ManageStoreWorkspace + AddProductChoices/AddProductModal | **DONE** — `orders/` folder (49 files) + Dashboard/ManageStoreWorkspace/OrdersOverview pages, 341/341 parity. Column-def `render` fns → h()-vnode fns consumed via the RenderCell functional bridge (orders-columns.js). |
| 11 | 24, 25 | ~645 | My Carts, Saved Designs (asset 23 already done in phase 6) | **DONE** — `carts/` + `designs/` folders + MyCarts/SavedDesigns pages, 359/359 parity |
| 12 | 27, 28a | ~1200 | Onboarding checklist; AccountProfile/WelcomeSSOModal; WorkspaceSettings (Emails/Categories); TeamManagerPortal | **DONE** — `checklist/` folder + AccountProfile/WorkspaceSettings/TeamManagerPortal pages + EmailsSection/CategoriesSection/ProfileReadField/WelcomeSSOModal, 378/378 parity. workspace-globals.js seeds window.__prodCats (phase-13 entry must import it). |
| 13 | 28b | ~1700 | App root state machine, workspace entry (`workspace.html`), integrated-file deltas, cutover | **DONE** — WorkspaceApp.vue + workspace-seeds.js; integrated fork via `integration.js` flag (WorkspaceAppIntegrated.vue, seeds-integrated, `vault/` folder, ~26 flag-gated component branches); both .dc.html files cut over to the Vue entries. 379/379 standard + 385/385 integrated parity (`tests/parity-workspace-integrated.mjs`). |

Dependency rule: later phases import earlier units. Within a phase, convert
bottom-up (leaf components first).

## File placement

- Reusable primitives/icons → `src/components/workspace/`
- Screen-level components → `src/pages/workspace/` (from phase 2 on)
- Live entries since the phase-13 cutover (the `.dc.html` filenames are the
  canonical URLs — cross-page navigation hardcodes them; the clean-named
  duplicates workspace.html/workspace-integrated.html/storefront.html were
  cutover scaffolding, removed at 1.22.2):
  `Team Stores Workspace.dc.html` → `src/workspace-main.js` → WorkspaceApp.vue;
  `Team Stores Workspace - Third Party Integration.dc.html` →
  `src/workspace-integrated-main.js` → WorkspaceAppIntegrated.vue. Both
  entries import `settings/workspace-globals.js` (window.__prodCats); the
  integrated entry imports `integration-enable.js` first.
