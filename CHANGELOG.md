# Changelog

All notable changes to the Team Store MVP are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
