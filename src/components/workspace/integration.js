// Third-party integration platform flag — the Vue counterpart of the
// workspace-app.jsx / workspace-app-integrated.jsx fork. The integrated entry
// (src/workspace-integrated-main.js) flips this ON before anything mounts;
// every fork-diverged component reads it at render/call time. Default OFF
// reproduces the standard (Prolook-only) build exactly.
export const INTEGRATION = { on: false };
export function setIntegratedMode(v) { INTEGRATION.on = !!v; }
