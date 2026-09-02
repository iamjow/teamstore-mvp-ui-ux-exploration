<template>
  <div v-if="S.cart.length === 0" class="sf-fade sfx-cart-1">
    <span class="sfx-cart-2"><IconCart :size="34" /></span>
    <div class="sf-display sfx-cart-3">Your cart is empty</div>
    <p class="sfx-cart-4">Add your team gear to get started.</p>
    <SFButton :on-click="() => S.go('collection', { category: null })">Start Shopping</SFButton>
  </div>
  <div v-else class="sf-fade sfx-product-detail-10">
    <div v-if="!desktop" class="sfx-cart-8"><h1 class="sf-display sfx-cart-9">Cart</h1><div class="sfx-bundle-detail-4">{{ S.cart.length }} item{{ S.cart.length > 1 ? "s" : "" }}</div></div>
    <div class="sfx-product-detail-11">
      <div v-if="desktop" class="sfx-cart-10">
        <h1 class="sf-display sfx-cart-11">Your Cart</h1>
        <div class="sfx-cart-12">
          <div>
            <div v-for="g in groups" :key="g.key" class="sfx-cart-5">
              <div v-if="g.label" class="sf-mono sf-up sfx-cart-6">
                <IconLayers :size="14" /> {{ g.label }}
              </div>
              <div class="sfx-cart-7">
                <div v-for="(i, n) in g.items" :key="i.uid" :style="{ borderTop: n ? `1px solid ${SF.line2}` : '0' }"><SFCartLine :i="i" :desktop="desktop" /></div>
              </div>
            </div>
          </div>
          <div class="sfx-cart-13">
            <SFOrderSummary :totals="S.cartTotals" cta :on-cta="() => S.go('checkout')" />
          </div>
        </div>
      </div>
      <div v-else class="sfx-cart-14">
        <div>
          <div v-for="g in groups" :key="g.key" class="sfx-cart-5">
            <div v-if="g.label" class="sf-mono sf-up sfx-cart-6">
              <IconLayers :size="14" /> {{ g.label }}
            </div>
            <div class="sfx-cart-7">
              <div v-for="(i, n) in g.items" :key="i.uid" :style="{ borderTop: n ? `1px solid ${SF.line2}` : '0' }"><SFCartLine :i="i" :desktop="desktop" /></div>
            </div>
          </div>
        </div>
        <div class="sfx-cart-15">
          <SFOrderSummary :totals="S.cartTotals" />
        </div>
      </div>
    </div>
    <SFAddBar v-if="!desktop">
      <div class="sfx-product-detail-7">
        <span class="sf-mono sf-up sfx-cart-16">Total</span>
        <span class="sf-display sfx-cart-17">${{ S.cartTotals.total.toFixed(2) }}</span>
      </div>
      <SFButton full size="lg" :on-click="() => S.go('checkout')">Checkout <IconArrowRight :size="18" /></SFButton>
    </SFAddBar>
  </div>
</template>

<script>
// Vue conversion of SFCart (storefront asset 12) — cart with line items
// grouped by bundle. The inline itemsCol element var is expanded per call
// site (desktop and mobile branches).
import { SF } from "./sf-shared.js";
import { IconCart, IconLayers, IconArrowRight } from "./sf-icons.js";
import SFCartLine from "./SFCartLine.vue";
import SFOrderSummary from "./SFOrderSummary.vue";
import SFAddBar from "./SFAddBar.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFCart",
  components: { IconCart, IconLayers, IconArrowRight, SFCartLine, SFOrderSummary, SFAddBar, SFButton },
  inject: { S: "sfStore" },
  data() {
    return { SF };
  },
  computed: {
    desktop() { return this.S.mode === "desktop"; },
    groups() {
      const groups = [];
      const idx = {};
      this.S.cart.forEach((i) => {
        const key = i.bundleId || i.uid;
        if (idx[key] == null) { idx[key] = groups.length; groups.push({ key, label: i.bundleLabel, items: [] }); }
        groups[idx[key]].items.push(i);
      });
      return groups;
    },
  },
};
</script>
