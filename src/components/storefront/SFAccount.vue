<template>
  <div class="sf-fade sfx-product-detail-10">
    <div v-if="!desktop" class="sfx-account-1"><h1 class="sf-display sfx-cart-9">Account</h1></div>
    <div class="sfx-product-detail-11">
      <div :style="{ maxWidth: desktop ? '940px' : 'none', padding: desktop ? '32px 40px 50px' : '14px 20px 28px' }" class="sfx-pad-1">
        <h1 v-if="desktop" class="sf-display sfx-account-2">My Account</h1>
        <div class="sfx-cart-5"><SFAccountTabs :tab="tab" :set-tab="(t) => (tab = t)" /></div>
        <SFProfileBody v-if="tab === 'profile'" />
        <SFOrdersBody v-else :on-cancel="(o) => (cancelOrder = o)" />
      </div>
    </div>
    <SFCancelModal v-if="cancelOrder" :order="cancelOrder" :on-close="() => (cancelOrder = null)" />
  </div>
</template>

<script>
// Vue conversion of SFAccount (storefront asset 14) — Profile / Orders. The
// tab initializes once from the route (matching React's mount-time useState).
import SFAccountTabs from "./SFAccountTabs.vue";
import SFProfileBody from "./SFProfileBody.vue";
import SFOrdersBody from "./SFOrdersBody.vue";
import SFCancelModal from "./SFCancelModal.vue";

export default {
  name: "SFAccount",
  components: { SFAccountTabs, SFProfileBody, SFOrdersBody, SFCancelModal },
  inject: { S: "sfStore" },
  data() {
    return { tab: this.S.route.screen === "orders" ? "orders" : "profile", cancelOrder: null };
  },
  computed: {
    desktop() { return this.S.mode === "desktop"; },
  },
};
</script>
