<template>
  <div class="wx-submit-order-modal-17">
    <span :style="{ color: accent ? '#e1251b' : '#0e0e10' }" class="wx-summary-line-1">{{ label }}</span>
    <span :style="{ color: accent ? '#e1251b' : '#0e0e10' }" class="wx-summary-line-2">{{ value }}</span>
  </div>
</template>

<script>
// Vue conversion of SummaryLine (workspace asset 22).
export default {
  name: "WxSummaryLine",
  props: { label: {}, value: {}, accent: { type: Boolean, default: false } },
};
</script>
