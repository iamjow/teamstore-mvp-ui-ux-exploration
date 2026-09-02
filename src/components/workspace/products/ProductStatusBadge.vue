<template>
  <span :style="{ gap: sm ? '5px' : '6px', background: c.bg, color: c.ink, padding: sm ? '3px 9px' : '5px 11px', fontSize: sm ? '10px' : '11px', fontWeight: 800 }" class="wx-product-status-badge-1">
    <span :style="{ width: sm ? '5px' : '6px', height: sm ? '5px' : '6px', background: c.ink }" class="wx-product-status-badge-2" />
    {{ c.label }}
  </span>
</template>

<script>
// Vue conversion of ProductStatusBadge (workspace asset 20) — Draft / Ready
// status badge. A product is a "Draft" until its logo application sizes are
// confirmed; once they are, it becomes "Ready" to publish to parents.
export default {
  name: "WxProductStatusBadge",
  props: { ready: {}, size: { default: "md" } },
  computed: {
    sm() { return this.size === "sm"; },
    c() {
      return this.ready
        ? { bg: "#e7f5ed", ink: "#1f8a55", label: "READY" }
        : { bg: "#fff4e0", ink: "#b5760a", label: "DRAFT" };
    },
  },
};
</script>
