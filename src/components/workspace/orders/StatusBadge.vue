<template>
  <div class="wx-status-badge-1">
    <span :style="{ background: s.bg, color: s.fg, border: `1px solid ${s.border}`, borderRadius: '999px' }" class="wx-status-badge-2">{{ s.label }}</span>
    <a v-if="tracking" href="#" @click.prevent class="wx-status-badge-3">{{ tracking }}</a>
  </div>
</template>

<script>
// Vue conversion of StatusBadge (workspace asset 22).
import { STATUS_STYLES } from "./status-styles.js";

export default {
  name: "WxStatusBadge",
  props: { status: {}, tracking: {} },
  computed: {
    s() { return STATUS_STYLES[this.status] || STATUS_STYLES["order-confirmed"]; },
  },
};
</script>
