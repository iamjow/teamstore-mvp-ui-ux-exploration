<template>
  <span :style="{ background: s.bg, color: s.color }" class="wx-role-badge-1">{{ role }}</span>
</template>

<script>
// Vue conversion of RoleBadge (workspace asset 10).
const LS_GREEN = "#1f9d55";
const MAP = {
  Owner: { bg: LS_GREEN, color: "#fff" },
  Admin: { bg: "#f1f1f3", color: "#3a3a40" },
  Manager: { bg: "#f1f1f3", color: "#3a3a40" },
  Viewer: { bg: "#f1f1f3", color: "#3a3a40" },
};

export default {
  name: "WxRoleBadge",
  props: { role: {} },
  computed: {
    s() {
      return MAP[this.role] || MAP.Manager;
    },
  },
};
</script>
