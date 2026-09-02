// Vue entry for the Team Stores Workspace — Third Party Integration fork
// (replaces the DC-runtime mount of workspace-app-integrated.jsx's
// window.App). integration-enable.js must stay the FIRST import so every
// module evaluates in integrated mode; workspace-globals.js then seeds
// window.__prodCats exactly like the React file's module scope.
import "./components/workspace/integration-enable.js";
import "./components/workspace/settings/workspace-globals.js";
import { createApp } from "vue";
import WorkspaceAppIntegrated from "./pages/workspace/WorkspaceAppIntegrated.vue";

createApp(WorkspaceAppIntegrated).mount("#app");
