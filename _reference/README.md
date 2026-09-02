# _reference/ — conversion verification kit

Nothing in this folder is needed for the application to run. These are the
ORIGINAL React / DC-runtime sources, preserved as the ground truth the parity
suites in `tests/` compare the Vue conversion against (895 cases across five
suites — run each with `node tests/parity-*.mjs` from the project root).

| File | Original of | Compared by |
|---|---|---|
| workspace-app.jsx | Team Stores Workspace | tests/parity-workspace.mjs |
| workspace-app-integrated.jsx | Third-Party Integration fork | tests/parity-workspace-integrated.mjs |
| storefront-app.jsx | Team Store Storefront | tests/parity-storefront.mjs |
| landing-app.html | Team Stores Landing | tests/parity-landing.mjs |
| documentation-app.html | Documentation | tests/parity-documentation.mjs |
| support.js | The DC prototype runtime — only used if you open the two .html references directly in a browser | (not used by the suites) |

The two .html references had their `<head>` stylesheet links adjusted to
`../styles/…` / `../_ds/…` so they still render when opened from this folder;
everything the harnesses compare (the `<x-dc>` body and inline controllers)
is byte-verbatim.

When the Vue app is trusted as the sole source of truth, this folder,
`tests/`, and the harness-only devDependencies (react, react-dom,
@babel/core, @babel/preset-react, parse5) can all be deleted together.
