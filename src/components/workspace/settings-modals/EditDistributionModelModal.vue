<template>
  <EditModalShell :open="open" :on-close="onClose" title="EDIT STORE DISTRIBUTION MODEL" :width="620" :on-save="() => onSave({ distributionModel: model })">
    <div class="wx-access-apply-form-10">
      <ChoiceCard v-for="m in SHIPPING_MODELS" :key="m.key" :accent="accent" :min-height="104"
        :active="model === m.key"
        :on-select="() => (model = m.key)"
        :title="m.title" :desc="m.desc" :badge="m.badge">
        <template #icon><component :is="m.icon" :size="22" /></template>
      </ChoiceCard>
    </div>
    <div class="wx-edit-distribution-model-modal-1">
      Changing the distribution model updates how orders are grouped and shipped. Existing orders keep the model they were placed under.
    </div>
  </EditModalShell>
</template>

<script>
// Vue conversion of EditDistributionModelModal (workspace asset 18).
import { SHIPPING_MODELS } from "../wizard/wizard-shared.js";
import EditModalShell from "./EditModalShell.vue";
import ChoiceCard from "../wizard/ChoiceCard.vue";

export default {
  name: "WxEditDistributionModelModal",
  components: { EditModalShell, ChoiceCard },
  props: { open: Boolean, store: {}, onClose: Function, onSave: Function, accent: { default: "#e1251b" } },
  data() {
    return { model: "coach", SHIPPING_MODELS };
  },
  computed: {
    seedKey() {
      return [this.open, this.store.distributionModel];
    },
  },
  watch: {
    seedKey() {
      this.seed();
    },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      if (this.open) this.model = this.store.distributionModel || "coach";
    },
  },
};
</script>
