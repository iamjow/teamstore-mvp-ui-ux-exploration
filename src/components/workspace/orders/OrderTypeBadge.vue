<template>
  <span :style="{ background: fan ? '#eef3fb' : '#f1f1f3', color: fan ? '#1e40af' : '#52525a' }" class="wx-order-type-badge-1">{{ fan ? "Fan" : "My Order" }}</span>
</template>

<script>
// Vue conversion of OrderTypeBadge (workspace asset 22) — distinguishes
// rep-placed ("My") vs fan-placed ("Fan") rows inside All Orders.
export default {
  name: "WxOrderTypeBadge",
  props: { type: {} },
  computed: {
    fan() { return this.type === "fan"; },
  },
};
</script>
