<template>
  <div
    @click="onClick"
    :role="onClick ? 'button' : undefined"
    :title="onClick ? 'View all orders' : undefined"
    :style="{ border: `1px solid ${OV_LINE}`, borderRadius: '12px', cursor: onClick ? 'pointer' : 'default' }" class="wx-stat-card-1"
    @mouseenter="hoverIn" @mouseleave="hoverOut">
    <div class="wx-stat-card-2">
      <span :style="{ color: OV_MUTED }" class="wx-stat-card-3">
        {{ label }}<IconChevronRight v-if="onClick" :size="13" :style="{ color: '#c4c4c8' }" />
      </span>
      <span :style="{ color: OV_INK }" class="wx-stat-card-4"><slot name="icon" /></span>
    </div>
    <div :style="{ color: OV_INK }" class="wx-stat-card-5">{{ value }}</div>
    <div class="wx-stat-card-6">
      <span v-if="delta != null" :style="{ color: deltaDir === 'up' ? OV_GREEN : OV_RED }" class="wx-stat-card-7">
        <component :is="deltaDir === 'up' ? 'IconTrendUp' : 'IconTrendDown'" :size="15" /> {{ delta }}
      </span>
      <span :style="{ color: OV_MUTED }">{{ sub }}</span>
    </div>
  </div>
</template>

<script>
// Vue conversion of StatCard (workspace asset 13). The icon React-element
// prop is the "icon" slot; hover styling applies only when clickable, like
// the original's conditional handlers.
import { OV_INK, OV_MUTED, OV_LINE, OV_RED, OV_GREEN } from "./ov.js";
import { IconChevronRight, IconTrendUp, IconTrendDown } from "../icons.js";

export default {
  name: "WxStatCard",
  components: { IconChevronRight, IconTrendUp, IconTrendDown },
  props: {
    label: {}, value: {}, delta: {},
    deltaDir: { default: "up" },
    sub: {}, onClick: Function,
  },
  data() {
    return { OV_INK, OV_MUTED, OV_LINE, OV_RED, OV_GREEN };
  },
  methods: {
    hoverIn(e) {
      if (!this.onClick) return;
      e.currentTarget.style.borderColor = "#c4c4c8";
      e.currentTarget.style.boxShadow = "0 6px 18px rgba(20,20,30,.07)";
      e.currentTarget.style.transform = "translateY(-1px)";
    },
    hoverOut(e) {
      if (!this.onClick) return;
      e.currentTarget.style.borderColor = OV_LINE;
      e.currentTarget.style.boxShadow = "none";
      e.currentTarget.style.transform = "none";
    },
  },
};
</script>
