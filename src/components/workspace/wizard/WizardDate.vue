<template>
  <div class="wx-text-field-1">
    <div :style="{ border: `1px solid ${error ? '#b81d14' : focus ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '4px' }" class="wx-wizard-date-1">
      <label :style="{ color: error ? '#b81d14' : focus ? '#0e0e10' : '#6b6b72' }" class="wx-wizard-date-2">{{ label }}</label>
      <input
        type="date" :value="value || ''" @input="onChange($event.target.value)"
        @focus="focus = true" @blur="focus = false"
        :style="{ color: value ? '#0e0e10' : '#9a9aa1' }" class="wx-wizard-date-3">
    </div>
    <div v-if="error" class="wx-text-field-7">{{ error }}</div>
  </div>
</template>

<script>
// Vue conversion of WizardDate (workspace asset 15) — floating-label date
// input matching the app's TextField look.
export default {
  name: "WxWizardDate",
  props: { label: {}, value: {}, onChange: Function, error: {} },
  data() {
    return { focus: false };
  },
};
</script>
