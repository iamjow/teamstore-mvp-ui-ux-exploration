<template>
  <div class="wx-owread-cell-1">
    <span :style="{ color: value ? '#0e0e10' : '#b81d14' }" class="wx-team-canvas-view-12">{{ value ? owFmtDate(value) : placeholder }}</span>
    <span v-if="value" class="wx-owread-cell-2">{{ owFmtTime(value) }}</span>
  </div>
</template>

<script>
// Vue conversion of OWReadCell (workspace asset 19).
import { owFmtDate, owFmtTime } from "./ow-shared.js";

export default {
  name: "WxOWReadCell",
  props: { value: {}, placeholder: {} },
  methods: { owFmtDate, owFmtTime },
};
</script>
