<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.4" :fill="color" />
    <g :stroke="bg" stroke-width="1.4" fill="none" stroke-linecap="round">
      <ellipse cx="12" cy="12" rx="3.9" ry="9.4" />
      <line x1="2.7" y1="12" x2="21.3" y2="12" />
      <path d="M4.2 7.6h15.6M4.2 16.4h15.6" />
    </g>
  </svg>
</template>

<script>
// Vue conversion of GlobeIcon (workspace asset 20) — filled globe glyph;
// meridian/parallels knocked out in the pill's bg color.
export default {
  name: "WxGlobeIcon",
  props: { size: { default: 22 }, color: { default: "currentColor" }, bg: { default: "#fff" } },
};
</script>
