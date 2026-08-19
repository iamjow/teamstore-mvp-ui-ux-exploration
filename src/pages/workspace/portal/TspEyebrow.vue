<template>
  <div class="wx-tsp-eyebrow-1">
    <span :style="{ background: TSP_RED }" class="wx-tsp-eyebrow-2" />
    <span :style="{ color: light ? 'rgba(255,255,255,.82)' : TSP_MUTED }" class="wx-tsp-eyebrow-3">{{ label }}</span>
  </div>
</template>

<script>
// Vue conversion of TspEyebrow (workspace asset 5).
import { TSP_RED, TSP_MUTED } from "./tsp.js";

export default {
  name: "TspEyebrow",
  props: { label: {}, light: { type: Boolean, default: false } },
  data() {
    return { TSP_RED, TSP_MUTED };
  },
};
</script>
