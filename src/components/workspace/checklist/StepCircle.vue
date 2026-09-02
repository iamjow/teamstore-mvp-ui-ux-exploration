<template>
  <span :style="{ borderRadius: '50%', background: done ? accent.base : '#fff', border: done ? `1px solid ${accent.base}` : `2px solid ${hovered ? accent.base : '#cdcdd4'}`, transform: done ? 'scale(1)' : 'scale(1)', boxShadow: done ? `0 2px 6px ${accent.base}40` : 'none' }" class="wx-step-circle-1">
    <IconCheck v-if="done" :size="14" :style="{ strokeWidth: 3 }" />
  </span>
</template>

<script>
// Vue conversion of StepCircle (workspace asset 27).
import { IconCheck } from "../icons.js";

export default {
  name: "WxStepCircle",
  components: { IconCheck },
  props: { done: {}, accent: {}, hovered: {} },
};
</script>
