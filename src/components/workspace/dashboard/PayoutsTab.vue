<template>
  <div>
    <!-- KPI row — four uniform summary cards -->
    <div class="wx-overview-dashboard-7">
      <RepStatCard label="Total Revenue" :value="repFmt(revenue)" delta="12.4%" delta-dir="up" sub="vs last month">
        <template #icon><IconDollar :size="18" /></template>
      </RepStatCard>
      <RepStatCard label="Orders" :value="orders.toLocaleString()" delta="8.1%" delta-dir="up" sub="vs last month" :on-click="onViewAllOrders">
        <template #icon><IconReceipt :size="18" /></template>
      </RepStatCard>
      <RepStatCard label="Pending Orders" :value="pending.toLocaleString()" delta="4.6%" delta-dir="up" sub="vs last month" :on-click="onViewPendingOrders">
        <template #icon><IconClock :size="18" /></template>
      </RepStatCard>
      <RepStatCard label="Avg. Order Value" :value="repFmt(aov)" delta="3.2%" delta-dir="down" sub="vs last month">
        <template #icon><IconWallet :size="18" /></template>
      </RepStatCard>
    </div>

    <!-- Team Profit chart — full width -->
    <RepPanel title="Team Profit">
      <TeamProfitChart :data="profitData" />
    </RepPanel>

    <FundraisingReport v-if="store?.fundraisingEnabled !== false" :store="store" />
  </div>
</template>

<script>
// Vue conversion of PayoutsTab (workspace asset 19) — the Reports tab.
import { repFmt, buildProfit } from "./rep-shared.js";
import { IconDollar, IconReceipt, IconClock, IconWallet } from "../icons.js";
import RepStatCard from "./RepStatCard.vue";
import RepPanel from "./RepPanel.vue";
import TeamProfitChart from "./TeamProfitChart.vue";
import FundraisingReport from "./FundraisingReport.vue";

export default {
  name: "WxPayoutsTab",
  components: { IconDollar, IconReceipt, IconClock, IconWallet, RepStatCard, RepPanel, TeamProfitChart, FundraisingReport },
  props: { store: {}, onViewAllOrders: Function, onViewPendingOrders: Function },
  computed: {
    // available so the page reads consistently across stores.
    revenue() {
      return this.store?.revenue || 3810;
    },
    orders() {
      return Math.max(Math.round(this.revenue / 46), 1);
    },
    pending() {
      return Math.max(Math.round(this.orders * 0.17), 1);
    },
    aov() {
      return this.revenue / this.orders;
    },
    profitData() {
      return buildProfit(Math.round(this.revenue * 0.34));
    },
  },
  methods: { repFmt },
};
</script>
