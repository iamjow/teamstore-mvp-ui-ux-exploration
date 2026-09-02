<template>
  <div v-if="S.cartModal" class="sfx-cart-modal-1">
    <div @click="close" class="sfx-cart-modal-2" />
    <div class="sfx-cart-modal-3">
      <div class="sfx-cart-modal-4" />
      <div class="sfx-cart-modal-5">
        <span class="sfx-cart-modal-6"><IconCheck :size="16" :stroke="3" /></span>
        <span class="sf-display sf-up sfx-cart-modal-7">Added to Cart</span>
      </div>
      <div class="sfx-cart-modal-8">
        <div v-for="i in S.cartModal.items" :key="i.uid" class="sfx-menu-drawer-5">
          <SFProductImg :src="i.img" :tone="i.tone" :label="i.name" :radius="9" ratio="1 / 1" pad="8%" :style="{ width: '56px', height: '56px', flexShrink: 0 }" />
          <div class="sfx-cart-modal-9">
            <div class="sf-display sfx-cart-modal-10">{{ i.name }}</div>
            <div v-if="i.playerLabel" class="sf-mono sf-up sfx-cart-modal-11">{{ i.playerLabel }}</div>
            <div class="sf-mono sfx-cart-modal-12">SIZE {{ i.size }} · QTY {{ i.qty }}{{ i.personalization && i.personalization.name ? " · " + i.personalization.name.toUpperCase() : "" }}</div>
            <div class="sfx-product-card-6"><SFBadge v-if="i.badge" :kind="i.badge" /></div>
          </div>
          <div class="sf-display sfx-cart-modal-13" :style="{ color: i.covered ? SF.covered : SF.ink }">{{ i.covered ? "$0.00" : "$" + (i.price * i.qty).toFixed(2) }}</div>
        </div>
      </div>
      <div class="sfx-cart-modal-14">
        <SFButton variant="primary" full :on-click="() => { close(); S.go('checkout'); }">Checkout</SFButton>
        <SFButton variant="light" full :on-click="() => { close(); S.go('cart'); }">View Cart</SFButton>
        <button class="sf-tap sfx-cart-modal-15" @click="close">Continue Shopping</button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFCartModal (storefront asset 7) — add-to-cart modal.
import { SF } from "./sf-shared.js";
import { IconCheck } from "./sf-icons.js";
import SFProductImg from "./SFProductImg.vue";
import SFBadge from "./SFBadge.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFCartModal",
  components: { IconCheck, SFProductImg, SFBadge, SFButton },
  inject: { S: "sfStore" },
  data() {
    return { SF };
  },
  methods: {
    close() { this.S.setCartModal(null); },
  },
};
</script>
