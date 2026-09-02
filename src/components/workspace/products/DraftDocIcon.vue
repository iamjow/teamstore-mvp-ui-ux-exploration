<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none">
    <path d="M6 2.5h7.2L19 8.3V20.5a1.4 1.4 0 0 1-1.4 1.4H6a1.4 1.4 0 0 1-1.4-1.4V3.9A1.4 1.4 0 0 1 6 2.5Z" :fill="color" />
    <path d="M13 2.6V8.4h5.8" fill="none" :stroke="bg" stroke-width="1.6" stroke-linejoin="round" />
    <line x1="8.4" y1="12.4" x2="15.4" y2="12.4" :stroke="bg" stroke-width="1.7" stroke-linecap="round" />
    <line x1="8.4" y1="15.6" x2="15.4" y2="15.6" :stroke="bg" stroke-width="1.7" stroke-linecap="round" />
    <line x1="8.4" y1="18.8" x2="12.4" y2="18.8" :stroke="bg" stroke-width="1.7" stroke-linecap="round" />
  </svg>
</template>

<script>
// Vue conversion of DraftDocIcon (workspace asset 20) — filled document
// glyph; internal lines are knocked out in the pill's bg color.
export default {
  name: "WxDraftDocIcon",
  props: { size: { default: 22 }, color: { default: "currentColor" }, bg: { default: "#fff" } },
};
</script>
