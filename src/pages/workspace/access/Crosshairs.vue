<template>
  <div aria-hidden="true" class="wx-crosshairs-1">
    <!-- faint frame border -->
    <div class="wx-crosshairs-2" />
    <div v-for="(pos, i) in corners" :key="i" :style="pos" class="wx-corner-1">
      <span :style="{ background: color }" class="wx-corner-2" />
      <span :style="{ background: color }" class="wx-corner-3" />
    </div>
  </div>
</template>

<script>
// Vue conversion of Crosshairs (workspace asset 8) — Olympiq-style thin grid +
// neon corner crosshairs framing the canvas. The original also defined a
// `tick` render helper that was never called; it is not carried over.
export default {
  name: "WxCrosshairs",
  props: { color: {} },
  data() {
    return {
      corners: [
        { left: "-8px", top: "-8px" },
        { right: "-8px", top: "-8px" },
        { left: "-8px", bottom: "-8px" },
        { right: "-8px", bottom: "-8px" },
      ],
    };
  },
};
</script>
