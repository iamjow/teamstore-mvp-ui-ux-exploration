<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 7h9v9.5H9.5" />
    <path d="M15 10h3.2l2.3 3v3.5h-1.6" />
    <circle cx="11.2" cy="16.9" r="1.7" />
    <circle cx="17.2" cy="16.9" r="1.7" />
    <path d="M1.5 9.5h3.2M2.7 12.5h2.6M1.5 15.5h3.2" />
  </svg>
</template>

<script>
// Vue conversion of IconVan (workspace asset 19) — moving delivery van glyph.
// The style prop arrives via attr fallthrough.
export default {
  name: "WxIconVan",
  props: { size: { type: Number, default: 20 } },
};
</script>
