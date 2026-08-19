<template>
  <div class="wx-league-stepper-1">
    <template v-for="(label, i) in steps" :key="label">
      <div class="wx-league-stepper-2">
        <div :style="{ borderRadius: '50%', background: (step > i + 1 || step === i + 1) ? LEAGUE_GREEN : '#fff', border: `1.5px solid ${(step > i + 1 || step === i + 1) ? LEAGUE_GREEN : '#d4d4d8'}`, color: (step > i + 1 || step === i + 1) ? '#fff' : '#9a9aa1', boxShadow: step === i + 1 ? `0 0 0 4px ${LEAGUE_GREEN_SOFT}` : 'none' }" class="wx-league-stepper-3">
          <IconCheck v-if="step > i + 1" :size="15" :style="{ strokeWidth: 3 }" />
          <template v-else>{{ i + 1 }}</template>
        </div>
        <span :style="{ color: (step > i + 1 || step === i + 1) ? '#0e0e10' : '#9a9aa1' }" class="wx-league-stepper-4">{{ label }}</span>
      </div>
      <div v-if="i < steps.length - 1" :style="{ background: step > i + 1 ? LEAGUE_GREEN : '#e5e5e9' }" class="wx-league-stepper-5" />
    </template>
  </div>
</template>

<script>
// Vue conversion of LeagueStepper (workspace asset 9) — step indicator.
// (done = step > n, current = step === n, active = done || current, with
// n = i + 1, inlined in the bindings above.)
import { LEAGUE_GREEN, LEAGUE_GREEN_SOFT } from "./constants.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxLeagueStepper",
  components: { IconCheck },
  props: { step: {} },
  data() {
    return { steps: ["Basic Info", "Stores & Groups", "Access"], LEAGUE_GREEN, LEAGUE_GREEN_SOFT };
  },
};
</script>
