// Vue entry for the Team Stores Workspace (replaces the DC-runtime mount of
// workspace-app.jsx's window.App). workspace-globals.js runs first so the
// module-scope window.__prodCats seeding happens before any component reads
// it, matching the React file's module-scope execution order.
import "./components/workspace/settings/workspace-globals.js";
import { createApp } from "vue";
import WorkspaceApp from "./pages/workspace/WorkspaceApp.vue";

createApp(WorkspaceApp).mount("#app");
