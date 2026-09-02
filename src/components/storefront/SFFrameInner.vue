<template>
  <div class="sf-scope sfx-frame-inner-1">
    <SFGlobalStyle />
    <SFScreenShell />
    <SFMenuDrawer />
    <SFFilterDrawer />
    <SFCartModal />
    <SFToast />
  </div>
</template>

<script>
// Vue conversion of SFFrameInner (storefront asset 15) — scope + shell +
// overlays.
import SFGlobalStyle from "./SFGlobalStyle.vue";
import SFScreenShell from "./SFScreenShell.vue";
import SFMenuDrawer from "./SFMenuDrawer.vue";
import SFFilterDrawer from "./SFFilterDrawer.vue";
import SFCartModal from "./SFCartModal.vue";
import SFToast from "./SFToast.vue";

export default {
  name: "SFFrameInner",
  components: { SFGlobalStyle, SFScreenShell, SFMenuDrawer, SFFilterDrawer, SFCartModal, SFToast },
};
</script>
