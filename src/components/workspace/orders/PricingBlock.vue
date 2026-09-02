<template>
  <div v-if="!pricing" />
  <div v-else>
    <div class="wx-rep-block-1">Item Pricing</div>
    <div class="wx-step-stores-11">
      <div v-for="(l, i) in pricing.lines" :key="i" class="wx-pricing-block-1">
        <span>{{ l.label }} <span class="wx-create-group-modal-7">({{ l.detail }})</span></span>
        <span class="wx-pricing-block-2">${{ l.amount.toFixed(2) }}</span>
      </div>
      <template v-if="pricing.charges?.length > 0">
        <div class="wx-pricing-block-3">Production Charges</div>
        <div v-for="(l, i) in pricing.charges" :key="i" class="wx-pricing-block-1">
          <span>{{ l.label }} <span class="wx-create-group-modal-7">{{ l.detail ? `(${l.detail})` : "" }}</span></span>
          <span class="wx-orders-overview-1">${{ l.amount.toFixed(2) }}</span>
        </div>
      </template>
      <div class="wx-pricing-block-4">
        <span>Item Subtotal</span>
        <span class="wx-orders-overview-1">${{ pricing.subtotal.toFixed(2) }}</span>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of PricingBlock (workspace asset 22).
export default {
  name: "WxPricingBlock",
  props: { pricing: {} },
};
</script>
