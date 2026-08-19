<template>
  <span :style="{ background: active ? '#d8f5e3' : '#fdeecb', color: active ? '#1f7a44' : '#92670b' }" class="wx-status-dropdown-1">
    <span :style="{ background: active ? '#1f9d55' : '#e0a92b' }" class="wx-status-dropdown-2" />
    {{ active ? "Active" : "On Hold" }}
  </span>
</template>

<script>
// Vue conversion of StatusDropdown (workspace asset 6) — status pill.
export default {
  name: "WxStatusDropdown",
  props: { status: { default: "active" } },
  computed: {
    active() {
      return this.status !== "hold";
    },
  },
};
</script>
