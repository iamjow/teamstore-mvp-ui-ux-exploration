<template>
  <div :style="{ border: `1px solid ${OV_LINE}`, borderRadius: '9px' }" class="wx-revenue-scale-toggle-1">
    <button
      v-for="s in scales"
      :key="s.key"
      @click="onChange(s.key)"
      :style="{ background: scale === s.key ? '#fff' : 'transparent', color: scale === s.key ? OV_INK : OV_MUTED, boxShadow: scale === s.key ? '0 1px 2px rgba(20,20,30,.10)' : 'none' }" class="wx-revenue-scale-toggle-2">
      {{ s.label }}
    </button>
  </div>
</template>

<script>
// Vue conversion of RevenueScaleToggle (workspace asset 13).
import { OV_INK, OV_MUTED, OV_LINE } from "./ov.js";

export default {
  name: "WxRevenueScaleToggle",
  props: { scale: {}, onChange: Function },
  data() {
    return {
      OV_INK, OV_MUTED, OV_LINE,
      scales: [
        { key: "day", label: "Day" },
        { key: "month", label: "Month" },
        { key: "year", label: "Year" },
      ],
    };
  },
};
</script>
