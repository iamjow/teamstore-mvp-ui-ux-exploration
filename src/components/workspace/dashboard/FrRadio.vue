<template>
  <button @click="onSelect" class="wx-fr-radio-1">
    <span :style="{ borderRadius: '50%', border: `2px solid ${selected ? '#0e0e10' : '#c4c4c8'}` }" class="wx-fr-radio-2">
      <span v-if="selected" class="wx-fr-radio-3" />
    </span>
    <span>
      <span :style="{ color: REP_INK }" class="wx-fr-radio-4">{{ title }}</span>
      <span :style="{ color: REP_MUTED }" class="wx-fr-radio-5">{{ sub }}</span>
    </span>
  </button>
</template>

<script>
// Vue conversion of FrRadio (workspace asset 19).
import { REP_INK, REP_MUTED } from "./rep-shared.js";

export default {
  name: "WxFrRadio",
  props: { selected: Boolean, onSelect: Function, title: {}, sub: {} },
  data() {
    return { REP_INK, REP_MUTED };
  },
};
</script>
