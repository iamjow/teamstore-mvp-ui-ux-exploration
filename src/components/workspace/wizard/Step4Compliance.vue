<template>
  <div>
    <StepHeader num="3" :accent="accent" title="Compliance &amp; Taxation"
      desc="Configure how sales tax is calculated and applied to buyers at checkout." />

    <WizardPanel label="Sales Tax Compliance Protocol" hint="Defines how tax is logged and applied to storefront buyers">
      <div class="wx-step3-products-5">
        <ChoiceCard v-for="m in TAX_MODES" :key="m.key" :accent="accent" :min-height="170"
          :active="data.taxMode === m.key"
          :on-select="() => set({ taxMode: m.key })"
          :title="m.title" :desc="m.desc">
          <template #icon><component :is="m.icon" :size="22" /></template>
        </ChoiceCard>
      </div>
      <div v-if="data.taxMode === 'flat'" class="wx-step4-compliance-1">
        <TextField label="Flat Tax Rate %" :value="data.flatTaxRate"
          :on-change="(v) => set({ flatTaxRate: v.replace(/[^0-9.]/g, '') })"
          :error="errors.flatTaxRate">
          <template #suffix><span class="wx-step1-basics-38">%</span></template>
        </TextField>
      </div>
      <div v-if="data.taxMode === 'exempt'" class="wx-step4-compliance-2">
        <IconShield :size="16" /> Tax-free checkout enabled — keep an exemption certificate on file for this program.
      </div>
    </WizardPanel>
  </div>
</template>

<script>
// Vue conversion of Step4Compliance (workspace asset 15).
import { TAX_MODES } from "./wizard-shared.js";
import { IconShield } from "../icons.js";
import StepHeader from "./StepHeader.vue";
import WizardPanel from "./WizardPanel.vue";
import ChoiceCard from "./ChoiceCard.vue";
import TextField from "../TextField.vue";

export default {
  name: "WxStep4Compliance",
  components: { IconShield, StepHeader, WizardPanel, ChoiceCard, TextField },
  props: { data: Object, set: Function, errors: Object, accent: {} },
  data() {
    return { TAX_MODES };
  },
};
</script>
