<template>
  <div>
    <SFSectionTitle :style="{ marginBottom: '12px' }">Order Summary</SFSectionTitle>
    <SFSummaryRow label="Subtotal" :value="`$${totals.subtotal.toFixed(2)}`" />
    <SFSummaryRow v-if="totals.contributions > 0" label="Team Contributions" :value="`–$${totals.contributions.toFixed(2)}`" accent />
    <SFSummaryRow label="Estimated Shipping" :value="totals.shipping ? `$${totals.shipping.toFixed(2)}` : 'Free'" />
    <SFSummaryRow label="Estimated Tax" :value="`$${totals.tax.toFixed(2)}`" />
    <div class="sfx-order-summary-1" />
    <SFSummaryRow label="Total" :value="`$${totals.total.toFixed(2)}`" strong />
    <SFButton v-if="cta" full size="lg" :on-click="onCta" :style="{ marginTop: '16px' }">{{ ctaLabel }} <IconArrowRight :size="18" /></SFButton>
  </div>
</template>

<script>
// Vue conversion of SFOrderSummary (storefront asset 12).
import { IconArrowRight } from "./sf-icons.js";
import SFSectionTitle from "./SFSectionTitle.vue";
import SFSummaryRow from "./SFSummaryRow.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFOrderSummary",
  components: { IconArrowRight, SFSectionTitle, SFSummaryRow, SFButton },
  props: { totals: {}, cta: { type: Boolean, default: false }, onCta: Function, ctaLabel: { default: "Checkout" } },
};
</script>
