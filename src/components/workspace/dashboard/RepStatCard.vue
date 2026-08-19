<template>
  <div
    @click="onClick"
    :role="onClick ? 'button' : undefined"
    :title="onClick ? 'View orders' : undefined"
    :style="{ border: `1px solid ${REP_LINE}`, borderRadius: '12px', cursor: onClick ? 'pointer' : 'default' }" class="wx-rep-stat-card-1"
    @mouseenter="hoverIn" @mouseleave="hoverOut">
    <div class="wx-stat-card-2">
      <span :style="{ color: REP_MUTED }" class="wx-frequently-visited-shelf-4">{{ label }}</span>
      <span :style="{ color: REP_INK }" class="wx-stat-card-4"><slot name="icon" /></span>
    </div>
    <div :style="{ color: REP_INK }" class="wx-stat-card-5">{{ value }}</div>
    <div class="wx-stat-card-6">
      <span v-if="delta != null" :style="{ color: deltaDir === 'up' ? REP_GREEN : REP_RED }" class="wx-stat-card-7">
        <component :is="deltaDir === 'up' ? 'IconTrendUp' : 'IconTrendDown'" :size="15" /> {{ delta }}
      </span>
      <span :style="{ color: REP_MUTED }">{{ sub }}</span>
    </div>
  </div>
</template>

<script>
// Vue conversion of RepStatCard (workspace asset 19) — KPI summary card,
// identical anatomy to the Overview dashboard's StatCard.
import { REP_INK, REP_MUTED, REP_LINE, REP_RED, REP_GREEN } from "./rep-shared.js";
import { IconTrendUp, IconTrendDown } from "../icons.js";

export default {
  name: "WxRepStatCard",
  components: { IconTrendUp, IconTrendDown },
  props: { label: {}, value: {}, delta: {}, deltaDir: { default: "up" }, sub: {}, onClick: Function },
  data() {
    return { REP_INK, REP_MUTED, REP_LINE, REP_RED, REP_GREEN };
  },
  methods: {
    hoverIn(e) {
      if (!this.onClick) return;
      e.currentTarget.style.boxShadow = "0 4px 14px rgba(20,20,30,.08)";
      e.currentTarget.style.borderColor = "#c9c9cf";
    },
    hoverOut(e) {
      if (!this.onClick) return;
      e.currentTarget.style.boxShadow = "none";
      e.currentTarget.style.borderColor = REP_LINE;
    },
  },
};
</script>
