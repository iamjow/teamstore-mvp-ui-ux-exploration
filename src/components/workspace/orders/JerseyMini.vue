<template>
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
    <!-- jersey silhouette -->
    <path d="M16 12 L22 8 L34 8 L40 12 L46 18 L42 22 L40 18 L40 46 L16 46 L16 18 L14 22 L10 18 Z"
      :fill="c1.toLowerCase() === '#ffffff' || c1.toLowerCase() === '#fff' ? '#f1f1f3' : c1"
      :stroke="trim" stroke-width="1.2" stroke-linejoin="round" />
    <!-- neckline -->
    <path :d="variant === 'back'
      ? 'M22 8 Q28 12 34 8 L34 11 Q28 13 22 11 Z'
      : 'M22 8 Q28 14 34 8 L34 11 Q28 18 22 11 Z'"
      :fill="c3" :stroke="trim" stroke-width="1" />
    <!-- shoulder stripes -->
    <path d="M16 13 L22 11 L22 14 L16 16 Z" :fill="c2" opacity=".85" />
    <path d="M40 13 L34 11 L34 14 L40 16 Z" :fill="c2" opacity=".85" />
    <!-- label (number or "BEARS") -->
    <text x="28" :y="variant === 'back' ? 34 : 30" text-anchor="middle"
      font-family="JetBrains Mono, monospace" font-weight="800"
      :font-size="label && label.length <= 2 ? 14 : 8"
      :fill="c3">{{ label || "" }}</text>
  </svg>
</template>

<script>
// Vue conversion of JerseyMini (workspace asset 22) — abstract jersey
// silhouette colored from the store palette.
export default {
  name: "WxJerseyMini",
  props: { colors: {}, label: {}, variant: { default: "front" } },
  computed: {
    c1() { return this.colors?.[0] || "#1d3a8a"; },
    c2() { return this.colors?.[1] || "#0e0e10"; },
    c3() { return this.colors?.[2] || "#ffffff"; },
    trim() { return this.c1.toLowerCase() === "#ffffff" || this.c1.toLowerCase() === "#fff" ? this.c2 : this.c1; },
  },
};
</script>
