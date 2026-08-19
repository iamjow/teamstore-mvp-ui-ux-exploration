<template>
  <div class="wx-store-switcher-1">
    <!-- controlled select: React SSR marks the matching option `selected` and
         emits no value attribute — mirror that shape -->
    <select @change="onChange($event.target.value)"
      @focus="focus = true" @blur="focus = false"
      :style="{ border: `1px solid ${focus ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '8px', color: value ? '#0e0e10' : '#9a9aa1' }" class="wx-rmodal-select-1">
      <option value="" :selected="value === ''">{{ placeholder }}</option>
      <option v-for="o in options" :key="o.value" :value="o.value" :selected="o.value === value" class="wx-step1-basics-46">{{ o.label }}</option>
    </select>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6b72" stroke-width="2.4"
      stroke-linecap="round" stroke-linejoin="round"
      class="wx-rmodal-select-2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </div>
</template>

<script>
// Vue conversion of RModalSelect (workspace asset 19).
export default {
  name: "WxRModalSelect",
  props: { value: {}, onChange: Function, placeholder: {}, options: {} },
  data() {
    return { focus: false };
  },
};
</script>
