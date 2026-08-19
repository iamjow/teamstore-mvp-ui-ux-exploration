<template>
  <button
    type="button"
    @click="onToggle(!checked)"
    :style="{ background: checked ? '#fdf2f1' : '#fff', border: `1.5px solid ${checked ? accent : '#e5e5e9'}`, borderRadius: '10px' }" class="wx-check-option-card-1">
    <span :style="{ borderRadius: '5px', border: `1.5px solid ${checked ? accent : '#cfcfd5'}`, background: checked ? accent : '#fff' }" class="wx-template-workspace-8">
      <IconCheck v-if="checked" :size="14" :style="{ color: '#fff', strokeWidth: 3.2 }" />
    </span>
    <span>
      <span class="wx-check-option-card-2">{{ title }}</span>
      <span class="wx-check-option-card-3">{{ desc }}</span>
    </span>
  </button>
</template>

<script>
// Vue conversion of CheckOptionCard (workspace asset 15) — checkbox card.
import { IconCheck } from "../icons.js";

export default {
  name: "WxCheckOptionCard",
  components: { IconCheck },
  props: { checked: Boolean, onToggle: Function, title: {}, desc: {}, accent: { default: "#e1251b" } },
};
</script>
