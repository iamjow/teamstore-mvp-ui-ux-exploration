<template>
  <span class="sf-mono sfx-status-1" :style="{ background: m.bg, color: m.c }">{{ m.label }}</span>
</template>

<script>
// Vue conversion of SFStatus (storefront asset 3) — order status pill. The
// caller's style prop arrives via attr fallthrough.
import { SF } from "./sf-shared.js";

const map = {
  processing: { c: SF.processing, bg: SF.processingBg, label: "Processing" },
  "in-production": { c: SF.production, bg: SF.productionBg, label: "In Production" },
  shipped: { c: SF.shipped, bg: SF.shippedBg, label: "Shipped" },
  delivered: { c: SF.delivered, bg: SF.deliveredBg, label: "Delivered" },
  cancel: { c: SF.cancel, bg: SF.cancelBg, label: "Cancellation Requested" },
};

export default {
  name: "SFStatus",
  props: { status: {} },
  computed: {
    m() { return map[this.status] || map.processing; },
  },
};
</script>
