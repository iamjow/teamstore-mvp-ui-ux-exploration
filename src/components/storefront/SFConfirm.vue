<template>
  <div v-if="o" class="sf-fade sfx-confirm-1">
    <div :style="{ padding: desktop ? '48px 40px' : '40px 24px 30px' }" class="sfx-confirm-2">
      <div class="sfx-invite-3">
        <span class="sfx-confirm-3"><IconCheck :size="40" :stroke="2.6" /></span>
      </div>
      <h1 class="sf-display sfx-confirm-4">Order Confirmed!</h1>
      <p class="sfx-confirm-5">Thanks — your team gear is on the way to production.</p>
      <div class="sf-mono sf-up sfx-confirm-6">Order #{{ o.num }}</div>

      <div class="sfx-success-6">
        <div class="sfx-success-8">
          <span class="sfx-confirm-7"><IconTruck :size="21" /></span>
          <div>
            <div class="sf-display sfx-player-kit-card-16">Estimated delivery</div>
            <div class="sfx-confirm-8">Jul 2 – Jul 8, 2026 · ships to {{ o.ship.city }}, {{ o.ship.state }}</div>
          </div>
        </div>
        <div class="sfx-success-11">
          <div v-for="(i, n) in o.items" :key="n" class="sfx-confirm-9">
            <SFProductImg :src="i.img" :tone="i.tone" :label="i.name" ratio="1 / 1" :radius="8" pad="8%" :style="{ width: '44px', height: '44px', flexShrink: 0 }" />
            <div class="sfx-team-gear-card-11">
              <div class="sf-display sfx-filter-drawer-11">{{ i.name }}</div>
              <div class="sf-mono sfx-confirm-10">SIZE {{ i.size }} · QTY {{ i.qty }}</div>
            </div>
            <span class="sf-display sfx-confirm-11" :style="{ color: i.covered ? SF.covered : SF.ink }">{{ i.covered ? "$0.00" : "$" + (i.price * i.qty).toFixed(2) }}</span>
          </div>
          <div class="sfx-confirm-12">
            <span class="sf-display sfx-cart-line-6">Total</span>
            <span class="sf-display sfx-bundle-detail-8">${{ o.total.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <div v-if="o.pendingApproval" class="sfx-confirm-13">
        <span class="sfx-checkout-31"><IconClock :size="18" /></span>
        <span class="sfx-confirm-14"><strong>Awaiting team approval.</strong> This store reviews team-supplied orders — your rep will approve it before production starts. We'll email you when it's confirmed.</span>
      </div>
      <p class="sfx-confirm-15">
        We emailed a secure order link<template v-if="o.email"> to <strong class="sfx-filter-drawer-15">{{ o.email }}</strong></template> — use it any time to track, update, or cancel this order. No account needed.
      </p>
      <SFGuestAccountOffer v-if="o.items.some((i) => i.badge === 'required' || i.badge === 'supplied')" :email="o.email" />

      <div :style="{ flexDirection: desktop ? 'row' : 'column' }" class="sfx-confirm-16">
        <SFButton variant="primary" full :on-click="() => S.go('orders')">View Orders</SFButton>
        <SFButton variant="light" full :on-click="() => S.resetTo('home')">Continue Shopping</SFButton>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFConfirm (storefront asset 13) — order confirmation.
// React's render-time `if (!o) { resetTo("home"); return null; }` guard
// becomes a created() redirect + v-if.
import { SF } from "./sf-shared.js";
import { IconCheck, IconTruck, IconClock } from "./sf-icons.js";
import SFProductImg from "./SFProductImg.vue";
import SFGuestAccountOffer from "./SFGuestAccountOffer.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFConfirm",
  components: { IconCheck, IconTruck, IconClock, SFProductImg, SFGuestAccountOffer, SFButton },
  inject: { S: "sfStore" },
  data() {
    return { SF };
  },
  computed: {
    o() { return this.S.lastOrder; },
    desktop() { return this.S.mode === "desktop"; },
  },
  created() {
    if (!this.o) this.S.resetTo("home");
  },
};
</script>
