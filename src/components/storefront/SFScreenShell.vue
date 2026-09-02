<template>
  <!-- desktop -->
  <div v-if="desktop" class="sfx-screen-shell-2">
    <SFDesktopHeader v-if="hasChrome" />
    <div class="sfx-screen-shell-3">
      <div v-if="isScroller" :class="`sf-scroll-${S.mode} sfx-screen-shell-1`"><component :is="screenComp" /></div>
      <component v-else :is="screenComp" />
    </div>
  </div>
  <!-- mobile: onboarding / pdp / bundle / confirm — own header, no bottom nav -->
  <div v-else-if="!hasChrome" class="sfx-screen-shell-2">
    <div v-if="isScroller" :class="`sf-scroll-${S.mode} sfx-screen-shell-1`"><component :is="screenComp" /></div>
    <component v-else :is="screenComp" />
  </div>
  <!-- mobile with chrome -->
  <div v-else class="sfx-screen-shell-2">
    <SFMobileHeader :leading="S.route.screen === 'home' ? 'menu' : 'back'" />
    <div class="sfx-screen-shell-3">
      <div v-if="isScroller" :class="`sf-scroll-${S.mode} sfx-screen-shell-1`"><component :is="screenComp" /></div>
      <component v-else :is="screenComp" />
    </div>
    <SFBottomNav />
  </div>
</template>

<script>
// Vue conversion of SFScreenShell (storefront asset 15) — header + content +
// bottom nav per mode. routeScreen's switch becomes a component map; no :key
// is used, so a screen component stays mounted across same-screen param
// changes exactly like React's non-keyed elements.
import { SCROLLER, APP_CHROME } from "./sf-app-shared.js";
import SFDesktopHeader from "./SFDesktopHeader.vue";
import SFMobileHeader from "./SFMobileHeader.vue";
import SFBottomNav from "./SFBottomNav.vue";
import SFInvite from "./SFInvite.vue";
import SFCreate from "./SFCreate.vue";
import SFSignIn from "./SFSignIn.vue";
import SFSuccess from "./SFSuccess.vue";
import SFHome from "./SFHome.vue";
import SFCollection from "./SFCollection.vue";
import SFProductDetail from "./SFProductDetail.vue";
import SFBundleDetail from "./SFBundleDetail.vue";
import SFCart from "./SFCart.vue";
import SFCheckout from "./SFCheckout.vue";
import SFConfirm from "./SFConfirm.vue";
import SFAccount from "./SFAccount.vue";
import SFOrderDetail from "./SFOrderDetail.vue";

const SCREENS = {
  invite: SFInvite,
  create: SFCreate,
  signin: SFSignIn,
  success: SFSuccess,
  home: SFHome,
  collection: SFCollection,
  pdp: SFProductDetail,
  bundle: SFBundleDetail,
  cart: SFCart,
  checkout: SFCheckout,
  confirm: SFConfirm,
  profile: SFAccount,
  account: SFAccount,
  orders: SFAccount,
  orderDetail: SFOrderDetail,
};

export default {
  name: "SFScreenShell",
  components: { SFDesktopHeader, SFMobileHeader, SFBottomNav },
  inject: { S: "sfStore" },
  computed: {
    screenComp() { return SCREENS[this.S.route.screen] || SFHome; },
    desktop() { return this.S.mode === "desktop"; },
    isScroller() { return SCROLLER.has(this.S.route.screen); },
    hasChrome() {
      const screen = this.S.route.screen === "profile" ? "account" : this.S.route.screen;
      return APP_CHROME.has(screen) || (this.S.route.screen === "profile");
    },
  },
};
</script>
