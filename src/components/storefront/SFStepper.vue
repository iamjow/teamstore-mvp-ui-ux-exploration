<template>
  <div class="sfx-stepper-1">
    <template v-for="(s, i) in steps" :key="s">
      <div class="sfx-filter-drawer-10">
        <span class="sf-display sfx-stepper-2" :style="{ background: step > i + 1 ? SF.covered : step === i + 1 ? SF.ink : SF.soft2, color: step > i + 1 || step === i + 1 ? '#fff' : SF.muted2 }"><IconCheck v-if="step > i + 1" :size="14" :stroke="3" /><template v-else>{{ i + 1 }}</template></span>
        <span class="sf-mono sf-up sfx-stepper-3" :style="{ color: step === i + 1 ? SF.ink : SF.muted }">{{ s }}</span>
      </div>
      <div v-if="i < steps.length - 1" :style="{ background: step > i + 1 ? SF.covered : SF.line }" class="sfx-stepper-4" />
    </template>
  </div>
</template>

<script>
// Vue conversion of SFStepper (storefront asset 13) — checkout stepper.
import { SF } from "./sf-shared.js";
import { IconCheck } from "./sf-icons.js";

export default {
  name: "SFStepper",
  components: { IconCheck },
  props: { step: {}, steps: { default: () => ["Shipping", "Payment", "Review"] } },
  data() {
    return { SF };
  },
};
</script>
