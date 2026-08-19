<template>
  <div :style="{ borderBottom: `1px solid ${OV_LINE}` }" class="wx-ordering-window-row-1">
    <div class="wx-ordering-window-row-2">
      <span :style="{ background: color }" class="wx-ordering-window-row-3">{{ mono }}</span>
      <div class="wx-manage-store-workspace-4">
        <div :style="{ color: OV_INK }" class="wx-ordering-window-row-4">{{ name }}</div>
        <div :style="{ color: OV_MUTED }" class="wx-ordering-window-row-5">{{ dayCount }} day window</div>
      </div>
      <span class="wx-ordering-window-row-6">{{ ovFmt(raised) }} raised</span>
    </div>
    <div class="wx-ordering-window-row-7">
      <div :style="{ width: `${pct}%` }" class="wx-ordering-window-row-8" />
    </div>
    <div class="wx-ordering-window-row-9">
      <span class="wx-ordering-window-row-10">{{ fmtWindowDate(startDate) }}</span>
      <span class="wx-ordering-window-row-10">{{ fmtWindowDate(endDate) }}</span>
    </div>
  </div>
</template>

<script>
// Vue conversion of OrderingWindowRow (workspace asset 13). The `id` and
// `daysLeft` props are absorbed (the caller spreads the whole window object;
// daysLeft only drives upstream sorting).
import { OV_INK, OV_MUTED, OV_LINE, ovFmt, fmtWindowDate } from "./ov.js";

export default {
  name: "WxOrderingWindowRow",
  props: { id: {}, name: {}, color: {}, mono: {}, daysLeft: {}, pct: {}, raised: {}, startDate: {}, endDate: {} },
  data() {
    return { OV_INK, OV_MUTED, OV_LINE };
  },
  computed: {
    dayCount() {
      return Math.max(Math.round((this.endDate - this.startDate) / 86400000), 1);
    },
  },
  methods: { ovFmt, fmtWindowDate },
};
</script>
