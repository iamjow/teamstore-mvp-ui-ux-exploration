<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" :stroke="color" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 3 2.5 8 12 13l9.5-5L12 3z" />
    <path d="M2.5 12 12 17l9.5-5" />
    <path d="M2.5 16 12 21l9.5-5" />
  </svg>
</template>

<script>
// Vue conversion of BundleStackIcon (workspace asset 21) — stack-of-layers
// icon used in the header.
export default {
  name: "WxBundleStackIcon",
  props: { size: { default: 26 }, color: { default: "#0e0e10" } },
};
</script>
