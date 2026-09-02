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
        <span :style="{ borderRadius: '50%', background: isDone(s, i) ? accent : i === current ? '#fff' : '#f1f1f3', color: isDone(s, i) ? '#fff' : i === current ? accent : '#9a9aa1', border: i === current ? `2px solid ${accent}` : isDone(s, i) ? 'none' : '1.5px solid #e5e5e9' }" class="wx-wizard-stepper-6">
          <IconCheck v-if="isDone(s, i)" :size="13" :style="{ strokeWidth: 3.4 }" />
          <template v-else>{{ i + 1 }}</template>
        </span>
        <span :style="{ fontSize: '12.5px', fontWeight: i === current || isDone(s, i) ? 800 : 600, color: i === current ? '#0e0e10' : isDone(s, i) ? '#0e0e10' : '#9a9aa1' }" class="wx-wizard-stepper-7">{{ s.label }}</span>
        <span v-if="isPre(s, i)" class="wx-wizard-stepper-8">PRE-LOADED · REVIEW OPTIONAL</span>
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of WizardStepper (workspace asset 15). preDone comes from
// the integrated fork's Vault-launch flow — with the default [] the rendering
// is identical to the standard build.
import { WIZARD_STEPS } from "./wizard-shared.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxWizardStepper",
  components: { IconCheck },
  props: {
    current: {}, maxReached: {}, onJump: Function,
    accent: { default: "#e1251b" },
    steps: { type: Array, default: () => WIZARD_STEPS },
    preDone: { type: Array, default: () => [] },
  },
  methods: {
    isPre(s, i) { return this.preDone.includes(s.key) && i !== this.current; },
    isDone(s, i) { return i < this.current || this.isPre(s, i); },
  },
};
</script>
