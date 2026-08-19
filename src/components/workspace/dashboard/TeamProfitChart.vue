<template>
  <div class="wx-team-profit-chart-1">
    <!-- Y axis -->
    <div class="wx-team-profit-chart-2">
      <span v-for="i in ticks + 1" :key="i">{{ repFmtK((max * (ticks - (i - 1))) / ticks) }}</span>
    </div>
    <!-- Plot -->
    <div :style="{ borderLeft: `1px solid ${REP_LINE}`, borderBottom: `1px solid ${REP_LINE}` }" class="wx-revenue-chart-3">
      <div v-for="i in ticks" :key="'g' + i" :style="{ top: `${(i - 1) / ticks * 100}%` }" class="wx-revenue-chart-4" />
      <div class="wx-team-profit-chart-3">
        <div v-for="(d, i) in data" :key="d.month" @mouseenter="hover = i" @mouseleave="hover = null"
          class="wx-revenue-chart-6">
          <div v-if="hover === i" :style="{ bottom: `calc(${d.profit / max * 100}% + 10px)`, background: REP_INK }" class="wx-revenue-chart-7">
            <div class="wx-revenue-chart-8">{{ d.month }}{{ d.current ? " · current" : "" }}</div>
            <div class="wx-revenue-chart-9">{{ repFmt(d.profit) }}</div>
          </div>
          <div :style="{ height: `${d.profit / max * 100}%`, background: d.current ? REP_RED : REP_INK, opacity: hover === i ? 0.82 : 1 }" class="wx-team-profit-chart-4" />
          <span :style="{ fontSize: '11px', color: d.current ? REP_INK : REP_MUTED, fontWeight: d.current ? 700 : 400 }" class="wx-team-profit-chart-5">{{ d.month }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of TeamProfitChart (workspace asset 19) — vertical column
// bar chart, same construction as the Overview Revenue chart.
import { REP_INK, REP_MUTED, REP_LINE, REP_RED, repFmt, repFmtK } from "./rep-shared.js";

export default {
  name: "WxTeamProfitChart",
  props: { data: Array },
  data() {
    return { hover: null, ticks: 4, REP_INK, REP_MUTED, REP_LINE, REP_RED };
  },
  computed: {
    max() {
      return Math.max(...this.data.map((d) => d.profit), 1);
    },
  },
  methods: { repFmt, repFmtK },
};
</script>
