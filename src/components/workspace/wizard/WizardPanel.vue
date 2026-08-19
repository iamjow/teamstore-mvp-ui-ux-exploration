<template>
  <div class="wx-wizard-panel-1">
    <div v-if="label" class="wx-wizard-panel-2">
      <div class="wx-wizard-panel-3">{{ label }}</div>
      <div v-if="hint" class="wx-store-select-row-5">{{ hint }}</div>
    </div>
    <slot />
  </div>
</template>

<script>
// Vue conversion of WizardPanel (workspace asset 15) — white card panel with
// an uppercase eyebrow label. The `style` prop arrives via attr fallthrough.
export default {
  name: "WxWizardPanel",
  props: { label: {}, hint: {} },
};
</script>
