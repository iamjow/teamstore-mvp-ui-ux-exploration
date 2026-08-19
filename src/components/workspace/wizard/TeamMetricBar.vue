<template>
  <div>
    <div class="wx-team-metric-bar-1">
      {{ label }}: <span class="wx-create-group-modal-12">{{ value }}</span>
    </div>
    <div class="wx-team-metric-bar-2">
      <div :style="{ width: `${pct}%`, background: color }" class="wx-team-metric-bar-3" />
    </div>
  </div>
</template>

<script>
// Vue conversion of TeamMetricBar (workspace asset 15) — labeled progress bar
// for the Mascot Traced / Master Reference metrics.
export default {
  name: "WxTeamMetricBar",
  props: { label: {}, value: {}, max: {}, color: {} },
  computed: {
    pct() {
      return Math.max(this.value > 0 ? 6 : 0, Math.min(100, (this.value / this.max) * 100));
    },
  },
};
</script>
