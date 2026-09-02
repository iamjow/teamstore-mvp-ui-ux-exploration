// Vue entry for the Team Store Storefront (replaces the DC-runtime mount of
// storefront-app.jsx's window.SFApp).
import { createApp } from "vue";
import SFApp from "./pages/storefront/SFApp.vue";

createApp(SFApp).mount("#app");
