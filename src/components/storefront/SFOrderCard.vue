<template>
  <div class="sfx-card-1">
    <div class="sfx-order-card-1">
      <div>
        <div class="sf-display sfx-success-9">Order #{{ o.num }}</div>
        <div class="sf-mono sfx-order-card-2">{{ o.date }}</div>
      </div>
      <SFStatus :status="o.status" />
    </div>
    <div class="sfx-order-card-3">
      <div v-for="(i, n) in o.items" :key="n" :style="{ borderBottom: n < o.items.length - 1 ? `1px solid ${SF.line2}` : '0' }" class="sfx-checkout-15">
        <SFProductImg :src="i.img" :tone="i.tone" :label="i.name" ratio="1 / 1" :radius="9" pad="8%" :style="{ width: '48px', height: '48px', flexShrink: 0 }" />
        <div class="sfx-cart-modal-9">
          <div class="sfx-order-card-4">
            <span class="sf-display sfx-cart-modal-10">{{ i.name }}</span>
            <SFBadge v-if="i.badge" :kind="i.badge" />
          </div>
          <div class="sf-mono sfx-order-card-5">SIZE {{ i.size }} · QTY {{ i.qty }}{{ i.covered ? " · Covered by team fee" : "" }}</div>
        </div>
        <span class="sf-display sfx-cart-modal-13" :style="{ color: i.covered ? SF.covered : SF.ink }">{{ i.covered ? "$0.00" : "$" + i.price.toFixed(2) }}</span>
      </div>
    </div>
    <div class="sfx-order-card-6">
      <span class="sf-display sfx-player-kit-card-16">Total</span>
      <span class="sf-display sfx-order-card-7">${{ o.total.toFixed(2) }}</span>
    </div>
    <div class="sfx-collection-2">
      <SFButton variant="light" full size="sm" :on-click="onOpen">View Details</SFButton>
      <SFButton v-if="canCancel" variant="ghost" size="sm" :on-click="onCancel" :style="{ color: SF.cancel, border: `1.5px solid ${SF.line}` }">Request to Cancel</SFButton>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFOrderCard (storefront asset 14).
import { SF } from "./sf-shared.js";
import SFStatus from "./SFStatus.vue";
import SFProductImg from "./SFProductImg.vue";
import SFBadge from "./SFBadge.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFOrderCard",
  components: { SFStatus, SFProductImg, SFBadge, SFButton },
  props: { o: {}, onOpen: Function, onCancel: Function },
  data() {
    return { SF };
  },
  computed: {
    canCancel() { return this.o.status === "processing" && !this.o.cancelRequested; },
  },
};
</script>
