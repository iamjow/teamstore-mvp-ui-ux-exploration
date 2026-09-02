<template>
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
    <path d="M12 16 L44 16 L42 44 L31 44 L28 26 L25 44 L14 44 Z" :fill="fill" :stroke="c2" stroke-width="1.2" stroke-linejoin="round" />
    <path d="M14 18 L42 18" :stroke="c2" stroke-width=".8" opacity=".4" />
    <path d="M40 24 L42 40" :stroke="c2" stroke-width="2" opacity=".6" />
  </svg>
</template>

<script>
// Vue conversion of ShortsMini (workspace asset 22).
export default {
  name: "WxShortsMini",
  props: { colors: {} },
  computed: {
    c1() { return this.colors?.[0] || "#1d3a8a"; },
    c2() { return this.colors?.[1] || "#0e0e10"; },
    fill() { return this.c1.toLowerCase() === "#ffffff" || this.c1.toLowerCase() === "#fff" ? "#f1f1f3" : this.c1; },
  },
};
</script>
