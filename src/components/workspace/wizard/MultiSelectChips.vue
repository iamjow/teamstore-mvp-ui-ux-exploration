<template>
  <div class="wx-multi-select-chips-1">
    <button v-for="o in options" :key="o" type="button" @click="toggle(o)" :style="{ borderRadius: '999px', border: `1.5px solid ${sel.includes(o) ? accent : '#e5e5e9'}`, background: sel.includes(o) ? hexA(accent, 0.08) : '#fff', color: sel.includes(o) ? accent : '#4b4b52' }" class="wx-multi-select-chips-2">
      <IconCheck v-if="sel.includes(o)" :size="13" :style="{ strokeWidth: 3 }" />
      {{ o }}
    </button>
  </div>
</template>

<script>
// Vue conversion of MultiSelectChips (workspace asset 15) — grid multi-select
// (Sports) with uniform full-width pill buttons.
import { hexA } from "./wizard-shared.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxMultiSelectChips",
  components: { IconCheck },
  props: { options: Array, value: {}, onChange: Function, accent: { default: "#e1251b" } },
  computed: {
    sel() {
      return this.value || [];
    },
  },
  methods: {
    hexA,
    toggle(o) {
      this.onChange(this.sel.includes(o) ? this.sel.filter((x) => x !== o) : [...this.sel, o]);
    },
  },
};
</script>
