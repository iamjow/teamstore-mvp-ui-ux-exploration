<template>
  <span :style="{ borderRadius: '50%', border: `1.5px solid ${on ? accent : '#cfcfd5'}` }" class="wx-radio-dot-1">
    <span v-if="on" :style="{ background: accent }" class="wx-radio-dot-2" />
  </span>
</template>

<script>
// Vue conversion of RadioDot (workspace asset 15) — small radio dot.
export default {
  name: "WxRadioDot",
  props: { on: Boolean, accent: { default: "#e1251b" } },
};
</script>
