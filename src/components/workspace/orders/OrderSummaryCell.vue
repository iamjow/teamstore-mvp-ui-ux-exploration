<template>
  <div>
    <div class="wx-order-summary-cell-1">
      {{ label }}<IconInfo v-if="info" :size="14" :style="{ color: '#0e0e10' }" />
    </div>
    <div class="wx-order-summary-cell-2">{{ value || "—" }}</div>
  </div>
</template>

<script>
// Vue conversion of OrderSummaryCell (workspace asset 22).
import { IconInfo } from "../icons.js";

export default {
  name: "WxOrderSummaryCell",
  components: { IconInfo },
  props: { label: {}, value: {}, info: { type: Boolean, default: false } },
};
</script>
