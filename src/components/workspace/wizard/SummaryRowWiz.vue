<template>
  <div :style="{ borderBottom: last ? 'none' : '1px solid #ececf0' }" class="wx-summary-row-wiz-1">
    <span class="wx-summary-row-wiz-2">{{ label }}</span>
    <span :style="{ fontSize: '14px', fontWeight: 700, color: accent || '#0e0e10', fontFamily: mono ? 'JetBrains Mono, monospace' : 'inherit' }" class="wx-summary-row-wiz-3">{{ value }}</span>
  </div>
</template>

<script>
// Vue conversion of SummaryRowWiz (workspace asset 15).
export default {
  name: "WxSummaryRowWiz",
  props: { label: {}, value: {}, mono: Boolean, accent: {}, last: Boolean },
};
</script>
