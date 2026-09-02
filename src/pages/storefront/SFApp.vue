<template>
  <SFStoreProvider :viewer="STORE_CONFIG.viewer" :window-state="STORE_CONFIG.windowState" :emphasis="STORE_CONFIG.emphasis" :bypass-password="STORE_CONFIG.bypassPassword" :approval-required="STORE_CONFIG.approvalRequired" :mode="mode">
    <SFFrameInner />
  </SFStoreProvider>
</template>

<script>
// Vue conversion of SFApp (storefront asset 15) — root app. useViewportMode
// (viewport-derived mobile/desktop) becomes data + a resize listener.
import { STORE_CONFIG, DESKTOP_MIN_WIDTH } from "../../components/storefront/sf-app-shared.js";
import SFStoreProvider from "../../components/storefront/SFStoreProvider.vue";
import SFFrameInner from "../../components/storefront/SFFrameInner.vue";

export default {
  name: "SFApp",
  components: { SFStoreProvider, SFFrameInner },
  data() {
    return {
      STORE_CONFIG,
      mode: window.innerWidth >= DESKTOP_MIN_WIDTH ? "desktop" : "mobile",
    };
  },
  mounted() {
    this._onResize = () => { this.mode = window.innerWidth >= DESKTOP_MIN_WIDTH ? "desktop" : "mobile"; };
    window.addEventListener("resize", this._onResize);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this._onResize);
  },
};
</script>
