<template>
  <button @click="onToggle" class="wx-fr-radio-1">
    <span :style="{ borderRadius: '6px', border: `2px solid ${checked ? '#0e0e10' : '#c4c4c8'}`, background: checked ? '#0e0e10' : '#fff' }" class="wx-fr-checkbox-1">
      <IconCheck v-if="checked" :size="14" :style="{ color: '#fff', strokeWidth: 3 }" />
    </span>
    <span>
      <span :style="{ color: REP_INK }" class="wx-fr-radio-4">{{ title }}</span>
      <span :style="{ color: REP_MUTED }" class="wx-fr-radio-5">{{ sub }}</span>
    </span>
  </button>
</template>

<script>
// Vue conversion of FrCheckbox (workspace asset 19).
import { REP_INK, REP_MUTED } from "./rep-shared.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxFrCheckbox",
  components: { IconCheck },
  props: { checked: Boolean, onToggle: Function, title: {}, sub: {} },
  data() {
    return { REP_INK, REP_MUTED };
  },
};
</script>
