<template>
  <div class="wx-store-switcher-1">
    <label :style="{ color: focus ? '#0e0e10' : '#6b6b72' }" class="wx-floating-field-1">{{ label }}</label>
    <input
      :value="value"
      :placeholder="placeholder"
      @input="onChange($event.target.value)"
      @focus="focus = true"
      @blur="focus = false"
      :style="{ borderRadius: '8px', border: `1.5px solid ${focus ? '#0e0e10' : '#d4d4d8'}` }" class="wx-floating-field-2"
    >
  </div>
</template>

<script>
// Vue conversion of FloatingField (workspace asset 10) — floating-label
// outlined input (Material-style notch).
export default {
  name: "WxFloatingField",
  props: { label: {}, value: {}, onChange: Function, placeholder: {} },
  data() {
    return { focus: false };
  },
};
</script>
