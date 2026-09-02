<template>
  <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
    <circle :cx="size / 2" :cy="size / 2" :r="r" fill="none" :stroke="track" :stroke-width="strokeWidth" />
    <circle :cx="size / 2" :cy="size / 2" :r="r" fill="none" :stroke="color" :stroke-width="strokeWidth"
      :stroke-dasharray="`${dash} ${c - dash}`" :stroke-dashoffset="c * 0.25"
      :transform="`rotate(-90 ${size / 2} ${size / 2})`" stroke-linecap="round" />
  </svg>
</template>

<script>
// Vue conversion of MinQuantityRing (workspace asset 22).
export default {
  name: "WxMinQuantityRing",
  props: { pct: {}, size: { default: 36 }, strokeWidth: { default: 4 }, track: { default: "#f1d4d4" }, color: { default: "#e1251b" } },
  computed: {
    r() { return (this.size - this.strokeWidth) / 2; },
    c() { return 2 * Math.PI * this.r; },
    dash() { return this.c * (this.pct / 100); },
  },
};
</script>
