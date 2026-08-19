<template>
  <div>
    <div class="wx-revenue-chart-1">
      <!-- Y axis — every $200 -->
      <div class="wx-revenue-chart-2">
        <span v-for="i in ticks + 1" :key="i">{{ ovFmt(axisMax - (i - 1) * step) }}</span>
      </div>
      <!-- Plot -->
      <div :style="{ borderLeft: `1px solid ${OV_LINE}`, borderBottom: `1px solid ${OV_LINE}` }" class="wx-revenue-chart-3">
        <!-- grid -->
        <div v-for="i in ticks" :key="'g' + i" :style="{ top: `${((i - 1) / ticks) * 100}%` }" class="wx-revenue-chart-4" />
        <div :style="{ gap: denseX ? '6px' : '8px' }" class="wx-revenue-chart-5">
          <div v-for="(d, i) in data" :key="d.label + i" @mouseenter="hover = i" @mouseleave="hover = null"
            class="wx-revenue-chart-6">
            <div v-if="hover === i" :style="{ bottom: `calc(${(d.revenue / axisMax) * 100}% + 10px)`, background: OV_INK }" class="wx-revenue-chart-7">
              <div class="wx-revenue-chart-8">{{ d.label }}{{ d.current ? " · current" : "" }}</div>
              <div class="wx-revenue-chart-9">{{ "$" + d.revenue.toLocaleString("en-US") }}</div>
            </div>
            <div :style="{ maxWidth: denseX ? '22px' : '48px', height: `${(d.revenue / axisMax) * 100}%`, background: d.current ? OV_RED : OV_INK, opacity: hover === i ? 0.82 : 1 }" class="wx-revenue-chart-10" />
            <span :style="{ fontSize: denseX ? '9.5px' : '11px', color: d.current ? OV_INK : OV_MUTED, fontWeight: d.current ? 700 : 400 }" class="wx-revenue-chart-11">{{ d.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of RevenueChart (workspace asset 13) — bar chart over the
// deterministic revenue series, $200-increment axis, hover tooltips.
import { OV_INK, OV_MUTED, OV_LINE, OV_RED, ovFmt, buildRevenueSeries } from "./ov.js";

export default {
  name: "WxRevenueChart",
  props: {
    totalRevenue: { default: 0 },
    scale: { default: "month" },
  },
  data() {
    return { hover: null, OV_INK, OV_MUTED, OV_LINE, OV_RED };
  },
  computed: {
    data() {
      return buildRevenueSeries(this.totalRevenue, this.scale);
    },
    maxVal() {
      return Math.max(...this.data.map((d) => d.revenue), 1);
    },
    // $200 increments by default; widen (still in $200 multiples) when a
    // scale's values are large enough that a flat $200 step would flood the axis.
    step() {
      return 200 * Math.max(1, Math.ceil(this.maxVal / 200 / 6));
    },
    axisMax() {
      return Math.max(this.step, Math.ceil(this.maxVal / this.step) * this.step);
    },
    ticks() {
      return this.axisMax / this.step;
    },
    denseX() {
      return this.data.length > 12; // daily view — thin the bars/labels
    },
  },
  methods: { ovFmt },
};
</script>
