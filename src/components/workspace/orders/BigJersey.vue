<template>
  <svg width="220" height="240" viewBox="0 0 220 240">
    <path d="M40 30 L72 14 L148 14 L180 30 L210 60 L188 84 L180 60 L180 220 L40 220 L40 60 L32 84 L10 60 Z"
      :fill="c1.toLowerCase() === '#ffffff' ? '#f1f1f3' : c1"
      :stroke="c2" stroke-width="2" stroke-linejoin="round" />
    <!-- neckline -->
    <path d="M72 14 Q110 36 148 14 L148 26 Q110 46 72 26 Z" :fill="c2" />
    <!-- shoulder stripes -->
    <rect x="50" y="36" width="50" height="6" :fill="c3" opacity=".95" transform="rotate(-12 75 39)" />
    <rect x="50" y="46" width="50" height="6" fill="#fff" opacity=".85" transform="rotate(-12 75 49)" />
    <rect x="50" y="56" width="50" height="6" :fill="c3" opacity=".95" transform="rotate(-12 75 59)" />
    <rect x="120" y="36" width="50" height="6" :fill="c3" opacity=".95" transform="rotate(12 145 39)" />
    <rect x="120" y="46" width="50" height="6" fill="#fff" opacity=".85" transform="rotate(12 145 49)" />
    <rect x="120" y="56" width="50" height="6" :fill="c3" opacity=".95" transform="rotate(12 145 59)" />
    <!-- label -->
    <text x="110" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800"
      :font-size="label && label.length <= 2 ? 70 : label && label.length < 6 ? 40 : 28"
      :fill="c3"
      class="wx-big-jersey-1">{{ label || "" }}</text>
  </svg>
</template>

<script>
// Vue conversion of BigJersey (workspace asset 22). `variant` is declared but
// unused in the original — kept declared.
export default {
  name: "WxBigJersey",
  props: { colors: {}, label: {}, variant: {} },
  computed: {
    c1() { return this.colors?.[0] || "#1d3a8a"; },
    c2() { return this.colors?.[1] || "#0e0e10"; },
    c3() { return this.colors?.[2] || "#f5b400"; },
  },
};
</script>
