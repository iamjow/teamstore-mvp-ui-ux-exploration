<template>
  <div class="wx-wizard-stepper-1">
    <!-- progress track -->
    <div class="wx-wizard-stepper-2">
      <div :style="{ width: `${(current / (steps.length - 1)) * 100}%`, background: accent }" class="wx-wizard-stepper-3" />
    </div>
    <!-- step labels -->
    <div class="wx-wizard-stepper-4">
      <button
        v-for="(s, i) in steps"
        :key="s.key"
        type="button"
        :disabled="i > maxReached"
        @click="i <= maxReached && onJump(i)"
        :style="{ cursor: i <= maxReached ? 'pointer' : 'default' }" class="wx-wizard-stepper-5">
        <span :style="{ borderRadius: '50%', background: i < current ? accent : i === current ? '#fff' : '#f1f1f3', color: i < current ? '#fff' : i === current ? accent : '#9a9aa1', border: i === current ? `2px solid ${accent}` : i < current ? 'none' : '1.5px solid #e5e5e9' }" class="wx-wizard-stepper-6">
          <IconCheck v-if="i < current" :size="13" :style="{ strokeWidth: 3.4 }" />
          <template v-else>{{ i + 1 }}</template>
        </span>
        <span :style="{ fontSize: '12.5px', fontWeight: i === current || i < current ? 800 : 600, color: i === current ? '#0e0e10' : i < current ? '#0e0e10' : '#9a9aa1' }" class="wx-wizard-stepper-7">{{ s.label }}</span>
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of WizardStepper (workspace asset 15).
import { WIZARD_STEPS } from "./wizard-shared.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxWizardStepper",
  components: { IconCheck },
  props: {
    current: {}, maxReached: {}, onJump: Function,
    accent: { default: "#e1251b" },
    steps: { type: Array, default: () => WIZARD_STEPS },
  },
};
</script>
