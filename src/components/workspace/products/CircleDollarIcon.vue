<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" :stroke="color" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M14.5 9.5a2.2 2.2 0 0 0-2-1.5h-1a1.8 1.8 0 0 0 0 3.6h1.2a1.8 1.8 0 0 1 0 3.6H11.5a2.2 2.2 0 0 1-2-1.5" />
    <path d="M12 6.5v1.5M12 16v1.5" />
  </svg>
</template>

<script>
// Vue conversion of CircleDollarIcon (workspace asset 21).
export default {
  name: "WxCircleDollarIcon",
  props: { size: { default: 18 }, color: { default: "#9a9aa1" } },
};
</script>
