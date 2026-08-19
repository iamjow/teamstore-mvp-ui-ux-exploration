<template>
  <div :style="{ border: `1px solid ${error ? '#b81d14' : '#d4d4d8'}`, borderRadius: '4px' }" class="wx-phone-field-1">
    <div class="wx-phone-field-2">
      <span class="wx-phone-field-3">
        <span class="wx-phone-field-4" />
        <span class="wx-phone-field-5" />
      </span>
      <span class="wx-phone-field-6">+1</span>
      <IconChevron :size="14" :style="{ color: '#6b6b72' }" />
    </div>
    <input
      type="tel"
      placeholder="Phone Number"
      :value="value || ''"
      @input="onChange($event.target.value)"
      class="wx-phone-field-7"
    >
  </div>
</template>

<script>
// Vue conversion of the phone-with-country-prefix primitive (workspace asset 2).
import { IconChevron } from "./icons.js";

export default {
  name: "WxPhoneField",
  components: { IconChevron },
  props: { value: {}, onChange: Function, error: {} },
};
</script>
