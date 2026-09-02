<template>
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
    <path d="M18 12 Q18 6 28 6 Q38 6 38 12" fill="none" :stroke="c2" stroke-width="1.6" />
    <rect x="12" y="14" width="32" height="34" rx="4" :fill="c1" :stroke="c2" stroke-width="1.2" />
    <rect x="18" y="26" width="20" height="14" rx="2" fill="#f1f1f3" :stroke="c2" stroke-width=".8" />
    <rect x="22" y="30" width="12" height="2" rx="1" :fill="c2" opacity=".4" />
  </svg>
</template>

<script>
// Vue conversion of BackpackMini (workspace asset 22).
export default {
  name: "WxBackpackMini",
  props: { colors: {} },
  computed: {
    c1() { return this.colors?.[0] || "#1d3a8a"; },
    c2() { return this.colors?.[1] || "#0e0e10"; },
  },
};
</script>
