<template>
  <div class="wx-step-header-1">
    <div class="wx-step-header-2">
      <div class="wx-feature-gate-7">
        <span :style="{ background: accent }" class="wx-step-header-3">{{ num }}</span>
        <h2 class="wx-step-header-4">{{ title }}</h2>
      </div>
      <slot name="action" />
    </div>
    <p v-if="desc" class="wx-step-header-5">{{ desc }}</p>
  </div>
</template>

<script>
// Vue conversion of StepHeader (workspace asset 15) — numbered step heading.
// The `action` React-element prop is the "action" slot.
export default {
  name: "WxStepHeader",
  props: { num: {}, title: {}, desc: {}, accent: { default: "#e1251b" } },
};
</script>
