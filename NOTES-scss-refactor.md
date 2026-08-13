# Notes — Team Stores Landing SCSS refactor

Working notes from the session where `styles/team-stores-landing.scss` (single monolithic file)
was reorganized into a structured SCSS architecture. (Session date: 2026-08-04)

---

## 1. The task

Organize the extracted landing-page styles (originally all in `styles/team-stores-landing.scss`)
into this structure:

```
styles/
├── components/       # reusable UI styles
├── layouts/          # shared layout styles
├── pages/            # page-specific styles
├── responsive/       # responsive rules
├── _variables.scss   # repeated colors, spacing, typography, radii, shadows, transitions
├── _mixins.scss      # reusable mixins (only where they reduce duplication)
├── _global.scss      # base/global styles
└── app.scss          # entry point — imports all partials
```

### Organization guidelines

- Reusable UI styles → `components/`
- Shared layout styles → `layouts/`
- Page-specific styles → `pages/`
- Responsive rules → `responsive/`
- Extract repeated colors, spacing, typography, border-radius, shadows, transitions into `_variables.scss`
- Create mixins only when they reduce duplication without changing behavior
- Import all partials through `app.scss`

### Critical rules

- Maintain a **1:1 visual match** with the original implementation
- Preserve existing selector names whenever possible
- Do not over-refactor or rename classes unnecessarily
- Use SCSS nesting only where it improves readability without changing specificity/behavior
- Keep output clean, readable, production-ready

### Follow-up instruction

- Do **not** split page sections into separate files under `pages/` — merge them into a
  **single file**: `pages/_landing.scss`.

---

## 2. Final structure

```
styles/
├── components/
│   ├── _buttons.scss        # .tsl-btn-primary / .tsl-btn-secondary (shared CTAs)
│   ├── _modal.scss          # modal shell: overlay, dialog, close button
│   ├── _auth-modal.scss     # auth steps, fields, entity chooser, success state
│   └── _welcome-modal.scss  # welcome & primary brand modal
├── layouts/
│   ├── _page.scss           # .tsl-page wrapper
│   ├── _header.scss         # sticky top bar, brand, account/sign-in
│   └── _footer.scss
├── pages/
│   └── _landing.scss        # hero, dashboard mockup, features, FAQ, CTA band (in original order)
├── responsive/
│   └── _landing.scss        # intentionally empty — original CSS has no media queries
├── _variables.scss          # zinc scale, accents, semantic aliases, radii, font stack
├── _mixins.scss             # flex helpers, panel, btn-solid/outline, icon-btn
├── _global.scss             # resets, body, summary/details defaults, keyframes
├── app.scss                 # entry point
└── team-stores-landing.css  # compiled output (referenced by "Team Stores Landing.dc.html")
```

The old `styles/team-stores-landing.scss` monolith was **deleted** — its content lives
entirely in the partials above.

---

## 3. Build command

> **Update (2026-08-04, later session):** the landing and workspace bundles were merged
> into a single entry point. `styles/main.scss` is now the source of truth, compiled to
> `styles/main.css` and linked by the landing page and both workspace pages. Page-specific
> base styles are scoped by a class on `<html>` (`ts-landing` / `ts-workspace`); shared
> resets stay global. `app.scss` / `workspace.scss` and their compiled outputs were removed.
> Never edit the `.css` by hand.

```sh
npx sass styles/main.scss styles/main.css --no-source-map
```

---

## 4. Key decisions & conventions

- **Import order in `app.scss` mirrors the original monolith** so the CSS cascade is unchanged:
  global → layouts/page → layouts/header → components/buttons → pages/landing →
  layouts/footer → components/modal → components/auth-modal → components/welcome-modal →
  responsive/landing.
- **All selector names preserved** exactly as in the original; no renames.
- Partials consume tokens/mixins via `@use "../variables" as *;` and `@use "../mixins" as *;`
  (unnamespaced), so `$var` / `@include` usage reads the same as in the monolith and the
  compiled output is unchanged.
- The `$tsl-bars` data map (chart bar heights/fills) stays in `pages/_landing.scss` — it is
  page-specific data, not a global token.
- Keyframes (`tsModalIn`, `tsOverlayIn`, `tsCheckPop`, `tsRing`, `tsDraw`) live in
  `_global.scss` since keyframes are global by nature.
- `responsive/_landing.scss` is a documented placeholder: the original stylesheet defines
  **no media queries**, and inventing breakpoints would break the 1:1 rule. Add breakpoint
  overrides there as they are introduced.

---

## 5. Gotchas discovered (worth remembering)

1. **dart-sass hoists loud comments placed before `@use`** — a `/* ... */` comment above the
   `@use` lines in a partial gets duplicated ahead of other modules' output in the compiled CSS.
   Fix: always put `@use` lines first in every partial, section comment after them.
2. **Sass module namespace collision** — `@use "pages/landing"` and `@use "responsive/landing"`
   both default to the namespace `landing`. Fixed with an alias:
   `@use "responsive/landing" as responsive-landing;`
3. **Verification method**: compile to a scratch file and `diff` against the previous compiled
   CSS. The refactor was verified rule-for-rule identical — the only diffs were comment text
   and the shared-buttons block moving earlier in the file (safe: those class names are unique,
   so cascade/specificity are unaffected).

---

## 6. Scope note

This refactor applied **only** to the landing-page styles (`styles/`). Per project rules
(CLAUDE.md), changes to the Team Stores *workspace* apply to both workspace files —
but this task did not touch the workspace files.
